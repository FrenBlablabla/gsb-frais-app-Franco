import Navbar from "../components/Navbar";
import { View, Text } from "react-native";
import { useState } from "react"; 
import { StyleSheet, FlatList } from "react-native"; 
import fraisData from "../data/frais.json"; 
import FraisCard from "../components/FraisCard";

export default function HomeScreen() {
    return (
        <View>
            <Navbar />
            <Text>Tableau de bord</Text>
        </View>
    );
}
export default function DashboardScreen() { 
    const [fraisList, setFraisList] = useState([]); 
    
    return ( 
    <FlatList 
    data={fraisList} 
    keyExtractor={(item) => item.id_frais.toString()} 
    renderItem={({ item }) => (
                <FraisCard frais={item} />
            )} 
    /> 
); 
}