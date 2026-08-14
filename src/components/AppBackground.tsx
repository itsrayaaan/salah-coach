import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

export function AppBackground({ children }: { children: React.ReactNode }) {
  return (
    <LinearGradient colors={['#0A1410', '#0F2419', '#0A1410']} style={styles.fill}>
      <View style={styles.fill}>{children}</View>
    </LinearGradient>
  );
}

export function PracticeBanner() {
  return (
    <View style={styles.banner}>
      <View style={styles.dot} />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  banner: {
    backgroundColor: colors.practiceBanner,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.accentSoft,
    marginBottom: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
    position: 'absolute',
    left: 12,
    top: 14,
  },
});
