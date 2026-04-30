import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  Button
} from "react-native";
import { useState } from "react";


export default function Login() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("")

  const login = () => {
    if (email ==="adimin" && password === "1234"){
      alert ("CREDENCIAIS VÁLIDAS!")
    }else{
      alert("CREDENCIAIS INVÁLIDAS!")
    }
  }

  return (
    <ImageBackground
      source={require("./src/imagemLogin.jpg")}
      style={styles.container}
    >
      <View style={styles.card}>
        <TextInput placeholder="DIGITE SEU NOME" value={user} onChangeText={(value) => setUser(value)} />

        <TextInput
          placeholder="DIGITE SEU EMAIL" value={email} onChangeText={(value) => setEmail(value)}
          keyboardType="email-address"
        />

        <TextInput placeholder="DIGITE SUA SENHA" secureTextEntry={true} value={password} onChangeText={(value) => setPassword(value)} /> 
      </View>

      <TouchableOpacity
        style={[styles.button, styles.Login]} activeOpacity={0.6} onPress={login}
      >
        <Text>LOGIN</Text> 
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "25%",
    height: "25%",
    backgroundColor: "#4f94cd",
    shadowOffset: { width: 0, height: 10, width: 10 },
    shadowColor: "#36648b",
    justifyContent: "center",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderEndEndRadius: 20,
    borderEndStartRadius: 20,
    gap: 40,
  },

  button: {
    justifyContent: "center",
    alignItems: "center",
    width: 200,
    height: 60,
    borderRadius: 30,
    borderWidth: 0.2,
    borderColor: "#0db5e3cf",
    borderBottomWidth: 8,
    marginVertical: 10,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 5,
  },

});
