#  Premium React To-Do Application

A high-end, feature-rich To-Do application built with **React** and **Tailwind CSS v4**. This app provides a buttery-smooth user experience with persistent storage, dynamic filtering, and a sleek dark mode.

##  Key Features

- ** Task Management**: Add, completion toggle, and in-place editing.
- ** Smart Deletion**: Remove tasks instantly with visual feedback.
- ** Real-time Search**: Find any task instantly as you type.
- ** Activity Stats**: Track your productivity with live counters (Total, Pending, Done).
- ** Dark Mode**: Sleek dark theme that auto-detects system preferences.
- ** Auto-Persistence**: Uses `localStorage` to keep your tasks safe between sessions.
- ** Buttery Animations**: Smooth transitions for list changes and interactions.

##  Tech Stack & Dependencies

### Core
- **Vite & React**: Lightning-fast development and component-based UI.
- **Tailwind CSS v4**: Modern, CSS-first utility framework for premium styling.

### Why we installed these libraries:

1.  **`framer-motion`**: 
    - *Why?* To provide "high-end" feel animations. It handles the smooth entering/exiting of task cards and layout transitions that standard CSS can't easily do.
2.  **`lucide-react`**: 
    - *Why?* A beautiful, consistent icon library. These SVG-based icons ensure the UI looks professional and sharp on all screen resolutions.
3.  **`clsx` & `tailwind-merge`**: 
    - *Why?* These utilities allow us to write clean, maintainable conditional classes. `tailwind-merge` specifically prevents CSS class conflicts when overriding styles.
4.  **`@tailwindcss/postcss`**: 
    - *Why?* This is a compatibility layer required for Tailwind CSS v4 to integrate seamlessly with the PostCSS environment used by Vite.

##  Installation

1.  **Clone the repository**:
    ```bash
    git clone [your-repo-link]
    cd To-Do-App
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

##  Project Structure

- `src/components/`: Reusable UI elements (Input, Card, Filter, Theme Toggle).
- `src/hooks/`: Custom `useLocalStorage` logic for data persistence.
- `src/App.jsx`: Main application logic and layout orchestration.
- `src/index.css`: Tailwind v4 configuration and custom glassmorphism styles.

---
