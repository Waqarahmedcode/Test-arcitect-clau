import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Slot = "morning" | "afternoon" | "evening";

type Day = Record<Slot, string | null>;

type State = {
  saved: string[];
  day: Day;
  name: string;
  toggleSaved: (id: string) => void;
  assign: (slot: Slot, id: string | null) => void;
  setName: (name: string) => void;
  clearDay: () => void;
};

const emptyDay: Day = { morning: null, afternoon: null, evening: null };

export const slots: { id: Slot; label: string; when: string }[] = [
  { id: "morning", label: "Morning", when: "Slow start" },
  { id: "afternoon", label: "Afternoon", when: "Out wandering" },
  { id: "evening", label: "Evening", when: "Lamps on" },
];

export const useVenice = create<State>()(
  persist(
    (set, get) => ({
      saved: [],
      day: emptyDay,
      name: "",
      toggleSaved: (id) => {
        const saved = get().saved.includes(id)
          ? get().saved.filter((item) => item !== id)
          : [...get().saved, id];
        set({ saved });
      },
      assign: (slot, id) => {
        const day: Day = { ...get().day, [slot]: id };
        if (id) {
          (Object.keys(day) as Slot[]).forEach((key) => {
            if (key !== slot && day[key] === id) day[key] = null;
          });
        }
        set({ day });
      },
      setName: (name) => set({ name: name.slice(0, 24) }),
      clearDay: () => set({ day: emptyDay }),
    }),
    { name: "venice-guide", skipHydration: true },
  ),
);
