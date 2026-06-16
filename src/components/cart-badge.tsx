"use client"

import Link from "next/link"
import { useCart } from "~/lib/cart-context"

export function CartBadge() {
  const { itemCount } = useCart()

  if (itemCount === 0) return null

  return (
    <Link
      href="/checkout"
      className="relative rounded-lg bg-white/10 px-3 py-2 text-sm font-medium transition-colors hover:bg-white/20"
    >
      Cart
      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[10px] font-bold text-white">
        {itemCount}
      </span>
    </Link>
  )
}
