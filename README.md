# MarTracker — Event-Tagged Activity & Credit Ledger

[![Live Demo](https://img.shields.io/badge/demo-online-brightgreen.svg)](https://mar-tracker.netlify.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **🚀 Live Application:** [https://mar-tracker.netlify.app](https://mar-tracker.netlify.app)

A responsive, offline-first web application designed for students and professionals to track cumulative Mandatory Additional Requirements (MAR) points, certification credits, and categorical expenses.

Built with **React 18**, **TypeScript (Strict)**, and **Vanilla CSS** with zero external runtime UI dependencies.

---

## ⚡ Key Architectural Features

- **Offline-First Resilience:** 100% serverless local persistence via a defensive `localStorage` abstraction layer with automatic schema migration and fallback handling.
- **Dynamic Multi-Notebook Engine:** Create, manage, and isolate multiple ledgers (e.g., *College MAR Points*, *Personal Groceries*, *Daily Fitness*) with custom domain measurement units (`pts`, `₹`, `kg`, `reps`).
- **Tactile 3D Keypad:** Configurable quick-add point matrix with physical press animations, custom action builders, and smart naming fallbacks.
- **Audit Timeline & Academic Clustering:** Chronological grouping by academic year with dynamic subtotal calculations and inline CRUD capability.
- **Dual-Palette Theming:** Pure AMOLED "Lights Out" pitch-black theme optimized for OLED mobile displays alongside a high-contrast daylight mode.
- **Zero-Dependency Vector Print Engine:** Native `@media print` audit sheet formatting that strips interactive controls and appends formal verification and faculty sign-off blocks.

---

## 📐 Data Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                      USER INTERACTION                       │
│          (Quick-Add Keypad / Inline Edit / Drawer)          │
└──────────────────────────────┬──────────────────────────────┘
                               │ (Actions: add, update, switch)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│             useLedger State Engine (in RAM)                 │
│  • activeNotebookId (Scope Filter)                          │
│  • Derived Selectors (useMemo):                             │
│      ├─ totalPoints (Cumulative Sum)                        │
│      └─ groupedEntries (Clustered by Academic Year)         │
└──────────────┬──────────────────────────────▲───────────────┘
               │ (Persistent Sync)            │ (Lazy Init)
               ▼                              │
┌─────────────────────────────────────────────┴───────────────┐
│              Browser Storage Layer (on Disk)                │
│  • localStorage LevelDB with Key Versioning (_v1)           │
│  • Defensive Schema Migration & Corrupted JSON Fallbacks    │
└─────────────────────────────────────────────────────────────┘
                               │ (Reactive UI Renders)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                  PRESENTATION LAYER                         │
│  Header (Panoramic Bar) │ Keypad (3D Grid) │ Audit Timeline │
└─────────────────────────────────────────────────────────────┘
