# Nutrition Tracker Starter

Starter web app for tracking daily calories, serving sizes, and macros with React and Firebase.

## Features included

- User profile form for age, height, weight, sex, and activity level
- Safe daily calorie estimate using BMR/TDEE logic
- Food entry form for calories, protein, carbs, fat, and serving size
- Daily nutrition dashboard with visual macro bars
- Firebase Firestore scaffolding for saving profiles and food logs

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Copy the environment file and add your Firebase project values:

```bash
cp .env.example .env
```

3. Start the app:

```bash
npm run dev
```

## Firebase setup

Create a Firebase project with Firestore enabled, then paste your values into `.env`.

Suggested Firestore collections:

- `profiles`
- `foodEntries`

The starter uses a simple `demo-user` id for now. You can replace that later with Firebase Authentication.

## USDA food search setup

To enable food lookup and auto-fill in the meal form:

1. Get a FoodData Central API key from USDA
2. Add it to `.env` as:

```bash
VITE_USDA_API_KEY=your_usda_api_key
```

Without this key, the meal form still works with manual entry.
