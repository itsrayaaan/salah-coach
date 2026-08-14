# Salah Coach

Learn salah in **practice mode** and track your real prayers with a **monthly garden** — one tree per logged fard.

## Features

- **Learn** — Wudu walkthrough + 2 rak'ah practice with on-device camera coaching (optional preview hidden)
- **Today** — Log Fajr, Dhuhr, Asr, Maghrib, Isha after real salah
- **Garden** — 3D monthly grove (5 trees/day, 140/month cap — ported from [salaah-tracker](https://github.com/itsrayaaan/salaah-tracker))
- **You** — Privacy settings, clear local data

Practice mode **never** counts as fard salah and **never** plants a tree.

## Run

```bash
cd SalahCoach
npm install
npm start
```

Scan the QR code with Expo Go, or run `npx expo run:ios` / `npx expo run:android` for a dev build.

## Test

```bash
npm test
npm run lint
```

## Stack

- Expo 57, React Native, TypeScript
- React Navigation (tabs + stack)
- AsyncStorage for logs
- expo-camera for practice pose coach (on-device only)
- expo-gl + Three.js for 3D garden

## Privacy

- Prayer logs stay on device
- Camera used only during practice lessons
- No recordings, no uploads
