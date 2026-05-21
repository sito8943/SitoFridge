import { ScrollView, StyleSheet, Text, View } from "react-native"

import { Card, ExpiryBadge } from "@/components"
import { type FridgeItem } from "@/lib/models/FridgeItem"

const FridgeList: React.FC<{
  data?: FridgeItem[]
}> = ({ data }) => {
  return (
    <ScrollView style={styles.list}>
      {data?.map((item) => (
        <Card key={item.id}>
          <View style={styles.row}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.quantity}>
              {item.quantity} {item.unit}
            </Text>
          </View>
          <View style={styles.meta}>
            <Text style={styles.location}>{item.location}</Text>
            <ExpiryBadge expiresAt={item.expiresAt} />
          </View>
        </Card>
      ))}
    </ScrollView>
  )
}

export default FridgeList

const styles = StyleSheet.create({
  list: { flex: 1, width: "100%" },
  row: { flexDirection: "row", alignItems: "baseline", gap: 12 },
  name: { fontSize: 18, fontWeight: "600" },
  quantity: { fontSize: 14, color: "#666" },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  location: { fontSize: 12, color: "#888" },
})
