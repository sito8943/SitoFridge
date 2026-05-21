export type ExpiryStatus = "fresh" | "soon" | "expired" | "none"

export type ExpiryInfo = {
  status: ExpiryStatus
  daysLeft: number | null
}

export type ExpiryBadgePropsType = {
  expiresAt: string | null
}
