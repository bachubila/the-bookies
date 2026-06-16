import { NextResponse } from "next/server";
import { headers } from "next/headers";
import type Stripe from "stripe";

import { stripe } from "~/server/stripe";
import { db } from "~/server/db";
import { orders } from "~/server/db/schema";
import { env } from "~/env";

export async function POST(req: Request) {
  const body = await req.text()
  const signature = (await headers()).get("stripe-signature") ?? ""

  if (!env.STRIPE_WEBHOOK_SECRET) {
    console.warn("STRIPE_WEBHOOK_SECRET not set, skipping webhook verification")
    return NextResponse.json({ received: true })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, signature, env.STRIPE_WEBHOOK_SECRET)
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object

    const email = session.customer_details?.email
    const stripePaymentIntentId = typeof session.payment_intent === "string"
      ? session.payment_intent
      : undefined

    const user = email
      ? await db.query.user.findFirst({ where: (u, { eq }) => eq(u.email, email) })
      : null

    if (user && stripePaymentIntentId) {
      await db.insert(orders).values({
        userId: user.id,
        stripePaymentIntentId,
        status: "paid",
        totalAmount: session.amount_total ?? 0,
      })
    }
  }

  return NextResponse.json({ received: true })
}
