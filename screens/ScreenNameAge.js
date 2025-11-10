import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function NameAge({ navigation }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [mensagem, setMensagem] = useState('');

  const mostrarMensagem = () => {
    const idadeNumero = parseInt(age);

    if (!name || !age) {
      setMensagem('Por favor, preencha todos os campos!');
      return;
    }

    if (idadeNumero < 18) {
      setMensagem(`Olá ${name}, você ainda é menor de idade.`);
    } else {
      setMensagem(`Bem-vindo(a), ${name}!`);
    }


    setName('');
    setAge('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite sua idade"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Button title="Mostrar mensagem" onPress={mostrarMensagem} />

      {mensagem !== '' && <Text style={styles.mensagem}>{mensagem}</Text>}

      <View style={{ marginTop: 20 }}>
        <Button
          title="Voltar para Home"
          onPress={() => navigation.navigate('Home')}
          color="#007BFF"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    padding: 10,
    marginVertical: 8,
    backgroundColor: '#fff',
  },
  mensagem: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
  },
});
