import { useState } from "react"

import { INITIAL_FRIDGE_ITEMS } from "./constants"
import { type UseFridgeItemsState } from "./types"
import { sortByExpiry } from "./utils"

export default function useFridgeItems(): UseFridgeItemsState {
  const [state] = useState<UseFridgeItemsState>({
    data: sortByExpiry(INITIAL_FRIDGE_ITEMS),
    error: null,
    isLoading: false,
  })

  return state
}
