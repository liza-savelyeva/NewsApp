import React, { useEffect, useState } from "react";
import { FlatList, Text, View, StyleSheet, Pressable} from "react-native";

export default function CategoriesScreen() {
  const categories = ["Политика", "Экономика", "Наука", "Культура", "Спорт", "Развлечения",];

  return (
    <View style={styles.container}>
      <FlatList
        numColumns={2}
        data={categories}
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
    marginLeft: '5%',
    marginRight: '5%',
  },
  button: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 8,
    margin: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
    flex: 1,
  },
  buttonPressed: {
    backgroundColor: '#f4dbffff',
  },
  buttonText: {
    fontSize: 18,
  },
});
