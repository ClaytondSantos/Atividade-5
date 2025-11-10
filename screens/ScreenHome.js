import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

export default function ScreenHome({ navigation }) {
  return (
    <View style={styles.container}>
      <Button title="Botão 1" onPress={() => navigation.navigate('Tela1')} />
      <Button title="Botão 2" onPress={() => navigation.navigate('Tela2')} />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },
});
