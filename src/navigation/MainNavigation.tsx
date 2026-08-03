import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeScreen } from "./HomeScreen";

import { Text, View, Button } from "react-native";

import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const Stack = createNativeStackNavigator();

const LoginScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    return (<View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <Text>Login Screen</Text>
        <Button title="Login" onPress={() => navigation.navigate('Home')} />
    </View>)
}

const RootNavigation = () => (
    <NavigationContainer>
        <Stack.Navigator screenOptions={{
            headerShown: false
        }}>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Home" component={HomeScreen} />

        </Stack.Navigator>
    </NavigationContainer>
);

export default RootNavigation;  
