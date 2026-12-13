<div align="center">

<img src="assets/icon.png" alt="WaveFM Icon" width="110" />

# 📻 WaveFM

**Fast, ad-free Indian FM & online radio—built natively for Android in Kotlin & Jetpack Compose at 60–144Hz.**

[![Latest Release](https://img.shields.io/github/v/release/Iron792/WaveFM-Official?style=for-the-badge&color=FF4D6D&label=Latest%20Release)](https://github.com/Iron792/WaveFM-Official/releases/latest)
[![Total Downloads](https://img.shields.io/github/downloads/Iron792/WaveFM-Official/total?style=for-the-badge&color=3DDC84&label=Downloads)](https://github.com/Iron792/WaveFM-Official/releases)
[![Android](https://img.shields.io/badge/Android-7.0%2B-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://www.android.com/)
[![Material 3](https://img.shields.io/badge/UI-Material%203%20Expressive-6750A4?style=for-the-badge)](https://m3.material.io/)
[![Buy Me a Coffee](https://img.shields.io/badge/Support-Buy%20Me%20a%20Coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iron7)

[📲 Download Latest APK](https://github.com/Iron792/WaveFM-Official/releases/latest) • [🌐 Try Web Player](https://wavefm-web.vercel.app/) • [📦 All Releases](https://github.com/Iron792/WaveFM-Official/releases) • [🐛 Report Bug / Request Station](https://github.com/Iron792/WaveFM-Official/issues) • [☕ Support](https://buymeacoffee.com/iron7)

</div>

---

## 📸 Screenshots

<div align="center">

| Tuner (AMOLED) | Tuner (Dynamic Light) | Radio Directory | Settings & Sleep Timer |
| :---: | :---: | :---: | :---: |
| <img src="screenshots/player_dark.png" width="200" alt="Player Dark" /> | <img src="screenshots/player_light.png" width="200" alt="Player Light" /> | <img src="screenshots/directory.png" width="200" alt="Directory" /> | <img src="screenshots/settings.png" width="200" alt="Settings" /> |

</div>

---

## ✨ Features

### 🇮🇳 Built for Indian Airwaves
- **Dual Playback Modes (Online & Offline FM):** Stream live Indian internet radio over Wi-Fi/mobile data, or switch to Offline FM mode using 3.5mm wired earphones as an antenna (with graceful fallback on devices without a native FM chip).
- **All-India & Bhopal Directory:** Powered by a hybrid directory combining the [Radio Browser API](https://www.radio-browser.info/) with curated Indian & local stations—including Vividh Bharati, Akashvani, Bollywood, Indie, Retro, News, Devotional, Chill, and Bhopal FM/AM channels (`92.7 BIG FM`, `93.5 Red FM`, `94.3 MY FM`, `98.3 Radio Mirchi`, `103.5 Vividh Bharati`, `104.2 Gyan Vani`, `1593 kHz Akashvani Bhopal`).
- **Strict State-by-State Regional Mode:** Filter and lock playback across all **28 Indian States & 8 Union Territories** with on-demand state fetching and a saved default region. When a region is set, the directory, `Next`, `Previous`, `Shuffle`, and lock-screen controls loop strictly within that state's stations.
- **Custom Stream URLs:** Add and play your own `http://` or `https://` MP3, AAC, or HLS (`.m3u8`) radio streams right from Settings.

### 🎨 Material 3 Expressive & Tuner-First UI
- **Dynamic Station-Colored Theming:** Smoothly adapts ambient gradients, frequency dials, sliders, and accents to match the currently playing radio channel across both **Light Mode** and **Dark Mode**.
- **Pure AMOLED Black & Material You:** Supports Android 12+ Material You Dynamic Color, true `#000000` AMOLED surfaces, and full edge-to-edge system bars with zero flash on cold start.
- **Interactive Frequency Tuner:** Smooth `87.5 – 108.0 MHz` scrubbing with custom tick marks, haptic feedback, expressive morphing Play/Pause pill, inline volume slider with quick-mute, real-time codec/bitrate readout, and safe handling for AM online stations (`1593 kHz`).
- **Expressive Loaders & Scrollbars:** Official Material 3 Expressive `LoadingIndicator` states for stream buffering and a Draw-phase Material 3 scrollbar for lag-free list scrolling.

### ⚡ Rich Media3 Audio & 120fps Performance
- **Media3 Playback & Notifications:** Reliable background playback via `MediaSessionService`, HLS (`.m3u8`) support, live ICY track metadata, audio focus handling, and dynamically generated Canvas artwork for Android media notifications.
- **Built-in Sleep Timer:** Set a `15m–60m` timer with a gentle 5-second volume fade-out.
- **Tiny Footprint & 60–144Hz Smooth:** Instant Material 3 `NavigationBar` tab switching, pre-flattened `LazyColumn` lists, zero bloated networking or icon libraries, R8 full-mode shrinking, and AOT Baseline Profiles (`ProfileInstaller`).

---

## 🛠️ Under the Hood

| Layer | Technology |
| :--- | :--- |
| **Language & UI** | Kotlin, Jetpack Compose, Material Design 3 Expressive |
| **Architecture** | MVVM + Unidirectional Data Flow (`StateFlow`) |
| **Audio Engine** | AndroidX Media3 (`ExoPlayer`, `MediaSessionService`, `HLS`) |
| **Networking & Storage** | Native `HttpURLConnection` + `DataStore` (Zero third-party bloat) |
| **Optimization** | R8 Full Mode, Resource Shrinking, AOT Baseline Profiles, Custom Vector Drawables |
| **Web Companion** | React, Vite, Tailwind CSS, `hls.js` ([wavefm-web.vercel.app](https://wavefm-web.vercel.app/)) |

---

## 📲 Installation

1. Open the [**Latest Release**](https://github.com/Iron792/WaveFM-Official/releases/latest) page.
2. Expand **Assets** and download **`WaveFM.apk`**.
3. Tap the downloaded APK on your Android device (allow *Install from unknown sources* if prompted).
4. Launch **WaveFM** and tune in—no account, no ads, and no tracking.

> **Requirements:** Android 7.0 (API 24) or higher  
> **Package ID:** `com.ironic7.wavefm`  
> **Supported Streams:** `HLS (.m3u8)`, `MP3`, `AAC`, `OGG` (Online) + Native FM Chip (Offline)

---

## 🎮 Controls

| Control | Action |
| :--- | :--- |
| **Frequency Slider / Dial** | Scrub across `87.5 – 108.0 MHz` to jump between FM stations |
| **Play / Pause Pill** | Start or pause live playback (morphs smoothly with state) |
| **`⏮` / `⏭`** | Loop Previous / Next station (strictly locked to your selected Region) |
| **Speaker Icon (Left)** | Tap to Quick-Mute / Unmute and restore previous volume |
| **Utility Row** | Toggle **Online/Offline**, **Stream Info**, **Favorite**, **Sleep Timer**, and **Shuffle** |
| **Stations Search & Chips** | Filter by genre, favorites, or lock to any Indian State / UT |

---

## 🐛 Feedback, Bugs & Station Requests

This repository hosts the **official APK releases and issue tracker** for WaveFM *(source code is private)*.

Found a broken stream, a UI quirk, or want your city's local station added?  
Open an issue on the [**Issues Tab**](https://github.com/Iron792/WaveFM-Official/issues) with your **Android version**, **device model**, and a quick description (or screenshot).

---

## ☕ Support Development

If WaveFM made your daily commute or late-night radio sessions better, consider fueling future updates:

<a href="https://buymeacoffee.com/iron7" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="45" />
</a>

---

> *Disclaimer: WaveFM streams publicly available online radio broadcasts and does not host or own any audio content. All station names, frequencies, and trademarks belong to their respective broadcasters.*

<div align="center">

Made with ❤️ by **𝕀𝕣⎊𝕟7**  
[GitHub](https://github.com/Iron792) • [Portfolio](https://iron7.me) • [Web Player](https://wavefm-web.vercel.app/) • [Telegram](https://t.me/dev_iron7) • [Buy Me a Coffee](https://buymeacoffee.com/iron7)

</div>
