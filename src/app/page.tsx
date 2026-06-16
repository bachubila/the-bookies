import Link from "next/link";

import { getSession } from "~/server/better-auth/server";
import { SignOutButton } from "~/components/sign-out";
import { CartBadge } from "~/components/cart-badge";
import { Catalog } from "~/components/catalog";
import { db } from "~/server/db";
import { books as bookTable } from "~/server/db/schema";

export default async function Home() {
  const session = await getSession();
  const dbBooks = await db.select().from(bookTable);

  if (!session?.session) {
    return (
      <div className="relative flex min-h-screen flex-col overflow-hidden text-white">
        <div className="absolute inset-0 animate-gradient bg-gradient-to-br from-[#1a0a3e] via-[#2e026d] to-[#15162c]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />

        <nav className="relative z-10 flex w-full items-center justify-between border-b border-white/10 px-6 py-4 backdrop-blur-sm">
          <span className="text-xl font-bold tracking-tight">The Bookies</span>
          <div className="flex items-center gap-3">
            <Link
              href="/sign-up"
              className="rounded-lg px-4 py-2 text-sm font-medium text-white/60 transition-colors hover:text-white"
            >
              Sign Up
            </Link>
            <Link
              href="/sign-in"
              className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/20"
            >
              Sign In
            </Link>
          </div>
        </nav>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4">
          <div className="text-center">
            <h1 className="bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-6xl font-bold tracking-tight text-transparent">
              The Bookies
            </h1>
            <p className="mt-4 text-lg text-white/50">
              Discover, collect, and own the world&apos;s greatest classic literature.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link
                href="/sign-in"
                className="rounded-lg bg-purple-600 px-8 py-3 font-medium shadow-lg shadow-purple-600/30 transition-all hover:bg-purple-700 hover:shadow-purple-600/50"
              >
                Get Started
              </Link>
              <Link
                href="/sign-up"
                className="rounded-lg border border-white/20 px-8 py-3 font-medium transition-colors hover:bg-white/10"
              >
                Create Account
              </Link>
            </div>
          </div>

          <div className="mt-16 flex items-center gap-8 text-center text-sm text-white/30">
            <div>
              <span className="block text-2xl font-bold text-white/50">100</span>
              Classic Titles
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <span className="block text-2xl font-bold text-white/50">Instant</span>
              Digital Delivery
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <span className="block text-2xl font-bold text-white/50">Secure</span>
              Stripe Payments
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white">
      <nav className="flex w-full items-center justify-between border-b border-white/10 px-6 py-4">
        <span className="text-xl font-bold">The Bookies</span>
        <div className="flex items-center gap-4">
          <CartBadge />
          <span className="text-sm text-white/60">{session.user.name}</span>
          <SignOutButton />
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Welcome back, {session.user.name ?? "reader"}!</h1>
          <p className="mt-1 text-white/60">Browse our collection of classic literature.</p>
        </div>

        {dbBooks.length === 0 ? (
          <p className="py-16 text-center text-white/40">
            No books in the database yet.{" "}
            <Link href="/checkout" className="text-purple-400 underline">
              Seed the database
            </Link>
          </p>
        ) : (
          <Catalog books={dbBooks} />
        )}
      </main>
    </div>
  );
}
