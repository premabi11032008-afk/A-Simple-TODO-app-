import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function Login(){
    return (
        <View>
            <Text style = {{fontSize : 24, fontWeight : "bold"}}>Login</Text>
            <Link href="/register">Need an account? Register</Link>
        </View>
    )
}