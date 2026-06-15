"use client"

import { useRouter } from "next/navigation"
import { authClient } from "~/server/better-auth/client"

export function SignOutButton() {
  const router = useRouter()

  async function handleSignOut() {
    await authClient.signOut()
    router.push("/")
  }

  return (
    <button
      onClick={handleSignOut}
      className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
    >
      Sign Out
    </button>
  )
}
