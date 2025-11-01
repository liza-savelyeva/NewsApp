import React from "react";
import { FlatList, Text, View, StyleSheet, Pressable } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const settings = ["Уведомления", "Написать разработчикам", "Оценить приложение", "О приложении", "Перейти в тг канал"];

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        data={settings}
        ListFooterComponent={<Text style={styles.footer}>&copy; 2025 Новости</Text>}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => 
          <Pressable
            onPress={() => navigation.navigate('NewsDetail', { id: id, title: title })}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>{item}</Text>
            <Ionicons name='chevron-forward' size={20} color='gray' />
          </Pressable>            
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    margin: 30,
    alignItems: 'center',
  },
  list: {
    minWidth: '50vw',
    maxWidth: '100vw',
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    margin: 20,
    flexGrow: 0,
  },
  button: {
    padding: 25,
    borderBottomWidth: 1, 
    borderColor: '#ccc',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
  buttonPressed: {
    backgroundColor: '#f4dbffff',
  },
  buttonText: {
    fontSize: 18,
  },
  footer: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    padding: 25,
  },
});

