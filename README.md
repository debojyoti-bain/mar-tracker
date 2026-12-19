# MarTracker — Event-Tagged Activity & Credit Ledger

A responsive, offline-first web application designed for students and professionals to track cumulative Mandatory Additional Requirements (MAR) points, certification credits, and personalized categorical expenses.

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

## 🛠️ Tech Stack & Systems Design

| Layer | Technology | Architectural Rationale |
| :--- | :--- | :--- |
| **Framework** | React 18 + Vite | High-performance SPA with fast HMR |
| **Type Safety** | TypeScript 5 (Strict) | Compile-time domain enforcement with zero `any` types |
| **State Machine** | Custom Hook (`useLedger`) | Complete decoupling of UI presentation from storage and business selectors |
| **Styling** | Vanilla CSS Grid & Flexbox | Zero CSS-in-JS runtime overhead; custom viewport-safe responsive layouts |
| **Storage** | Browser `localStorage` | Client-side LevelDB storage with sub-millisecond memory caching |

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Installation
```bash
# 1. Clone the repository
git clone https://github.com/debojyoti-bain/mar-tracker.git

# 2. Enter directory
cd mar-tracker

# 3. Install dependencies
npm install

# 4. Boot development server
npm run dev
```

---

## 📐 Data Architechture
[ USER INTERACTION ]
         │
         ▼
[ useLedger State Hook ] ◄───► [ localStorage Layer ]
         │                              │
         ├─ activeNotebookId            └─ Schema Versioning (_v1)
         ├─ currentEntries (Filtered)
         └─ Derived Selectors:
              ├─ totalPoints (useMemo)
              └─ groupedEntries (By Academic Year)
         │
   ┌─────┴──────────────────┐
   ▼                        ▼
[ Header & Panoramic Bar ]  [ Timeline & Audit Log ]

---

## 📄 License
Save the file: **`Ctrl + S`**.

---

#### Step 3: Push it to GitHub
Run these commands in your VS Code terminal:

```bash
git add README.md
git commit -m "docs: add comprehensive architecture readme"
git push
```
