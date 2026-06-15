import Link from "next/link";
import Image from "next/image";

import { getSession } from "~/server/better-auth/server";
import { SignOutButton } from "~/components/sign-out";
import { books } from "~/books";

export default async function Home() {
  const session = await getSession();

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
          <span className="text-sm text-white/60">{session.user.name}</span>
          <SignOutButton />
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {session.user.name ?? "reader"}!</h1>
          <p className="mt-1 text-white/60">Browse our collection of classic literature.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {books.map((bk, idx) => (
            <div
              key={idx.toString()+bk.link}
              className="group overflow-hidden rounded-lg bg-white/5 transition-colors hover:bg-white/10"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={bk.imageLink}
                  alt={bk.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                />
              </div>
              <div className="p-3">
                <h3 className="truncate text-sm font-medium">{bk.title}</h3>
                <p className="truncate text-xs text-white/50">{bk.author}</p>
                <p className="text-xs text-white/40">{bk.year}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
