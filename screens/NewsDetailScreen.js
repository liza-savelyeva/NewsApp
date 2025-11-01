import { View, Text, StyleSheet } from "react-native"

export default function NewsDetailScreen({ route }) {
    const { id, title } = route.params;
    
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Заголовок: <Text style={styles.text}>{title}</Text></Text>
                <Text style={styles.title}>ID: <Text style={styles.text}>{id}</Text></Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create ({
    container: {
        flex: 1,
        margin: 30,
        marginLeft: '10%',
        marginRight: '10%',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 25,
        shadowColor: '#000',
        shadowOffset: {
        width: 0,
        height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        width: '100%',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    text: {
        fontWeight: '400',
    },
})