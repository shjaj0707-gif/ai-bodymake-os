import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function WeightScreen() {
  const [weight, setWeight] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>体重を記録</Text>
        <Text style={styles.subtitle}>毎日同じ時間に測定しましょう</Text>

        <View style={styles.inputCard}>
          <TextInput
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            placeholder="70.0"
            placeholderTextColor="#48484A"
            keyboardType="decimal-pad"
          />
          <Text style={styles.unit}>kg</Text>
        </View>

        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveButtonText}>記録する</Text>
        </TouchableOpacity>

        <View style={styles.chartPlaceholder}>
          <Text style={styles.chartPlaceholderText}>
            📊 データが蓄積されるとグラフが表示されます
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1C1C1E' },
  content: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#8E8E93', marginBottom: 24 },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  unit: { fontSize: 20, color: '#8E8E93', marginLeft: 8 },
  saveButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  saveButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '600' },
  chartPlaceholder: {
    backgroundColor: '#2C2C2E',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  chartPlaceholderText: { color: '#48484A', fontSize: 14, textAlign: 'center' },
});
