import { redirect } from "next/navigation";
import { getSession } from "~/server/better-auth/server";
import { CartContent } from "./cart-content";

export default async function Checkout() {
  const session = await getSession();

  if (!session?.session) {
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white">
      <nav className="flex w-full items-center justify-between border-b border-white/10 px-6 py-4">
        <span className="text-xl font-bold">The Bookies</span>
        <span className="text-sm text-white/60">{session.user.name}</span>
      </nav>

      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
        <CartContent />
      </main>
    </div>
  );
}
