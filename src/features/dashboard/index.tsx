import React from 'react';
import { View, Dimensions, Text } from 'react-native';
import { useAppSelector } from '../../store';
import { BarChart } from 'react-native-chart-kit';

export function Dashboard() {
  const meals = useAppSelector((state) => state.meals.meals);

  const caloriesByDay = meals.reduce<Record<string, number>>((acc, meal) => {
    const day = meal.timestamp.slice(0, 10);
    acc[day] = (acc[day] || 0) + meal.calories;
    return acc;
  }, {});

  const labels = Object.keys(caloriesByDay).sort();
  const data = labels.map((label) => caloriesByDay[label]);

  const screenWidth = Dimensions.get('window').width;

  return (
    <View>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>Calorias por dia</Text>
      {labels.length === 0 ? (
        <Text>Nenhum dado para mostrar.</Text>
      ) : (
       <BarChart
            data={{
                labels,
                datasets: [{ data }],
            }}
            width={screenWidth - 40}
            height={220}
            fromZero
            yAxisLabel=""        
            yAxisSuffix="kcal"   
            chartConfig={{
                backgroundColor: '#fff',
                backgroundGradientFrom: '#fff',
                backgroundGradientTo: '#fff',
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(34, 128, 176, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            }}
            style={{
                borderRadius: 8,
            }}
            />
      )}
    </View>
  );
}
