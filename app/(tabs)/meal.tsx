import { View, Text, TouchableOpacity, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';

export default function MealScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: 'images',
      quality: 0.8,
      base64: true,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setAnalyzing(true);
      // TODO: Claude Vision APIで栄養分析
      setTimeout(() => setAnalyzing(false), 2000);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>食事を記録</Text>
        <Text style={styles.subtitle}>写真を撮るとAIが栄養を分析します</Text>

        <TouchableOpacity style={styles.cameraButton} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.preview} />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.cameraIcon}>📷</Text>
              <Text style={styles.cameraText}>タップして撮影</Text>
            </View>
          )}
        </TouchableOpacity>

        {analyzing && (
          <View style={styles.analyzingBox}>
            <ActivityIndicator color="#FF6B35" />
            <Text style={styles.analyzingText}>AIが分析中...</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1C1C1E' },
  content: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#8E8E93', marginBottom: 24 },
  cameraButton: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#2C2C2E',
  },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  cameraIcon: { fontSize: 48, marginBottom: 12 },
  cameraText: { fontSize: 16, color: '#8E8E93' },
  preview: { width: '100%', height: '100%' },
  analyzingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 20,
    padding: 16,
    backgroundColor: '#2C2C2E',
    borderRadius: 12,
  },
  analyzingText: { color: '#FFFFFF', fontSize: 15 },
});
