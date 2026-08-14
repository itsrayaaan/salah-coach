import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppBackground } from '../components/AppBackground';
import { PoseCoach } from '../components/PoseCoach';
import { PracticeModeBanner } from '../components/PracticeModeBanner';
import { Card } from '../components/ui';
import { useSalah } from '../context/SalahContext';
import { LESSONS } from '../data/practiceSteps';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

export function PracticeScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'Practice'>>();
  const navigation = useNavigation();
  const { settings } = useSalah();
  const lesson = useMemo(
    () => LESSONS.find((l) => l.id === route.params.lessonId) ?? LESSONS[0],
    [route.params.lessonId],
  );

  const [stepIndex, setStepIndex] = useState(0);
  const step = lesson.steps[stepIndex];
  const isLast = stepIndex >= lesson.steps.length - 1;
  const progress = (stepIndex + 1) / lesson.steps.length;

  const advance = useCallback(async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (isLast) {
      navigation.goBack();
      return;
    }
    setStepIndex((i) => i + 1);
  }, [isLast, navigation]);

  return (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <Pressable onPress={() => navigation.goBack()}>
              <Text style={styles.back}>← Back</Text>
            </Pressable>
            <Text style={styles.title}>{lesson.title}</Text>
            <Text style={styles.stepCount}>
              Step {stepIndex + 1} of {lesson.steps.length}
            </Text>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: `${progress * 100}%` }]} />
            </View>
          </View>

          {lesson.usesCamera && <PracticeModeBanner />}

          {lesson.usesCamera && (
            <PoseCoach
              targetPose={step.pose}
              hidePreview={settings.hideCameraPreview}
              enabled={step.pose !== 'none'}
              onPoseDetected={advance}
            />
          )}

          <Card>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.instruction}>{step.instruction}</Text>

            {step.arabic && (
              <View style={styles.recitation}>
                <Text style={styles.arabic}>{step.arabic}</Text>
                {step.transliteration && (
                  <Text style={styles.translit}>{step.transliteration}</Text>
                )}
                {step.meaning && <Text style={styles.meaning}>{step.meaning}</Text>}
              </View>
            )}
          </Card>

          <Pressable style={styles.primary} onPress={advance}>
            <Text style={styles.primaryText}>
              {isLast ? 'Complete lesson' : 'Next step'}
            </Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 16 },
  back: { color: colors.accent, fontSize: 16, marginBottom: 8 },
  title: { color: colors.text, fontSize: 26, fontWeight: '800' },
  stepCount: { color: colors.textMuted, marginTop: 4, marginBottom: 10 },
  barBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: colors.accent },
  stepTitle: { color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: 8 },
  instruction: { color: colors.textMuted, fontSize: 16, lineHeight: 24 },
  recitation: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  arabic: {
    color: colors.text,
    fontSize: 26,
    textAlign: 'right',
    lineHeight: 40,
    marginBottom: 8,
  },
  translit: { color: colors.accent, fontSize: 16, fontStyle: 'italic', marginBottom: 4 },
  meaning: { color: colors.textMuted, fontSize: 14 },
  primary: {
    marginTop: 20,
    backgroundColor: colors.accent,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryText: { color: '#fff', fontWeight: '700', fontSize: 17 },
});
