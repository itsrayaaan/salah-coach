import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppBackground } from '../components/AppBackground';
import { Card, Muted, SectionTitle } from '../components/ui';
import { LESSONS } from '../data/practiceSteps';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

export function LearnScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <SectionTitle>Learn</SectionTitle>
          <Muted>
            Step-by-step lessons. The 2 rak'ah practice uses your camera on-device only — never
            recorded.
          </Muted>

          <View style={styles.list}>
            {LESSONS.map((lesson) => (
              <Pressable
                key={lesson.id}
                onPress={() => navigation.navigate('Practice', { lessonId: lesson.id })}
              >
                <Card style={styles.lessonCard}>
                  <View style={styles.lessonRow}>
                    <View style={styles.iconWrap}>
                      <MaterialCommunityIcons
                        name={lesson.usesCamera ? 'camera-account' : 'water'}
                        size={28}
                        color={colors.accent}
                      />
                    </View>
                    <View style={styles.lessonText}>
                      <Text style={styles.lessonTitle}>{lesson.title}</Text>
                      <Text style={styles.lessonSub}>{lesson.subtitle}</Text>
                      <Text style={styles.lessonMeta}>{lesson.steps.length} steps</Text>
                    </View>
                    <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textMuted} />
                  </View>
                </Card>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  list: { marginTop: 20, gap: 12 },
  lessonCard: { padding: 0 },
  lessonRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14 },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonText: { flex: 1 },
  lessonTitle: { color: colors.text, fontSize: 18, fontWeight: '700' },
  lessonSub: { color: colors.textMuted, fontSize: 14, marginTop: 2 },
  lessonMeta: { color: colors.accent, fontSize: 12, marginTop: 6, fontWeight: '600' },
});
