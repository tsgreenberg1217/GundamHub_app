import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeScreen } from "./HomeScreen";

import { Text, View, Button, TouchableOpacity } from "react-native";

import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuthStore } from "../state/auth";
const Stack = createNativeStackNavigator();

const LoginScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const authState = useAuthStore();

    return (<View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <Text>Login Screen</Text>
        <Button title="Login" onPress={() => navigation.navigate('Home')} />
        <Button title={`The count is ${authState.count}`} onPress={() =>
            authState.setCount(authState.count + 1)
        } />
    </View>
    )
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
