import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import KewaDatshi from "../screen/KewaDatshi";
import EmaDatshi from "../screen/EmaDatshi";

const tab = createBottomTabNavigator();

export default function RecipeBottomTabs({ navigation }: any) {
    return (
        <tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#111827',
                    borderTopColor: '#FCD34D',
                    borderTopWidth: 2,
                    height: 60,
                },
                tabBarActiveTintColor: '#FCD34D',
                tabBarInactiveTintColor: '#6B7280',
                tabBarLabelStyle: {
                    fontSize: 14,
                    fontWeight: '600',
                    marginBottom: 5,
                },
            }}
        >
            <tab.Screen 
                name='Kewa Datshi' 
                component={KewaDatshi}
                options={{
                    tabBarLabel: 'Kewa Datshi',
                }}
            />
            <tab.Screen 
                name='Ema Datshi' 
                component={EmaDatshi}
                options={{
                    tabBarLabel: 'Ema Datshi',
                }}
            />
            <tab.Screen 
                name='Back' 
                component={() => null}
                listeners={({ navigation }) => ({
                    tabPress: (e) => {
                        e.preventDefault();
                        navigation.goBack();
                    },
                })}
                options={{
                    tabBarLabel: '← Back',
                }}
            />
        </tab.Navigator>
    );
}
