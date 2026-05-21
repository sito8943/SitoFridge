import { SOON_THRESHOLD_DAYS } from "./constants"
import { type ExpiryInfo } from "./types"

const MS_PER_DAY = 1000 * 60 * 60 * 24

export const getExpiryInfo = (
  expiresAt: string | null,
  now: Date = new Date(),
): ExpiryInfo => {
  if (expiresAt === null) {
    return { status: "none", daysLeft: null }
  }

  const target = new Date(expiresAt).getTime()
  const daysLeft = Math.ceil((target - now.getTime()) / MS_PER_DAY)

  if (daysLeft < 0) return { status: "expired", daysLeft }
  if (daysLeft <= SOON_THRESHOLD_DAYS) return { status: "soon", daysLeft }
  return { status: "fresh", daysLeft }
}
