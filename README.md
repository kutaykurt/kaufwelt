# 🛒 KaufWelt – Premium E-Commerce Platform

![KaufWelt Preview](https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200)

**KaufWelt** ist eine hochmoderne, leistungsstarke E-Commerce-Single-Page-Application (SPA), die mit **React 19**, **Redux Toolkit** und **RTK Query** entwickelt wurde. Das Projekt besticht durch ein ästhetisch anspruchsvolles Design, eine nahtlose Benutzererfahrung und eine robuste technische Architektur.

---

## ✨ Highlights

- **🌓 Dynamic Theming:** Vollständig integrierter Light & Dark Mode mit automatischer Persistenz im LocalStorage.
- **⚡ High-Performance:** Optimiertes Daten-Fetching und Caching durch RTK Query.
- **📱 Responsive Excellence:** Ein "Mobile-First"-Ansatz garantiert ein perfektes Erlebnis auf allen Endgeräten.
- **🛍️ Feature-Rich:** 
  - Dynamischer Warenkorb mit Echtzeit-Berechnungen.
  - Leistungsstarke Produktfilterung und -sortierung.
  - Suche mit Autocomplete-Vorschlägen.
  - Mehrstufiger Demo-Checkout-Prozess.
  - Authentifizierungs-Flow (Login/Register Demo).
- **🎨 Modern UI:** Animierte Übergänge mit Framer Motion und ein konsistentes Design-System basierend auf HSL-Variablen.

## 🛠️ Tech Stack

| Technologie | Einsatzbereich |
| :--- | :--- |
| **React 19** | Core Frontend Library & UI Logic |
| **Redux Toolkit** | Global State Management (Cart, Auth, Theme) |
| **RTK Query** | Data Fetching, Caching & API Integration |
| **Vite** | Next-Generation Frontend Tooling |
| **Lucide React** | Konsistentes & modernes Icon-Set |
| **Vanilla CSS** | Modernes Styling mit CSS Variables & Grid/Flexbox |
| **Framer Motion** | Reibungslose UI-Animationen |

## 🚀 Installation & Setup

1. **Repository klonen:**
   ```bash
   git clone https://github.com/dein-username/kaufwelt.git
   cd kaufwelt
   ```

2. **Abhängigkeiten installieren:**
   ```bash
   npm install
   ```

3. **Umgebungsvariablen:**
   Erstelle eine `.env` Datei im Root-Verzeichnis:
   ```env
   VITE_RAPIDAPI_KEY=dein_schlüssel
   VITE_RAPIDAPI_HOST=dein_host
   ```

4. **Entwicklungsserver starten:**
   ```bash
   npm run dev
   ```

## 📂 Projektstruktur

```text
src/
├── api/          # Store & API Service Definitionen (RTK Query)
├── components/   # Wiederverwendbare UI & Layout Komponenten
├── features/     # Redux Slices (Cart, Auth, Theme)
├── hooks/        # Custom Hooks (useTheme, etc.)
├── pages/        # Seiten-Komponenten (Home, Shop, Produkt, etc.)
├── store/        # Zentraler Redux Store
└── styles/       # Globales CSS & Design-System Tokens
```

## 🧪 API Quellen

Die Anwendung nutzt standardmäßig die [DummyJSON API](https://dummyjson.com/) für Produktdaten und ist für die Erweiterung via RapidAPI vorbereitet.

---

*Entwickelt mit ❤️ für ein erstklassiges Einkaufserlebnis.*
