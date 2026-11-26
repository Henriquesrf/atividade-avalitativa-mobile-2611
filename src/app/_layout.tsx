import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { cores, estilos } from "../estilos";

export default function Layout() {
  return (
    <SafeAreaView style={estilos.tela}>
      <StatusBar barStyle="dark-content" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: cores.fundo },
        }}
      />
    </SafeAreaView>
  );
}
