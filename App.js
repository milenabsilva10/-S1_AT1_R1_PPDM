import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View} from "react-native";
import { TextInput } from "react-native-web";
import Login from "./imagem";
import { ImageBackgroundComponent } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Login />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});

  