import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { calculateExercises } from './utils/calculateExercises';

export default function App() {
  const dailyHours = [3, 0, 2, 4.5, 0, 3, 1];
  const target = 2;

  const result = calculateExercises(dailyHours, target);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📈 Resumen Semanal de Ejercicio</Text>
      <Text style={styles.text}>📅 Días del periodo: {result.periodLength}</Text>
      <Text style={styles.text}>🏋️‍♂️ Dias de entrenamiento: {result.trainingDays}</Text>
      <Text style={styles.text}>🎯 Objetivo diario: {result.target} horas</Text>
      <Text style={styles.text}>📊 Promedio semanal: {result.average.toFixed(2)} horas</Text>
      <Text style={styles.text}>✅ ¿Se alcanzó el objetivo?: {result.success ? 'Sí' : 'No'}</Text>
      <Text style={styles.text}>⭐ Calificacion: {result.rating}</Text>
      <Text style={styles.comment}>📝 {result.ratingDescription}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#333',
  },
  text: {
    fontSize: 16,
    marginBottom: 8,
    color: '#555',
  },
  comment: {
    fontSize: 16,
    marginTop: 12,
    fontStyle: 'italic',
    color: '#007b5f',
  },
});

