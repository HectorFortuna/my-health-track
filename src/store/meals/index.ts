import { create } from 'zustand';
import { Meal } from '../../types/meal';

type MealsState = {
  meals: Meal[];
  addMeal: (meal: Meal) => void;
  removeMeal: (id: string) => void;
};

export const useMealsStore = create<MealsState>((set) => ({
  meals: [],
  addMeal: (meal) =>
    set((state) => ({
      meals: [...state.meals, meal],
    })),
  removeMeal: (id) =>
    set((state) => ({
      meals: state.meals.filter((m) => m.id !== id),
    })),
}));
