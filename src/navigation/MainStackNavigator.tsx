import { createStackNavigator } from "@react-navigation/stack"
import HomeScreen from "../screen/HomeScreen";
import RecipeBottomTabs from "./RecipeBottomTabs";

const Stack = createStackNavigator();
export default function MainStackNavigator(){
    return(
        <Stack.Navigator  
        screenOptions={{headerShown: false}}
        initialRouteName="Home"
    >
        <Stack.Screen name="Home" component={HomeScreen}/>
        <Stack.Screen name="Recipes" component={RecipeBottomTabs}/>
    </Stack.Navigator>
    )
    
}
