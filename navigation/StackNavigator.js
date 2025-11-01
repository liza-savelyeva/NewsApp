import { createStackNavigator } from "@react-navigation/stack";
import NewsListScreen from '../screens/NewsListScreen';
import NewsDetailScreen from '../screens/NewsDetailScreen';

const Stack = createStackNavigator();

export default function StackNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="NewsList" component={NewsListScreen} options={{ title: "Новости"}} />
            <Stack.Screen name="NewsDetail" component={NewsDetailScreen} options={{ title: "Детали"}} />
        </Stack.Navigator>
    )
}