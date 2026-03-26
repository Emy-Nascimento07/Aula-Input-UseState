import React, {useState} from 'react';
import {View, Text, TextInput, Switch, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity, FlatList, ScrollView} from 'react-native';
import { useRouter } from 'expo-router';

export default function NovaTarefa() {
  const router = useRouter();

  // 1. Estados para os campos do formulário (Entrada de dados)
  const [titulo, setTitulo] = useState('');
  const [prioridade, setPrioridade] = useState(false);

  // 2. Estado para acumula a lista de tarefas (Estado local)
  const [listaTarefas, setListaTarefas] = useState([]);

  // Função para adicionar a tarefa na lista
  const adicionarTarefa = () => {
    if (titulo.trim() === '') return; // Impede adicionar tarefas vazias
    const novaTarefa = {
      id: Math.random().toString(), // Gera um ID único simples
      nome: titulo,
      urgente: prioridade
    };

    // Sincronização: Adiciona a tarefa à lista existente
    // Usamos o operador spread (...) para manter as tarefas anteriores e adicionar a nova
    setListaTarefas([novaTarefa, ...listaTarefas]);

    // Limpa os campos após adicionar (Autonomia e feedback)
    setTitulo('');
    setPrioridade(false);
  };

  return(
    <ScrollView>
    <View style={styles.container}>
      <Text style={styles.header}>Gerenciador de Tarefas</Text>

      {/* Seção de Entrada */}
      <View style={styles.formulario}>
        <TextInput style={styles.input} 
        placeholder='O que precisa ser feito?' 
        onChangeText={setTitulo} 
        value={titulo}
        />

        <View style={styles.row}>
          <Text>Tarefa Urgente?</Text>
          <Switch 
          value={prioridade}
          onValueChange={(valor) => setPrioridade(valor)}
          />
        </View>

        <TouchableOpacity style={styles.botao} onPress={adicionarTarefa}>
          <Text style={styles.textoBotao}>ADICIONAR TAREFA</Text>
        </TouchableOpacity>
      </View>

      {/* Área de Lista (Reatividade em tempo real) */}
      <Text style={styles.subHeader}>Minhas Tarefas ({listaTarefas.length})</Text>

      <FlatList
        data={listaTarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, item.urgente ? styles.cardUrgente : styles.cardNormal]}>
            <Text style={styles.cardText}>{item.nome}</Text>
            <Text style={styles.statusTag}>
              {item.urgente ? "🔴 URGENTE" : "🟢 Normal"}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhuma tarefa cadastrada</Text>}
      />

      <TouchableOpacity 
      style={[styles.botao, { marginTop: 10 }]}
      onPress={() => router.push('/calculadora')}>
        <Text style={styles.textoBotao}>IR PARA A CALCULADORA DE GORJETAS</Text>
      </TouchableOpacity>
    
      <TouchableOpacity 
      style={[styles.botao, { marginTop: 10 }]}
      onPress={() => router.push('/analise-tecnica')}>
        <Text style={styles.textoBotao}>IR PARA A ANÁLISE TÉCNICA - Atividade 1</Text>
      </TouchableOpacity>
    
      <TouchableOpacity 
        style={[styles.botao, { marginTop: 10 }]}
        onPress={() => router.push('/pensamento-analitico')}>
          <Text style={styles.textoBotao}>IR PARA O PENSAMENTO ANALÍTICO - Atividade 3</Text>
      </TouchableOpacity>

    </View>
    </ScrollView>
  );
}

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
  subHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#666'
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  botao: {
    backgroundColor: '#2196f3',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center'
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  },

  // Estilos da lista

  card: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  cardNormal: {
    borderLeftWidth: 5, borderLeftColor: '#4CAF50'
  },
  cardUrgente: {
    borderLeftWidth: 5,
    borderLeftColor: '#F44336'
  },
  cardText: {
    fontSize: 16, 
    color: '#333', 
    flex:1
  },
  statusTag: {
    fontSize: 12, fontWeight: 'bold'
  },
  vazio: {
    textAlign: 'center', 
    marginTop: 20,
    color: '#999',
    fontStyle: 'italic'
  }
});