import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.greeting}>おはようございます 💪</Text>
        <Text style={styles.subtitle}>今日のボディメイクを始めましょう</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>今日のサマリー</Text>
          <Text style={styles.cardValue}>摂取カロリー: -- kcal</Text>
          <Text style={styles.cardValue}>体重: -- kg</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>AIコーチからのメッセージ</Text>
          <Text style={styles.cardText}>
            食事写真を撮って、今日の栄養バランスを確認しましょう！
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1C1C1E' },
  scroll: { padding: 20 },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#8E8E93', marginBottom: 24 },
  card: {
    backgroundColor: '#2C2C2E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#FF6B35', marginBottom: 8 },
  cardValue: { fontSize: 15, color: '#FFFFFF', marginBottom: 4 },
  cardText: { fontSize: 14, color: '#AEAEB2', lineHeight: 20 },
});
