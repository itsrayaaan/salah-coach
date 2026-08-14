import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppBackground } from '../components/AppBackground';
import { GardenScene } from '../components/GardenScene';
import { Card, Muted, SectionTitle } from '../components/ui';
import { useSalah } from '../context/SalahContext';
import { colors } from '../theme/colors';

export function GardenScreen() {
  const { gardenStats, gardenTrees } = useSalah();
  const monthLabel = gardenStats.monthStart.toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  const days = Object.keys(gardenStats.dailyBreakdown).sort().reverse();

  return (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <SectionTitle>Salaah Garden</SectionTitle>
          <Muted>{`${monthLabel} · Plant up to ${gardenStats.monthlyCap} trees`}</Muted>

          <Card style={styles.stats}>
            <View style={styles.statRow}>
              <StatPill label="Planted" value={String(gardenStats.treeCount)} />
              <StatPill label="Daily max" value={String(gardenStats.dailyCap)} />
              <StatPill
                label="Remaining"
                value={String(Math.max(0, gardenStats.monthlyCap - gardenStats.treeCount))}
              />
            </View>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: `${gardenStats.progress * 100}%` }]} />
            </View>
          </Card>

          <View style={styles.scene}>
            <GardenScene trees={gardenTrees} />
          </View>

          <Card>
            <Text style={styles.breakdownTitle}>Monthly breakdown</Text>
            {days.length === 0 ? (
              <Muted>Log your salaah on Today to start growing your garden.</Muted>
            ) : (
              days.map((day) => (
                <View key={day} style={styles.dayRow}>
                  <Text style={styles.dayLabel}>
                    {new Date(day + 'T12:00:00').toLocaleDateString(undefined, {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Text>
                  <Text style={styles.dayCount}>
                    {gardenStats.dailyBreakdown[day]} / {gardenStats.dailyCap}
                  </Text>
                </View>
              ))
            )}
          </Card>
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillValue}>{value}</Text>
      <Text style={styles.pillLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  stats: { marginTop: 16, marginBottom: 12 },
  statRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  pill: {
    flex: 1,
    backgroundColor: colors.bgElevated,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  pillValue: { color: colors.text, fontWeight: '700', fontSize: 18 },
  pillLabel: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  barBg: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: colors.accent },
  scene: { height: 320, marginBottom: 16 },
  breakdownTitle: { color: colors.text, fontWeight: '700', fontSize: 16, marginBottom: 10 },
  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dayLabel: { color: colors.textMuted },
  dayCount: { color: colors.text, fontWeight: '600' },
});
