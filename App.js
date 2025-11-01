import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import TabNavigator from "./navigation/TabNavigator";
import SettingsScreen from "./screens/SettingsScreen";
import { Ionicons } from '@expo/vector-icons';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
          screenOptions={({route}) => ({
            drawerIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Главное меню') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Настройки') {
                iconName = focused ? 'settings' : 'settings-outline';
              }
              
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            drawerActiveTintColor: '#a22fdcff',
            drawerInactiveTintColor: 'gray',
            drawerStyle: {
              backgroundColor: '#f0f0f0',
              width: 250,
            },
            drawerContentContainerStyle: {
              gap: 10,
            },
            drawerLabelStyle: {
              fontSize: 16,
            },
            headerStyle: {
              backgroundColor: '#a22fdcff',
            },
            headerTintColor: '#fff',
          })}
      >
        <Drawer.Screen name="Главное меню" component={TabNavigator} />
        <Drawer.Screen name="Настройки" component={SettingsScreen} />
      </Drawer.Navigator>
    </NavigationContainer>

    
  );
}