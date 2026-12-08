import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function Register(){
    return (
        <View>
            <Text style = {{fontSize : 24, fontWeight : "bold"}}>Register</Text>
            <Link href="/login">Already Have a account? Login</Link>
        </View>
    )
}