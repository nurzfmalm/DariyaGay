import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function SOSScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#FF0000', dark: '#330000' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#FF0000"
          name="exclamationmark.triangle.fill"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">SOS</ThemedText>
      </ThemedView>
      <ThemedText>Экстренная помощь.</ThemedText>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">В случае опасности:</ThemedText>
        <ThemedText>
          Нажмите кнопку SOS для вызова помощи.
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
    color: '#FF0000',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
});
