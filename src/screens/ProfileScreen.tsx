import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppBackground } from '../components/AppBackground';
import { Card, Muted, SectionTitle } from '../components/ui';
import { useSalah } from '../context/SalahContext';
import { colors } from '../theme/colors';

export function ProfileScreen() {
  const { settings, updateSettings, clearAllData } = useSalah();

  const confirmClear = () => {
    Alert.alert(
      'Clear all data?',
      'This removes your prayer logs and garden progress from this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => clearAllData(),
        },
      ],
    );
  };

  return (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <SectionTitle>You</SectionTitle>
          <Muted>Privacy-first. All logs stay on this device.</Muted>

          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Practice camera</Text>
            <View style={styles.row}>
              <View style={styles.rowText}>
                <Text style={styles.label}>Hide camera preview</Text>
                <Text style={styles.hint}>
                  Camera still runs on-device for coaching. Nothing is recorded or uploaded.
                </Text>
              </View>
              <Switch
                value={settings.hideCameraPreview}
                onValueChange={(v) => updateSettings({ hideCameraPreview: v })}
                trackColor={{ true: colors.accent, false: colors.border }}
              />
            </View>
          </Card>

          <Card style={styles.card}>
            <Text style={styles.cardTitle}>About</Text>
            <Muted>
              Salah Coach helps you learn salah in practice mode and track your real prayers with a
              monthly garden. Practice never counts as fard salah and never plants a tree.
            </Muted>
          </Card>

          <Pressable style={styles.danger} onPress={confirmClear}>
            <Text style={styles.dangerText}>Clear all data</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  card: { marginTop: 16 },
  cardTitle: { color: colors.text, fontWeight: '700', fontSize: 16, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowText: { flex: 1 },
  label: { color: colors.text, fontSize: 15, fontWeight: '600' },
  hint: { color: colors.textMuted, fontSize: 13, marginTop: 4, lineHeight: 18 },
  danger: {
    marginTop: 24,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.danger,
    alignItems: 'center',
  },
  dangerText: { color: colors.danger, fontWeight: '600' },
});
