# 🗺️ Map Pinboard

An interactive map-based pinboard application built with React, TypeScript, Leaflet, and Tailwind CSS. Drop pins anywhere, drag them around, and get addresses automatically via reverse geocoding.

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.16-06B6D4?logo=tailwindcss)

## ✨ Features

- 🗺️ **Interactive Map** - Click anywhere to drop a pin
- 🖱️ **Draggable Pins** - Drag pins to reposition them
- 🌍 **Reverse Geocoding** - Auto-fetch addresses via OpenStreetMap Nominatim
- 💾 **Auto-save** - Pins persist in localStorage
- 🗑️ **Easy Delete** - Remove individual pins or clear all
- 📱 **Responsive** - Works on all devices
- ⚡ **TypeScript** - Fully typed for better DX

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173` to see the app.

## 🎯 Usage

### Add a Pin

Click anywhere on the map

### Move a Pin

Drag any pin marker to a new location (address updates automatically)

### Delete a Pin

- Click the trash icon on a pin card
- Or click "Clear All" in the header to delete all pins

### Data Persistence

All pins are automatically saved to your browser's localStorage.

## 🏗️ Tech Stack

**Frontend**

- React 19 + TypeScript
- Vite (build tool)
- Tailwind CSS 4

**Map & Data**

- Leaflet + React-Leaflet
- OpenStreetMap tiles
- Nominatim API (reverse geocoding)

**State Management**

- Zustand with localStorage persistence

## 📁 Project Structure

```
src/
├── components/
│   ├── Map.tsx          # Interactive map with draggable markers
│   └── PinList.tsx      # Sidebar list of pins
├── store/
│   └── usePinStore.ts   # Zustand store + localStorage
├── types/
│   └── index.ts         # TypeScript definitions
├── App.tsx              # Main component
└── main.tsx             # Entry point
```

## 🎨 Key Components

### Map Component

- Interactive Leaflet map
- Click to add pins
- Drag to move pins
- Popup with pin details

### PinList Component

- Clean list view of all pins
- Shows coordinates and addresses
- Delete functionality
- Hover hints for draggable pins

### Zustand Store

- Type-safe state management
- CRUD operations for pins
- Auto-save to localStorage
- Reverse geocoding integration

## 🔧 Configuration

**TypeScript**: Strict mode enabled with full type safety

**Vite**: Configured for React + Tailwind CSS 4

**No environment variables needed** - uses free public APIs

## 🚨 API Usage

This app uses the free [Nominatim API](https://nominatim.org/) from OpenStreetMap:

- Rate limit: 1 request/second
- Please use responsibly

## 🌟 TypeScript Benefits

- ✅ Compile-time error detection
- ✅ Better IDE autocomplete
- ✅ Self-documenting code
- ✅ Safe refactoring

## 📄 License

MIT License - feel free to use this project however you like!

## 🙏 Credits

- [Leaflet](https://leafletjs.com/) - Map library
- [OpenStreetMap](https://www.openstreetmap.org/) - Map data
- [Nominatim](https://nominatim.org/) - Geocoding
- [Lucide](https://lucide.dev/) - Icons
- [Tailwind CSS](https://tailwindcss.com/) - Styling

---

Made with ❤️ using React, TypeScript, Leaflet, and Tailwind CSS
