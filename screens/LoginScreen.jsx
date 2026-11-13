import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import Navbar from "../components/Navbar";
export default function HomeScreen() {
return (
<View>
    <Navbar />
    <Text>Page de connexion</Text>
</View>
);
}