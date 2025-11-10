import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  
  const [contador, setContador] = useState(0);
  const incrementar = () => setContador(contador + 1);
  const decrementar = () => setContador(contador - 1);
  const resetar = () => setContador(0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador Dinâmico</Text>
      <Text
        style={{
          fontSize: 48,
          fontWeight: 'bold',
          color: contador > 0 ? 'green' : contador < 0 ? 'red' : 'black',
          marginVertical: 20,
        }}
      >
        {contador}
      </Text>
      <View style={styles.botoes}>
        <Button title="+" onPress={incrementar} />
        <Button title="-" onPress={decrementar} />
        <Button title="Reset" onPress={resetar} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  botoes: {
    flexDirection: 'row',
    gap: 15,
  },
});
