import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { cores, estilos } from "../estilos";
import { reservarVaga, useVagas } from "../vagas";

export default function ReservaDeVagas() {
  const vagas = useVagas();
  const lotada = vagas === 0;
  const legenda = vagas === 1 ? "vaga disponível" : "vagas disponíveis";

  return (
    <ScrollView contentContainerStyle={estilos.conteudo}>
      <View style={estilos.coluna}>
        <Text accessibilityRole="header" style={styles.titulo}>Reserva de vagas</Text>

        <View style={styles.cartao}>
          <View accessible accessibilityLabel={`${vagas} ${legenda}`} accessibilityLiveRegion="polite">
            <Text style={styles.numero}>{vagas}</Text>
            <Text style={styles.legenda}>{legenda}</Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: lotada }}
            disabled={lotada}
            onPress={reservarVaga}
            style={({ pressed }) => [
              styles.botao,
              pressed && styles.pressionado,
              lotada && styles.botaoDesabilitado,
            ]}
          >
            <Text style={[styles.textoBotao, lotada && styles.textoDesabilitado]}>
              Reservar vaga
            </Text>
          </Pressable>

          {lotada && (
            <Text accessibilityLiveRegion="polite" style={styles.aviso}>Turma lotada</Text>
          )}
        </View>

        <Link href="/senhas" push style={styles.link}>Confirmar senha</Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  titulo: { color: cores.texto, fontSize: 26, fontWeight: "700" },
  cartao: {
    backgroundColor: cores.superficie,
    borderColor: "#D8E1DB",
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    gap: 18,
  },
  numero: {
    color: cores.texto,
    fontSize: 64,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
  legenda: { color: cores.secundario, fontSize: 17 },
  botao: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 10,
    backgroundColor: cores.destaque,
  },
  pressionado: { opacity: 0.82 },
  botaoDesabilitado: { backgroundColor: cores.desabilitado },
  textoBotao: { color: cores.superficie, fontSize: 16, fontWeight: "600" },
  textoDesabilitado: { color: cores.secundario },
  aviso: { color: cores.texto, fontSize: 16, fontWeight: "600" },
  link: {
    alignSelf: "center",
    padding: 12,
    color: cores.destaque,
    fontSize: 16,
    textDecorationLine: "underline",
  },
});
