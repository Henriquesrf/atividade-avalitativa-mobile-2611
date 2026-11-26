import { StyleSheet } from "react-native";

export const cores = {
  fundo: "#F6F8F7",
  superficie: "#FFFFFF",
  texto: "#18342B",
  secundario: "#53645D",
  destaque: "#175C46",
  borda: "#83988D",
  desabilitado: "#DCE3DF",
  erro: "#943827",
};

export const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  coluna: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    gap: 16,
  },
});
