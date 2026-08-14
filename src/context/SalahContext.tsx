import React, { createContext, useContext } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useSalahStore, type SalahStore } from '../hooks/useSalahStore';
import { colors } from '../theme/colors';

const SalahContext = createContext<SalahStore | null>(null);

export function SalahProvider({ children }: { children: React.ReactNode }) {
  const store = useSalahStore();
  if (!store.loaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accent} size="large" />
      </View>
    );
  }
  return <SalahContext.Provider value={store}>{children}</SalahContext.Provider>;
}

export function useSalah() {
  const ctx = useContext(SalahContext);
  if (!ctx) throw new Error('useSalah must be used within SalahProvider');
  return ctx;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
