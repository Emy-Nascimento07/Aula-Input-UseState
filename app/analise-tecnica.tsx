import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

export default function NovaTarefa() {
  const router = useRouter();
  const [titulo, setTitulo] = useState("");

  return (
    <ScrollView>
    <View style={styles.container}>
      <Text style={styles.header}>
        O usuário não conseguiria digitar, pois o valor é imutável. Confira abaixo a diferença:
      </Text>

      <View style={styles.formulario}>
        
        <TextInput
          style={styles.input}
          placeholder="Exemplo 1"
          onChangeText={setTitulo}
          value={titulo}
        />

        <TextInput
          style={styles.input} 
          placeholder="Exemplo 2"
          onChangeText={setTitulo}
          value={"Texto fixo"}
        />

        <TouchableOpacity style={styles.botao} onPress={() => router.push("/")}>
          <Text style={styles.textoBotao}>
            IR PARA O GERENCIADOR DE TAREFAS - Atividade 2
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botao, { marginTop: 10 }]}
          onPress={() => router.push("/calculadora")}
        >
          <Text style={styles.textoBotao}>
            IR PARA A CALCULADORA DE GORJETAS
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={[styles.botao, { marginTop: 10 }]}
            onPress={() => router.push("/pensamento-analitico")}
        >
            <Text style={styles.textoBotao}>
            IR PARA O PENSAMENTO ANALÍTICO - Atividade 3
            </Text>
        </TouchableOpacity>

      </View>

    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  formulario: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    elevation: 3,
    marginBottom: 10,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 20,
    fontSize: 16,
  },
  botao: {
    backgroundColor: "#2196f3",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
});
