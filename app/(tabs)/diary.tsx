import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function DiaryScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#FFD700', dark: '#333300' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#FFD700"
          name="book.fill"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Дневник</ThemedText>
      </ThemedView>
      <ThemedText>Здесь вы можете вести свой дневник.</ThemedText>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Как использовать:</ThemedText>
        <ThemedText>
          Добавляйте записи, отмечайте важные события и отслеживайте свои мысли.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  headerImage: {
    color: '#FFD700',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
});