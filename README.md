# Tailor – React Native App

A React Native (Expo) app that runs on **Android** and **iOS**, with a professional project structure and auth UI (Login & Signup).

## Project structure

```
tailor/
├── App.tsx                 # App entry, wraps RootNavigator
├── index.ts                # Expo entry
├── app.json
├── package.json
├── tsconfig.json
├── assets/                 # Images, fonts, etc.
└── src/
    ├── components/         # Reusable UI (Input, Button)
    │   ├── Input.tsx
    │   ├── Button.tsx
    │   └── index.ts
    ├── navigation/         # React Navigation setup
    │   ├── RootNavigator.tsx
    │   └── index.ts
    ├── screens/            # App screens
    │   ├── LoginScreen.tsx
    │   ├── SignupScreen.tsx
    │   └── index.ts
    ├── theme/              # Colors, spacing, typography
    │   ├── colors.ts
    │   ├── spacing.ts
    │   └── index.ts
    └── types/              # TypeScript types (e.g. navigation)
        ├── navigation.ts
        └── index.ts
```

## Run the app

- **Start dev server:** `npm start`
- **Android:** `npm run android` (or press `a` after `npm start`)
- **iOS:** `npm run ios` (or press `i` after `npm start`; requires macOS/Xcode)

## Features

- **Login screen:** Email + password, validation, link to Signup
- **Signup screen:** Name, email, password, confirm password, validation, link to Login
- **Navigation:** Stack navigator between Login and Signup
- **Theme:** Shared `colors` and `spacing` in `src/theme`
- **Types:** Typed navigation params in `src/types`

## Next steps

- Connect Login/Signup to your backend (replace the `setTimeout` placeholders in the screens).
- Add more screens and navigators under `src/screens` and `src/navigation`.
- Extend `src/theme` and reuse `src/components` for new screens.
