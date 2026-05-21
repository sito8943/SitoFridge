import { type ExpiryStatus } from "./types"

export const SOON_THRESHOLD_DAYS = 3

export const EXPIRY_COLORS: Record<ExpiryStatus, string> = {
  fresh: "#2e7d32",
  soon: "#ed6c02",
  expired: "#c62828",
  none: "#757575",
}

export const EXPIRY_LABELS: Record<ExpiryStatus, string> = {
  fresh: "fresh",
  soon: "soon",
  expired: "expired",
  none: "no expiry",
}
