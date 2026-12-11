# PaddleGo - Agents Instructions

## IMPORTANT: How to launch the app

**ALWAYS restart the server when the user asks you to launch:**
```bash
kill $(lsof -ti :8081 2>/dev/null) 2>/dev/null; sleep 1; cd /Users/team/PaddleGo && npx expo start --localhost 2>&1 &
```

The user only needs to refresh `http://localhost:8081` in their browser. Don't ask them to restart - you do it.

## Project Overview
PaddleGo is a mobile app that shows sea conditions for paddle surfing using a traffic light (semaphore) system: green/yellow/red. Unlike the original PaddleGo.app (which only covers Spanish beaches), our version covers **all coastal areas** on an interactive map, plus an **Italian market variant**.

## Core Philosophy
- Simple: one glance at the map, you know if the sea is "pa' tabla"
- Safety first: warn about land wind, wave conditions, and weather
- Free: no ads, no accounts, no trackers
- Multilingual: Spanish (default) + Italian variant

## Tech Stack
- **Framework**: React Native with Expo SDK 57 (managed workflow)
- **Language**: TypeScript
- **Map**: react-native-maps
- **Weather Data**: Open-Meteo API (free, no key needed)
- **State Management**: React Context + hooks
- **Navigation**: Expo Router (file-based routing)
- **Storage**: AsyncStorage (favorites, settings)
- **Location**: expo-location

## Project Structure
```
PaddleGo/
├── App.tsx                    # Root component
├── index.ts                   # Entry point
├── app/                       # Expo Router screens
│   ├── (tabs)/                # Tab navigator
│   │   └── index.tsx          # Map screen (main)
│   └── _layout.tsx            # Root layout
├── src/
│   ├── components/            # Reusable components
│   ├── hooks/                 # Custom hooks (useColorScheme, useLocation, useSemaphore, useWeather)
│   ├── services/              # API and data services (openMeteo, semaphore, location)
│   ├── data/                  # Static data (coasts.ts, italy-zones.ts)
│   ├── types/                 # TypeScript types
│   └── constants/             # App constants
├── config/                    # App configuration
├── AGENTS.md                  # This file
├── PLAN.md                    # Project roadmap
└── package.json
```

## Key Implementation Rules

### Semaphore Logic
The semaphore is calculated per coastal zone (not just beaches):
- **Green**: Sea conditions are good for paddle surfing
- **Yellow**: Conditions are acceptable but with caution
- **Red**: Conditions are not safe for paddle surfing

### Import Paths
- ALL imports use `@/src/...` format (e.g., `@/src/hooks/useColorScheme`)
- Metro config handles the `@/*` → `./src/*` path alias
- The tsconfig.json extends `expo/tsconfig.base`

### Map System
- Use react-native-maps with Circle overlays for zones
- Show user location as blue dot
- Color-coded zones based on semaphore
- Zone radius: 3000m per zone

### Italian Variant
- Same app, different language (it)
- Italian coastal zones dataset
- Italian safety numbers (118 instead of 112)
- Switchable in settings

## Code Style
- TypeScript strict mode
- Functional components with hooks
- No class components
- Use Expo managed workflow
- All API calls wrapped in try/catch

## Testing
- Jest for unit tests
- React Native Testing Library for component tests

## Build & Distribution
- iOS: Xcode via Expo
- Android: Gradle via Expo
- Web: Expo web build (`npx expo start --web` or press `w` in terminal)

## Variant Flow
1. Default: Spain mode (Spanish language, Spanish coast)
2. Italian mode: Italy language, Italian coast, Italian safety numbers
3. Switchable in settings

## Notes
- The original PaddleGo uses Open-Meteo and calibrates models by comparing predictions with real sea conditions
- Land wind detection is critical - "el terral empuja mar adentro"
- Each zone needs calibrated thresholds (can be adjusted per region)

## Launch Command
```bash
kill $(lsof -ti :8081 2>/dev/null) 2>/dev/null; sleep 1; cd /Users/team/PaddleGo && npx expo start --localhost 2>&1 &
```
User refreshes browser only!
