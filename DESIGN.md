---
name: Animanga Heaven Glassmorphism from container
description: Warm Sunny Anime Frosted Glassmorphism Design System matching reference photo
colors:
  primary: "#F9BD28"
  primary-hover: "#E5A515"
  primary-dark: "#854D0E"
  primary-light: "#FFF8E1"
  logo-gold: "#FAB938"
  text-dark: "#181A1E"
  text-muted: "#4E4B47"
  text-dim: "#5E5A56"
  text-purple: "#626376"
  glass-canvas: "rgba(255, 255, 255, 0.5)"
  glass-card: "rgba(255, 255, 255, 0.68)"
  glass-card-hover: "rgba(255, 255, 255, 0.78)"
  glass-solid: "#FFFFFF"
  glass-border: "rgba(255, 255, 255, 0.85)"
  glass-border-subtle: "rgba(255, 255, 255, 0.65)"
  glass-border-dark: "rgba(0, 0, 0, 0.08)"
  glass-border-faint: "rgba(0, 0, 0, 0.06)"
  glass-shadow-dark: "rgba(0, 0, 0, 0.2)"
  input-border: "rgba(0, 0, 0, 0.12)"
  surface-subtle: "#F4F5F7"
  surface-backdrop: "rgba(24, 20, 16, 0.55)"
  bokeh-warm: "rgba(255, 250, 240, 0.25)"
  bokeh-cool: "rgba(250, 220, 140, 0.16)"
  status-success: "#15803D"
  status-success-bg: "#DCFCE7"
  page-bg: "#FFFFFF"
typography:
  display:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 4.2vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  script:
    fontFamily: "Gochi Hand, cursive"
    fontSize: "3.2rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "normal"
  kanji:
    fontFamily: "Zen Maru Gothic, Noto Sans JP, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.05em"
  headline:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 2.7vw, 2.8rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  stat-xl:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "normal"
  stat-pill:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "normal"
  stat-lg:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "normal"
  title-player:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "normal"
  icon-play:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "normal"
  dialog-title:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "normal"
  title-xl:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "normal"
  title-lg:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "normal"
  title-md:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "normal"
  title-sm:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "normal"
  title-xs:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "normal"
  lead:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "normal"
  body:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  body-sm:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "normal"
  caption:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
  label-xs:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
  mono:
    fontFamily: "Space Mono, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "normal"
rounded:
  xs: "6px"
  sm: "8px"
  md: "14px"
  base: "16px"
  frame: "18px"
  lg: "20px"
  pod-inner: "22px"
  card: "24px"
  compact-card: "26px"
  xl: "28px"
  dialog: "32px"
  pod-outer: "34px"
  bento: "36px"
  xxl: "40px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "36px"
  xxl: "48px"
components:
  button-pill:
    backgroundColor: "{colors.glass-solid}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  button-yellow-arrow:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.pill}"
    padding: "10px"
  card-glass:
    backgroundColor: "{colors.glass-card}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: Animanga Heaven (アニマンガヘブン)

## Overview

**Creative North Star: "1:1 Pixel Match to Animanga Heaven"**

A serene, aesthetic, and welcoming design identity directly inspired by the user's reference photo. Floating on a warm, sun-drenched bokeh anime wallpaper with golden wing line art, the application renders a prominent frosted glass canvas with 40px rounded corners, translucent card surfaces, honey-yellow circle arrow badges (`↗`), and clean friendly typography.

**Key Visual Identifiers:**
- **Japanese Wordmark:** `アニマンガヘブン` in warm golden yellow (`#F5A623`).
- **Vertical Navigation:** `Home`, `Genres`, `Latest`, `Popular`, `My Library`.
- **Center Hero Mascot:** Cute anime honeybee character in bee bonnet hoodie.
- **Center Hero Title:** "Immerse in Anime & Manga" with angled yellow stripes (`///`) and golden circular dots.
- **Bottom Bento Highlights:**
  - Card 1: `Explore, Read, and ENJOY` with `Let's Explore ↗` white pill.
  - Card 2: `Complete` (120 Episodes) + white card (350 Chapters Read).
  - Card 3: `Stream Anime and ENJOY` with `Watch ↗` white pill.
