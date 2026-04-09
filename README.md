# 📋 Task Manager App

A React Native (Expo) task management application with full CRUD operations, API integration, local persistence, search/filter capabilities, and dark mode support.

## ✨ Features

### Core
- **Create, Edit, Delete Tasks** — Full CRUD with title, description, category, due date, and status
- **Mark Complete/Pending** — Toggle task status with visual feedback
- **API Integration** — Seeds initial data from [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos)
- **Local Storage** — Persists all tasks via AsyncStorage (survives app restart)

### Search & Filters  
- 🔍 Search tasks by title
- 📊 Filter by status (All / Pending / Completed)
- 🏷️ Filter by category (Work, Personal, Health, Shopping, Study, Other)

### Bonus Features
- 🌙 **Dark Mode** — Toggle between light and dark themes (persisted)
- 🎬 **Animations** — Smooth swipe interactions via Reanimated
- 👆 **Swipe to Delete** — Gesture-based task deletion

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or newer)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) or use `npx`
- [Expo Go](https://expo.dev/client) app on your mobile device (iOS/Android)

### Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd TaskManagerApp

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

### Running the App

After `npx expo start`, you can:
- **📱 Mobile:** Scan the QR code with Expo Go (Android) or Camera app (iOS)
- **🤖 Android Emulator:** Press `a` in the terminal
- **🍎 iOS Simulator:** Press `i` in the terminal (macOS only)
- **🌐 Web:** Press `w` in the terminal

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── TaskItem.js       # Task card with swipe-to-delete
│   ├── SearchBar.js      # Search input
│   ├── FilterBar.js      # Status & category filter chips
│   ├── CategoryPicker.js # Category selection grid
│   ├── CustomButton.js   # Reusable button (primary/secondary/danger/ghost)
│   └── EmptyState.js     # Empty list placeholder
├── context/              # React Context state management
│   ├── TaskContext.js     # Task CRUD operations & state
│   └── ThemeContext.js    # Dark/light mode management
├── navigation/           # Navigation setup
│   └── AppNavigator.js   # Stack navigator configuration
├── screens/              # Application screens
│   ├── HomeScreen.js     # Main task list with search/filters/stats
│   ├── TaskDetailScreen.js # Full task details & actions
│   └── AddEditTaskScreen.js # Create/edit task form
├── services/             # External integrations
│   ├── api.js            # JSONPlaceholder API fetch
│   └── storage.js        # AsyncStorage wrapper
└── utils/                # Shared utilities
    ├── theme.js          # Colors, spacing, typography, categories
    └── helpers.js        # Date formatting, ID generation
```

## 📐 Architecture & Design Decisions

| Area | Choice | Rationale |
|------|--------|-----------|
| **Framework** | Expo (Managed) | Simplified setup, easy testing with Expo Go |
| **State** | React Context | Sufficient for this scope, no external deps |
| **Storage** | AsyncStorage | Simple key-value persistence, works offline |
| **Navigation** | React Navigation (Native Stack) | Industry standard, native-feel transitions |
| **Gestures** | react-native-gesture-handler | Required for swipe-to-delete |
| **Animations** | react-native-reanimated | Smooth 60fps gesture animations |

## 🎨 Task Schema

```javascript
{
  id: string,          // Unique identifier
  title: string,       // Task title
  description: string, // Task details
  category: string,    // 'work' | 'personal' | 'health' | 'shopping' | 'study' | 'other'
  dueDate: string,     // ISO date string
  completed: boolean,  // Task status
  source: string,      // 'api' | 'user'
  createdAt: string,   // ISO date string
}
```

## 📝 Assumptions Made

1. **API Data Enrichment** — JSONPlaceholder todos lack `description`, `category`, and `dueDate`, so these are randomly generated when seeding.
2. **First Launch Behavior** — API data is fetched only on the first launch. Subsequent launches load from AsyncStorage.
3. **Category List** — A fixed set of 6 categories is provided (Work, Personal, Health, Shopping, Study, Other).

## 🛠️ Tech Stack

- React Native (Expo SDK)
- React Navigation 6
- AsyncStorage
- react-native-gesture-handler
- react-native-reanimated
- @react-native-community/datetimepicker
