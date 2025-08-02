import { nutritionixApi } from './client';

export interface FoodItem {
  food_name: string;
  nf_calories: number;
  serving_qty: number;
  serving_unit: string;
  photo: {
    thumb: string;
  };
}

export async function searchFood(query: string): Promise<FoodItem[]> {
  const response = await nutritionixApi.post('/natural/nutrients', {
    query,
  });

  return response.data.foods;
}
