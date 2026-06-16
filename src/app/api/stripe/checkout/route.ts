import { NextResponse } from "next/server";

import { stripe } from "~/server/stripe";
import { db } from "~/server/db";
import { books as bookTable } from "~/server/db/schema";
import { inArray } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { bookIds: string[] }
    const { bookIds } = body

    if (!bookIds?.length) {
      return NextResponse.json({ error: "No books provided" }, { status: 400 })
    }

    const books = await db
      .select()
      .from(bookTable)
      .where(inArray(bookTable.id, bookIds))

    if (books.length !== bookIds.length) {
      return NextResponse.json({ error: "Some books not found" }, { status: 404 })
    }

    const origin = req.headers.get("origin") ?? "http://localhost:3000"

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: books.map((book) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: book.title,
            images: [`${origin}${book.imageLink}`],
          },
          unit_amount: Math.round(Number(book.price) * 100),
        },
        quantity: 1,
      })),
      success_url: `${origin}/checkout?success=true`,
      cancel_url: `${origin}/checkout?cancelled=true`,
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error("Stripe checkout error:", err)
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 })
  }
}
