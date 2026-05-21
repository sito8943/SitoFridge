export type FridgeLocation = "fridge" | "pantry" | "freezer"

export type FridgeItem = {
  id: string
  name: string
  quantity: number
  unit: "pcs" | "g" | "ml"
  location: FridgeLocation
  expiresAt: string | null
}
