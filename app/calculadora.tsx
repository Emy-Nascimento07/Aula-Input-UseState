// 2.
import React, {useState} from 'react';
import {View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import { useRouter } from 'expo-router';



export default function CalculadoraGorjetas() {
    const router = useRouter();
    const [valorConta, setValorConta] = useState('')
    
    const [gorjeta, setGorjeta] = useState(0);

    const calcularGorjeta = () => {
        if (valorConta.trim() === '') {
        setGorjeta(0);
        return;
    }

    const valorCalculado = (parseFloat(valorConta) * 0.1);
    setGorjeta(valorCalculado);
}
    return(
      <ScrollView>
        <View style={styles.container}>
            <Text style={styles.header}>Calculador de Gorjetas</Text>

            <View style={styles.formulario}>
                <TextInput style={styles.input} 
                placeholder='Insira o valor' 
                onChangeText={setValorConta} 
                value={valorConta}
                keyboardType='numeric'
                />

                <TouchableOpacity style={styles.botao} onPress={calcularGorjeta}>
                    <Text style={styles.textoBotao}>CALCULAR GORJETA</Text>
                </TouchableOpacity>
            

            <Text style={styles.textoFinal}>GORJETA de {valorConta}: R${gorjeta}</Text>

            <TouchableOpacity 
                  style={styles.botao}
                  onPress={() => router.push('/analise-tecnica')}>
                    <Text style={styles.textoBotao}>IR PARA A ANÁLISE TÉCNICA - Atividade 1</Text>
            </TouchableOpacity>

            <TouchableOpacity 
                  style={styles.botao}
                  onPress={() => router.push('/')}>
                    <Text style={styles.textoBotao}>IR PARA O GERENCIADOR DE TAREFAS - Atividade 2</Text>
            </TouchableOpacity>

            <TouchableOpacity 
                  style={styles.botao}
                  onPress={() => router.push('/pensamento-analitico')}>
                    <Text style={styles.textoBotao}>IR PARA O PENSAMENTO ANALÍTICO - Atividade 3</Text>
            </TouchableOpacity>
            </View>
        </View>
        </ScrollView>
    )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#f5f5f5'
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333'
  },
  formulario: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 3,
    marginBottom: 10
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginBottom: 20,
    padding: 8,
    fontSize: 16
  },
  botao: {
    backgroundColor: '#2196f3',
    padding: 12,
    borderRadius: 5,
    marginBottom: 12,
    alignItems: 'center'
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  },
  textoFinal: {
    color: '#1d6daf',
    fontWeight: 'bold',
    fontSize: 20,
    alignSelf: 'center',
    marginBottom: 10
  }
});
