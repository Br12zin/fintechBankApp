import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = { saldo: number };

export default function SaldoCard({ saldo }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Saldo Atual:</Text>
      <Text style={styles.value}>R$ {saldo.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    backgroundColor: "#4CAF50",
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  value: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
});