"use client"

import { useActionState } from "react";
import { seedBooks } from "./actions";

export function SeedButton() {
  const [state, action, pending] = useActionState(seedBooks, null);

  return (
    <form action={action} className="flex flex-col items-center gap-3">
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-purple-600 px-6 py-2 font-medium transition-colors hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Seeding..." : "Upload books to db"}
      </button>
      {state && (
        <p
          className={`text-sm ${state.success ? "text-green-400" : "text-yellow-400"}`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
