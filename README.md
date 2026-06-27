# Binge-Watch Matchmaker

Binge-Watch Matchmaker is an AI-powered movie recommendation app built with React Native, Expo, and Expo Router. Users describe their mood, vibe, or craving, and the app asks Google Gemini to suggest three movies that fit the moment.

The app is designed for quick “what should I watch tonight?” decisions, with a dark cinema-inspired interface, a surprise prompt button, and simple reset controls.

## Features

- Mood-based movie recommendations
- Google Gemini-powered suggestions
- “Surprise Me” random mood prompts
- Dark, streaming-inspired UI
- Loading state while recommendations are generated
- Reset button to clear the current search
- Expo Router tab navigation
- Runs on iOS, Android, and web through Expo

## Tech Stack

- React Native
- Expo
- Expo Router
- TypeScript
- Google Gemini API
- React Navigation
- Expo Haptics
- Expo Image
- React Native Reanimated

## Project Structure


matchmaker-app/
├── app/
│   ├── _layout.tsx              # Root layout and theme provider
│   ├── modal.tsx                # Modal route
│   └── (tabs)/
│       ├── _layout.tsx          # Bottom tab navigation
│       ├── index.tsx            # Main Matchmaker screen
│       └── explore.tsx          # Expo starter/reference screen
├── assets/
│   └── images/                  # App icons, splash images, and static assets
├── components/                  # Shared UI components
├── constants/
│   └── theme.ts                 # Light/dark theme colors and fonts
├── hooks/                       # Theme and color scheme hooks
├── scripts/
│   └── reset-project.js         # Expo starter reset script
├── app.json                     # Expo app configuration
├── package.json                 # Scripts and dependencies
└── tsconfig.json                # TypeScript configuration
### Getting Started
## Prerequisites
Make sure you have the following installed:
Node.js
npm
Expo Go app on your phone, or an iOS/Android simulator
## Installation
Clone the project and install dependencies:
npm install
Start the Expo development server:
npm start
Then choose how you want to run the app:
npm run ios
npm run android
npm run web
You can also scan the QR code from the Expo terminal using the Expo Go app.
## Available Scripts
npm start
Starts the Expo development server.
npm run ios
Starts the app on an iOS simulator.
npm run android
Starts the app on an Android emulator or connected Android device.
npm run web
Runs the app in a web browser.
npm run lint
Runs Expo’s linting checks.
npm run reset-project
Resets the starter project structure. Use carefully, because this script can move or delete existing app files.
## How It Works
The main screen is located at:
app/(tabs)/index.tsx
The user enters a mood such as:
A cozy mystery for a rainy night
The app sends that prompt to Google Gemini using the gemini-2.0-flash model. Gemini returns three movie recommendations in this format:
1. Title (Year) - Pitch.
2. Title (Year) - Pitch.
3. Title (Year) - Pitch.
The app then displays the generated recommendations inside the results panel.
## Gemini API Key
The app currently uses a Gemini API key inside the main screen file.
Before publishing or sharing this project publicly, move the API key into an environment variable and rotate the exposed key.
Recommended .env format:
EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
Then read it in the app with:
const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
Do not commit real API keys to GitHub or any public repository.
## App Configuration
The Expo configuration lives in:
app.json
## Current configuration includes:
App name: matchmaker-app
URL scheme: matchmakerapp
Portrait orientation
iOS tablet support
Android adaptive icons
Web static output
Expo Router plugin
Expo Splash Screen plugin
Typed routes enabled
React Compiler enabled
## Main User Flow
Open the app.
Type a movie mood or vibe.
Tap Find.
Wait for Gemini to generate recommendations.
Read the three suggested movies.
Tap the dice button for a random prompt.
Tap reset to clear the screen.
Future Improvements
Move Gemini calls to a backend service
Store favorite recommendations
Add genre filters
Add streaming availability
Add movie posters using TMDB or another movie database API
Improve recommendation formatting with cards
Add error messages for invalid or missing API keys
Remove the default Expo Explore screen before production
Add tests for prompt generation and API response handling
## Troubleshooting
Expo server will not start
Try clearing the Expo cache:
npx expo start --clear
Recommendations are not loading
Check that:
The device has internet access
The Gemini API key is valid
The API key has access to the selected Gemini model
The request is not being blocked by quota or billing limits
App works locally but not after sharing
If the API key was hardcoded and later removed or rotated, make sure the new environment variable is configured correctly.
