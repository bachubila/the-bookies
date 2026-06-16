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
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c] px-4 text-white">
        <nav className="fixed top-0 flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold">The Bookies</span>
          <Link
            href="/sign-in"
            className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/20"
          >
            Sign In
          </Link>
        </nav>

        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight">The Bookies</h1>
          <p className="mt-4 text-lg text-white/60">Discover classic literature from around the world.</p>
          <Link
            href="/sign-in"
            className="mt-8 inline-block rounded-lg bg-purple-600 px-8 py-3 font-medium transition-colors hover:bg-purple-700"
          >
            Get Started
          </Link>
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
