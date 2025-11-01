import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import StackNavigator from "./StackNavigator";
import { Ionicons } from '@expo/vector-icons';
import CategoriesScreen from "../screens/CategoriesScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
                screenOptions={({route}) => ({
                    tabBarIcon: ({ color, size }) => {
                        let iconName;
                        if (route.name === 'Новости') iconName = 'home';
                        else if (route.name === 'Категории') iconName = 'list';
                        else if (route.name === 'Профиль') iconName = 'person';
                        return <Ionicons name={iconName} size={size} color={color} />;
                    },
                    tabBarActiveTintColor: '#a22fdcff',
                    tabBarInactiveTintColor: 'gray',
                })}
        >
            <Tab.Screen name="Новости" component={StackNavigator} options={{ headerShown: false }}  />
            <Tab.Screen name="Категории" component={CategoriesScreen} />
            <Tab.Screen name="Профиль" component={ProfileScreen} />
        </Tab.Navigator> 
    )
}

