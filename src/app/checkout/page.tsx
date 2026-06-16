import { redirect } from "next/navigation";
import { sql } from "drizzle-orm";
import { getSession } from "~/server/better-auth/server";
import { db } from "~/server/db";
import { books as bookTable } from "~/server/db/schema";

export default async function Checkout() {
  const session = await getSession();

  if (!session?.session) {
    redirect("/sign-in");
  }

  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(bookTable);

  const bookCount = result[0]?.count ?? 0;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <p className="text-white/60">
        Welcome, {session.user.name}! Books in DB: <strong>{bookCount}</strong>
      </p>
    </div>
  );
}
