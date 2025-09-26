
import React, { useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";
import SaldoCard from "../components/SaldoCard";
import useConta from "../controller/Conta";

export default function HomeContent() {
  const { saldo, depositar, sacar } = useConta();
  const [valor, setValor] = useState("");

  return (
    <View style={styles.container}>
      <SaldoCard saldo={saldo} />
      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />
      <Button
        title="Depositar"
        onPress={() => {
          depositar(Number(valor));
        }}
      />
      <Button
        title="Sacar"
        onPress={() => {
          sacar(Number(valor));
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#767676",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 8,
  },
});
