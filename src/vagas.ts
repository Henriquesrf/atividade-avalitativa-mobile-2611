import { useSyncExternalStore } from "react";

// As vagas pertencem à sessão do app e continuam reservadas ao trocar de tela.
let vagasDisponiveis = 5;
const ouvintes = new Set<() => void>();

function acompanharVagas(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}

function lerVagas() {
  return vagasDisponiveis;
}

export function useVagas() {
  return useSyncExternalStore(acompanharVagas, lerVagas, lerVagas);
}

export function reservarVaga() {
  if (vagasDisponiveis === 0) return;

  vagasDisponiveis -= 1;
  ouvintes.forEach((atualizar) => atualizar());
}
