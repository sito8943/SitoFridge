import { useMemo, type ReactElement } from "react"
import { StyleSheet, Text, View } from "react-native"

import { EXPIRY_COLORS, EXPIRY_LABELS } from "./constants"
import { type ExpiryBadgePropsType } from "./types"
import { getExpiryInfo } from "./utils"

export default function ExpiryBadge({
  expiresAt,
}: ExpiryBadgePropsType): ReactElement {
  const { status, daysLeft } = useMemo(
    () => getExpiryInfo(expiresAt),
    [expiresAt],
  )

  const label =
    status === "fresh" || status === "soon"
      ? `${EXPIRY_LABELS[status]} · ${daysLeft}d`
      : status === "expired"
        ? `${EXPIRY_LABELS[status]} · ${Math.abs(daysLeft ?? 0)}d ago`
        : EXPIRY_LABELS[status]

  return (
    <View style={[styles.badge, { backgroundColor: EXPIRY_COLORS[status] }]}>
      <Text style={styles.label}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: "flex-start",
  },
  label: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
})
