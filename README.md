# SEM-TRACKER


# SEMESTER Tracker

![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?style=flat&logo=android&logoColor=white)
![Built with Capacitor](https://img.shields.io/badge/Built%20with-Capacitor-119EFF?style=flat&logo=capacitor&logoColor=white)
![Release](https://img.shields.io/badge/Release-v1.0.0-blue?style=flat)

A clean, lightweight Android app built to help college students stay on top of their semester. Built with standard web technologies and packaged as a standalone, offline-ready Android app using Capacitor.

---

## Download & Install

1. Go to the [**Latest Release**](https://github.com/ankitbh27/SEM-TRACKER/releases/latest).
2. Under **Assets**, tap `app-debug.apk` to download it.
3. Open the downloaded file on your Android phone.
4. If prompted, allow installation from unknown sources (or tap **More details → Install anyway** on the Google Play Protect dialog).
5. Tap **Install** (or **Update** if you already have an older version installed).

> **Note:** Because this is a debug build (`app-debug.apk`), Android may show a Play Protect warning on first install.

---

## Features

- **Custom Branding:** Features the graduation cap and book app icon with adaptive icon support.
- **Standalone Android App:** Ready-to-install APK packaged with Capacitor—no browser required.
- **Offline-Ready:** Runs directly on your device without needing an active internet connection.
- **Lightweight & Fast:** Built with vanilla HTML, CSS, and JavaScript for instant load times.

---

## Project Structure

```text
SEM-TRACKER/
├── index.html             # Main app layout
├── app.js                 # Core app logic
├── data.js                # App data and state
├── manifest.json          # Web app manifest
├── capacitor.config.json  # Capacitor configuration
├── package.json           # Project metadata and scripts
├── www/                   # Compiled web assets synced to Android
└── android/               # Native Android Studio project wrapper
