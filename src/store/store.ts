import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface Habit {
  id: string;
  name: string;
  frequency: "daily" | "weekly";
  completedDates: string[];
  createdAt: string;
}

interface HabitStore {
  habits: Habit[];
  addHabit: (name: string, frequency: "daily" | "weekly") => void;
  toggleHabit: (id: string, date: string) => void;
  removeHabit: (id: string) => void;
  fetchHabits: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const useHabitStore = create<HabitStore>()(
  persist(
    (set, get) => ({
      habits: [],
      isLoading: false,
      error: null,

      addHabit: (name, frequency) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              id: crypto.randomUUID(),
              name,
              frequency,
              completedDates: [],
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      toggleHabit: (id, date) =>
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id !== id) return habit;

            const isCompleted = habit.completedDates.includes(date);
            return {
              ...habit,
              completedDates: isCompleted
                ? habit.completedDates.filter((d) => d !== date)
                : [...habit.completedDates, date],
            };
          }),
        })),

      removeHabit: (id) =>
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
        })),

      fetchHabits: async () => {
        set({ isLoading: true, error: null });
        try {
          const currentHabits = get().habits;
          if (currentHabits.length > 0) {
            set({ isLoading: false });
            return;
          }

          await new Promise((resolve) => setTimeout(resolve, 1000));
          const mockHabits: Habit[] = [
            {
              id: crypto.randomUUID(),
              name: "Exercise",
              frequency: "daily",
              completedDates: [],
              createdAt: new Date().toISOString(),
            },
          ];
          set({
            habits: mockHabits,
            isLoading: false,
          });
        } catch (error) {
          set({ error: "Failed to fetch habits", isLoading: false });
        }
      },
    }),
    {
      name: "habits-local",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useHabitStore;
