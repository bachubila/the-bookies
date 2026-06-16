"use server"

import { sql } from "drizzle-orm";
import { db } from "~/server/db";
import { books as bookTable } from "~/server/db/schema";
import { books } from "~/books";

export async function seedBooks(
  _prevState: { success: boolean; message: string } | null,
  _formData: FormData,
) {
  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(bookTable);

  const count = result[0]?.count ?? 0;

  if (count > 0) {
    return { success: false, message: `Database already has ${count} books.` };
  }

  const values = books.map(({ link, ...rest }) => ({
    ...rest,
    link: link.trim(),
  }));

  await db.insert(bookTable).values(values);

  return { success: true, message: `${values.length} books inserted.` };
}
