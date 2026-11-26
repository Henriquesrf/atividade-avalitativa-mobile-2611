import { useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { cores, estilos } from "../estilos";

export default function ConfirmacaoDeSenha() {
  const [senha, setSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const campoConfirmacao = useRef<TextInput>(null);
  const coincidem = senha === confirmacao;

  return (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={estilos.conteudo}
    >
      <View style={estilos.coluna}>
        <TextInput
          accessibilityLabel="Senha"
          placeholder="Senha"
          placeholderTextColor={cores.secundario}
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => campoConfirmacao.current?.focus()}
          style={styles.campo}
        />
        <TextInput
          ref={campoConfirmacao}
          accessibilityLabel="Confirme a senha"
          placeholder="Confirme a senha"
          placeholderTextColor={cores.secundario}
          value={confirmacao}
          onChangeText={setConfirmacao}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          returnKeyType="done"
          style={styles.campo}
        />

        {confirmacao.length > 0 && (
          <Text
            accessibilityLiveRegion="polite"
            style={[styles.mensagem, !coincidem && styles.diferentes]}
          >
            {coincidem ? "as senhas coincidem" : "as senhas são diferentes"}
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  campo: {
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 10,
    color: cores.texto,
    fontSize: 16,
  },
  mensagem: { color: cores.destaque, fontSize: 16, fontWeight: "600" },
  diferentes: { color: cores.erro },
});
