import { type FridgeItem } from "@/lib/models/FridgeItem"

export const INITIAL_FRIDGE_ITEMS: FridgeItem[] = [
  {
    id: "1",
    name: "Milk",
    quantity: 1,
    unit: "ml",
    location: "fridge",
    expiresAt: "2026-05-25",
  },
  {
    id: "2",
    name: "Eggs",
    quantity: 12,
    unit: "pcs",
    location: "fridge",
    expiresAt: "2026-06-02",
  },
  {
    id: "3",
    name: "Rice",
    quantity: 1000,
    unit: "g",
    location: "pantry",
    expiresAt: null,
  },
]
