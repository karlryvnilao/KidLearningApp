<<<<<<< HEAD
# KidLearn — Android App Setup Guide

This project turns the KidLearn React web app into a real installable **Android app** (APK/AAB) that you can upload to **Google Play Store**, using [Capacitor](https://capacitorjs.com/).

---

## ✅ What you need installed first

1. **Node.js** (v18+) — https://nodejs.org
2. **Visual Studio Code** — https://code.visualstudio.com
3. **Android Studio** — https://developer.android.com/studio
   - During install, let it install the Android SDK + an emulator (or use your phone)

---

## 🚀 Step-by-step

### 1. Open this folder in VS Code
Open the `kidlearn-app` folder (this one) in VS Code.

### 2. Install dependencies
Open the VS Code terminal (`Terminal > New Terminal`) and run:

```bash
npm install
```

### 3. Test it in the browser first (optional but recommended)
```bash
npm run dev
```
Open the printed `localhost` link in Chrome to confirm everything works (login, modules, activities, voice, teacher dashboard).

### 4. Build the web app
```bash
npm run build
```
This creates a `dist/` folder — the production version of your app.

### 5. Add the Android platform
Run this **once**, the first time only:
```bash
npx cap add android
```
This creates an `android/` folder — a full native Android project.

### 6. Sync your build into the Android project
Every time you change code and rebuild, run:
```bash
npm run build
npx cap sync android
```

### 7. Open it in Android Studio
```bash
npx cap open android
```
This launches Android Studio with your app loaded.

### 8. Run on an emulator or your phone
- In Android Studio, click the green ▶ **Run** button
- Pick an emulator, or plug in your Android phone (with USB debugging enabled) and select it
- The KidLearn app will install and launch like a real app 🎉

---

## 📦 Building the file to upload to Google Play

1. In Android Studio: `Build > Generate Signed Bundle / APK`
2. Choose **Android App Bundle (.aab)** — this is what Google Play requires
3. Create a **signing key** (keystore) — Android Studio will guide you through this. **Save this keystore file and its password somewhere safe.** You'll need the same one for every future update of your app — losing it means you can never update the app again.
4. Once built, you'll get a `.aab` file — this is what you upload.

---

## 🏪 Uploading to Google Play Store

1. Go to https://play.google.com/console
2. Pay the **one-time $25 USD developer registration fee** (Google charges this once, ever)
3. Create a new app:
   - App name: **KidLearn**
   - Category: Education
   - Upload your `.aab` file
   - Fill in app description, screenshots (Android Studio can generate these from the emulator), privacy policy link, content rating (this app should qualify as suitable for children — fill the Google Play "Designed for Families" questionnaire honestly)
4. Submit for review (usually takes 1–7 days for new developer accounts)

---

## 🎤 Important note on Voice Recognition

The Web Speech API used for the voice recognition activity **does not work inside Capacitor's native WebView by default** — it's a browser-only feature. To make voice recognition work in the real Android app, you have two options:

- **Option A (easier):** Use the matching-game activity as the primary activity in the app version, and keep voice recognition as a "best in browser" feature
- **Option B (more work):** Add the Capacitor Speech Recognition community plugin:
  ```bash
  npm install @capacitor-community/speech-recognition
  npx cap sync android
  ```
  This requires updating the `VoiceActivity` component to call the native plugin instead of `window.SpeechRecognition`. Let me know if you'd like me to wire this up.

---

## 📁 Project structure

```
kidlearn-app/
├── src/
│   ├── App.jsx          ← the full app (all screens, logic, styles)
│   └── main.jsx         ← React entry point
├── index.html
├── package.json
├── vite.config.js
├── capacitor.config.ts
└── android/              ← created after `npx cap add android`
```
=======
# KidLearningApp
>>>>>>> b58a9402e384ddf0fc777deeb4e9ecc52c14d218
