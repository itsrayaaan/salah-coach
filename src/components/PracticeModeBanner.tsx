import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export function PracticeModeBanner() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Practice mode — not your fard salah</Text>
      <Text style={styles.sub}>
        The camera coaches posture on-device only. Nothing is recorded or uploaded. Logging real
        salah is separate on the Today tab.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.practiceBanner,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.accentSoft,
    marginBottom: 14,
  },
  title: {
    color: colors.accent,
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 4,
  },
  sub: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
  },
});
