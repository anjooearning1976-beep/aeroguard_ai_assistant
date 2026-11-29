# AeroGuard AI — Urban Air Quality Assistant

An accessible, secure, Generative AI-powered web application built for **Google for Developers × Hack2skill PromptWars Virtual**.

## Problem Statement
Urban residents face severe air pollution spikes (high PM2.5/PM10) without actionable, personalized guidance tailored to their daily commute, household sensitivity, and home setup.

## Solution & Key Features
- **Personalized GenAI Advisory:** Integrates **Google Gemini 2.5 Flash API** to generate tailored low-emission daily routines, indoor air quality hacks, and sustainable alternatives based on city, AQI severity, commute mode, and household profile.
- **Security-First Architecture:** Zero hardcoded secrets. Users supply their own Gemini API key directly in the browser session, with strict input sanitization and a built-in Smart Demo Mode fallback.
- **Accessible & Lightweight UI:** Built with semantic HTML5, ARIA live regions, high-contrast dark theme, and zero heavy dependencies (< 20 KB total).

## How to Run
1. Open the deployed live link or `index.html` in any modern web browser.
2. Click **"Load Sample Delhi NCR Profile"** or enter your city and lifestyle details.
3. Optionally paste a Google AI Studio Gemini API key for live AI generation, or click **"Generate AI Action Plan"** to test immediately.
4.
