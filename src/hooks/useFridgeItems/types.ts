import { type FridgeItem } from "@/lib/models/FridgeItem"

export type UseFridgeItemsState = {
  data: FridgeItem[] | null
  error: Error | null
  isLoading: boolean
}
