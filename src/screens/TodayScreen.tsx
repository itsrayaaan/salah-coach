import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppBackground } from '../components/AppBackground';
import { Card, Muted, SectionTitle } from '../components/ui';
import { useSalah } from '../context/SalahContext';
import { PRAYERS } from '../models/prayer';
import { colors } from '../theme/colors';

export function TodayScreen() {
  const { logPrayer, unlogPrayer, isLoggedToday, gardenStats } = useSalah();

  const handleToggle = async (id: (typeof PRAYERS)[number]['id']) => {
    if (isLoggedToday(id)) {
      await unlogPrayer(id);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else {
      const ok = await logPrayer(id);
      if (ok) await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  return (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <SectionTitle>Today</SectionTitle>
          <Muted>Mark each fard after you pray. Each log plants a tree in your garden.</Muted>

          <Card style={styles.progressCard}>
            <Text style={styles.progressLabel}>This month</Text>
            <Text style={styles.progressValue}>
              {gardenStats.treeCount} / {gardenStats.monthlyCap} trees
            </Text>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: `${gardenStats.progress * 100}%` }]} />
            </View>
          </Card>

          <View style={styles.list}>
            {PRAYERS.map((p) => {
              const done = isLoggedToday(p.id);
              return (
                <Pressable
                  key={p.id}
                  style={[styles.row, done && styles.rowDone]}
                  onPress={() => handleToggle(p.id)}
                >
                  <MaterialCommunityIcons
                    name={p.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                    size={28}
                    color={done ? colors.accent : colors.textMuted}
                  />
                  <Text style={[styles.rowLabel, done && styles.rowLabelDone]}>{p.label}</Text>
                  <MaterialCommunityIcons
                    name={done ? 'check-circle' : 'circle-outline'}
                    size={26}
                    color={done ? colors.accent : colors.textMuted}
                  />
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.footer}>
            Practice mode on Learn never logs here. Only tap after your real salah.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  progressCard: { marginTop: 20, marginBottom: 16 },
  progressLabel: { color: colors.textMuted, fontSize: 13 },
  progressValue: { color: colors.text, fontSize: 22, fontWeight: '700', marginVertical: 8 },
  barBg: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 4,
  },
  list: { gap: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rowDone: { borderColor: colors.accentSoft, backgroundColor: colors.bgElevated },
  rowLabel: { flex: 1, color: colors.text, fontSize: 18, fontWeight: '600' },
  rowLabelDone: { color: colors.accent },
  footer: {
    marginTop: 20,
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
});
