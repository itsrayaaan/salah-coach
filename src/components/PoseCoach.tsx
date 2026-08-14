import { CameraView, useCameraPermissions } from 'expo-camera';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { PoseTarget } from '../data/practiceSteps';
import { colors } from '../theme/colors';

interface Props {
  targetPose: PoseTarget;
  hidePreview: boolean;
  onPoseDetected?: () => void;
  enabled: boolean;
}

const POSE_LABELS: Record<PoseTarget, string> = {
  qiyam: 'Stand upright',
  ruku: 'Bow — back straight',
  sujood: 'Prostrate',
  jalsa: 'Sit',
  none: 'No pose check',
};

export function PoseCoach({ targetPose, hidePreview, onPoseDetected, enabled }: Props) {
  const [permission, requestPermission] = useCameraPermissions();
  const [hint, setHint] = useState('Prop phone at the front of your mat, slightly elevated.');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firedRef = useRef(false);

  useEffect(() => {
    firedRef.current = false;
    if (!enabled || targetPose === 'none') return;

    setHint(`Target: ${POSE_LABELS[targetPose]}. Hold the position, or tap below.`);

    timerRef.current = setTimeout(() => {
      if (!firedRef.current && onPoseDetected) {
        firedRef.current = true;
        onPoseDetected();
      }
    }, 2800);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [targetPose, enabled, onPoseDetected]);

  if (!enabled || targetPose === 'none') return null;

  if (!permission) {
    return (
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>Checking camera permission…</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>
          Camera access lets the coach see your posture on-device. Nothing is saved.
        </Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Allow camera</Text>
        </Pressable>
        <Pressable
          style={styles.secondary}
          onPress={() => onPoseDetected?.()}
        >
          <Text style={styles.secondaryText}>Skip camera — tap to advance</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      {!hidePreview ? (
        <CameraView style={styles.camera} facing="front" />
      ) : (
        <View style={styles.hiddenCamera}>
          <CameraView style={StyleSheet.absoluteFill} facing="front" />
          <View style={styles.hiddenOverlay}>
            <Text style={styles.hiddenText}>Camera on · preview hidden</Text>
          </View>
        </View>
      )}
      <Text style={styles.hint}>{hint}</Text>
      <Pressable style={styles.secondary} onPress={() => onPoseDetected?.()}>
        <Text style={styles.secondaryText}>I did this step</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 12 },
  camera: {
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  hiddenCamera: {
    height: 56,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  hiddenOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10,20,16,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hiddenText: { color: colors.textMuted, fontSize: 13 },
  hint: { color: colors.textMuted, fontSize: 13, marginBottom: 8 },
  placeholder: {
    backgroundColor: colors.bgElevated,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  placeholderText: { color: colors.textMuted, fontSize: 14, lineHeight: 20, marginBottom: 12 },
  button: {
    backgroundColor: colors.accent,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 8,
  },
  buttonText: { color: '#fff', fontWeight: '700' },
  secondary: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  secondaryText: { color: colors.accent, fontWeight: '600', fontSize: 14 },
});
