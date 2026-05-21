import { type FridgeItem } from "@/lib/models/FridgeItem"

export const sortByExpiry = (items: FridgeItem[]): FridgeItem[] =>
  [...items].sort((a, b) => {
    if (a.expiresAt === null && b.expiresAt === null) return 0
    if (a.expiresAt === null) return 1
    if (b.expiresAt === null) return -1
    return a.expiresAt.localeCompare(b.expiresAt)
  })
