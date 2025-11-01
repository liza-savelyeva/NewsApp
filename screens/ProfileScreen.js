import { View, Text, Image, StyleSheet, Pressable } from "react-native"
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
              <View style={styles.card}>

                <Ionicons name='person-circle' size={100} color='#888' />
        
                <View style={styles.textContainer}>
                  <Text style={styles.name}>Иван Иванович</Text>
                  <Text style={styles.title}>Работник работы</Text>
                  <Text style={styles.bio}>Люблю читать новости про: спорт, науку, культуру, экономику, политику, развлечения</Text>
                </View>
              </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        margin: 30,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 25,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
        width: 0,
        height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    textContainer: {
        alignItems: 'center',
        marginBottom: 16,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        color: '#636363',
        marginBottom: 8,
    },
    bio: {
        fontSize: 14,
        color: '#888',
        textAlign: 'center',
    },
})