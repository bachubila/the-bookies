"use client"

import { useSearchParams, useRouter } from "next/navigation"
import Image from "next/image"
import { Suspense } from "react"
import { useCart } from "~/lib/cart-context"
import { SeedButton } from "./seed-button"

function CheckoutInner() {
  const { items, removeItem, total, itemCount } = useCart()
  const searchParams = useSearchParams()
  const router = useRouter()
  const success = searchParams.get("success")
  const cancelled = searchParams.get("cancelled")

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <div className="text-4xl">&#10003;</div>
        <h2 className="text-2xl font-bold text-green-400">Payment Successful!</h2>
        <p className="text-white/60">Thank you for your purchase.</p>
        <button
          onClick={() => router.push("/")}
          className="rounded-lg bg-purple-600 px-6 py-2 font-medium transition-colors hover:bg-purple-700"
        >
          Back to Browse
        </button>
      </div>
    )
  }

  if (cancelled) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <h2 className="text-2xl font-bold text-yellow-400">Payment Cancelled</h2>
        <p className="text-white/60">Your payment was cancelled. No charges were made.</p>
        <button
          onClick={() => router.push("/checkout")}
          className="rounded-lg bg-purple-600 px-6 py-2 font-medium transition-colors hover:bg-purple-700"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <p className="text-white/40">Your cart is empty.</p>
        <button
          onClick={() => router.push("/")}
          className="rounded-lg bg-purple-600 px-6 py-2 font-medium transition-colors hover:bg-purple-700"
        >
          Browse Books
        </button>
        {/* <div className="mt-8 border-t border-white/10 pt-8">
          <p className="mb-3 text-sm text-white/60">Admin: Seed the database</p>
          <SeedButton />
        </div> */}
      </div>
    )
  }

  async function handleCheckout() {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookIds: items.map((i) => i.bookId) }),
    })
    const data = (await res.json()) as { url: string }
    if (data.url) {
      window.location.href = data.url
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-white/60">{itemCount} item(s) in your cart</p>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.bookId}
            className="flex items-center gap-4 rounded-lg bg-white/5 p-3"
          >
            <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded">
              <Image
                src={item.imageLink}
                alt={item.title}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.title}</p>
              <p className="text-xs text-white/50">Qty: {item.quantity}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-purple-400">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeItem(item.bookId)}
                className="text-xs text-red-400 hover:text-red-300"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-lg font-bold">
        <span>Total</span>
        <span className="text-purple-400">${total.toFixed(2)}</span>
      </div>

      <button
        onClick={handleCheckout}
        className="w-full rounded-lg bg-purple-600 py-3 font-medium transition-colors hover:bg-purple-700"
      >
        Pay with Stripe
      </button>
    </div>
  )
}

export function CartContent() {
  return (
    <Suspense fallback={<p className="text-white/40">Loading...</p>}>
      <CheckoutInner />
    </Suspense>
  )
}
