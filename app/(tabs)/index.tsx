import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={style.container}
    >
      <Text style={style.content}>Edit app/index.tsx to edit this screen.</Text>
      <Text> Hello</Text>
      
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    gap:20,
    justifyContent: "center",
    alignItems: "center",
  },
  content:{
    fontSize: 20,
    margin:40,
    color:"black"
  },
  about:{
    backgroundColor:"red",
    borderRadius:10,
    padding:10,
    fontWeight:"bold",
  }
});
