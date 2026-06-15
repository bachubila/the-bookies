import { redirect } from "next/navigation";
import { getSession } from "~/server/better-auth/server";

export default async function Checkout() {
  const session = await getSession();

  if (!session?.session) {
    redirect("/sign-in");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <p className="mt-2 text-white/60">Coming soon, {session.user.name}!</p>
    </div>
  );
}
