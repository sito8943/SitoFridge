import { StatusBar } from "expo-status-bar"
import { type ReactElement } from "react"
import { View, StyleSheet, Text } from "react-native"

import { useFridgeItems } from "@/hooks"

import FridgeList from "./FridgeList"

export default function App(): ReactElement {
  const { data } = useFridgeItems()

  return (
    <View style={styles.container}>
      <Text style={styles.header}>SitoFridge</Text>
      <FridgeList data={data ?? undefined} />
      <StatusBar style="auto" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
    textAlign: "center",
  },
})
