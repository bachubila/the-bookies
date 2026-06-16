"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import { useCart } from "~/lib/cart-context"

type Book = {
  id: string
  author: string
  country: string | null
  imageLink: string
  language: string
  link: string
  pages: number
  title: string
  year: number
  price: number | null
  category: string
}

export function Catalog({ books }: { books: Book[] }) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const { addItem } = useCart()

  const categories = useMemo(() => {
    const set = new Set(books.map((b) => b.category))
    return ["All", ...set]
  }, [books])

  const filtered = useMemo(
    () =>
      books.filter((bk) => {
        const q = search.toLowerCase()
        const matchesSearch =
          !q ||
          bk.title.toLowerCase().includes(q) ||
          bk.author.toLowerCase().includes(q)
        const matchesCategory = category === "All" || bk.category === category
        return matchesSearch && matchesCategory
      }),
    [books, search, category],
  )

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title or author..."
          className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-white placeholder-white/40 outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 sm:w-72"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                category === cat
                  ? "bg-purple-600 text-white"
                  : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-white/40">No books found.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((bk) => (
            <div
              key={bk.id}
              className="group flex flex-col overflow-hidden rounded-lg bg-white/5 transition-colors hover:bg-white/10"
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
              <div className="flex flex-1 flex-col justify-between p-3">
                <div>
                  <h3 className="truncate text-sm font-medium">{bk.title}</h3>
                  <p className="truncate text-xs text-white/50">{bk.author}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-xs text-white/40">{bk.year}</span>
                    <span className="text-sm font-semibold text-purple-400">
                      ${bk.price}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() =>
                    addItem({
                      bookId: bk.id,
                      title: bk.title,
                      imageLink: bk.imageLink,
                      price: bk.price ?? 0,
                    })
                  }
                  className="mt-2 w-full rounded-md bg-purple-600 py-1 text-xs font-medium transition-colors hover:bg-purple-700"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
