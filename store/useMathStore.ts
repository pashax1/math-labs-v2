import create from "zustand";

type Inputs = { a: string; b: string };

type MathState = {
  systems: string[];
  operation: string;
  inputs: Inputs;
  winner: string;
  setSystems: (a: string, b: string) => void;
  setOperation: (op: string) => void;
  setInputs: (vals: Inputs) => void;
  setWinner: (w: string) => void;
};

export const useMathStore = create<MathState>((set) => ({
  systems: [],
  operation: "",
  inputs: { a: "", b: "" },
  winner: "",
  setSystems: (a, b) => set(() => ({ systems: [a, b] })),
  setOperation: (op) => set(() => ({ operation: op })),
  setInputs: (vals) => set(() => ({ inputs: vals })),
  setWinner: (w) => set(() => ({ winner: w })),
}));
