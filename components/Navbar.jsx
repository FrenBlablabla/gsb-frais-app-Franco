
import { View, Text, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
function Navbar() {
    const navigation = useNavigation();
    return (
        <View>
            <Pressable onPress={() => navigation.navigate("Home")}>
                <Text style={{ color: "white", marginRight: 16 }}>Accueil</Text>
            </Pressable>
            <Pressable onPress={() => navigation.navigate("Dashboard")}>
                <Text style={{ color: "white" }}>Tableau de bord</Text>
            </Pressable>
            
            <Pressable onPress={() => navigation.navigate("Login")}>
                <Text style={{ color: "white" }}>Connexion</Text>
            </Pressable>
        </View>
    );
}
export default Navbar;