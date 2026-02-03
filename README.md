# 🎓 Room Allocator (College Exam Seat Planner)

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Lucide](https://img.shields.io/badge/Lucide-Icons-FF69B4?style=for-the-badge)](https://lucide.dev/)

**Room Allocator** is a professional web application designed to help educational institutions manage exam seating efficiently. It features a smart, greedy allocation algorithm that minimizes room count while prioritizing lower floors for student convenience.

---

## 🚀 Live Demo
**GitHub Pages / Vercel**: [https://nipuunjainn.github.io/RoomAllocater](https://nipuunjainn.github.io/RoomAllocater)

---

## ✨ Key Features

- **📊 Management Dashboard**: Real-time stats showing total classroom capacity and inventory.
- **🧩 Smart Allocation**: Efficiently assigns students to rooms based on capacity and floor proximity.
- **🛡️ Data Persistence**: Automatic saving to Browser LocalStorage — no data loss on refresh.
- **🎨 Premium UI**: A modern, glassmorphic "Ocean Dark" theme with Lucide React icons.
- **🚿 Detail-Oriented**: Support for "Washroom Proximity" and floor-level tracking.
- **📱 Responsive Design**: Fully optimized for mobile, tablet, and desktop viewports.

---

## 🧠 Smart Allocation Logic

The core of the application is a **Flexible Greedy Strategy** (found in `src/utils/allocationLogic.js`):

1.  **Efficiency Phase**: The system sorts classrooms to find the minimum number of rooms required for a given student count.
2.  **Floor-First Phase**: For any given capacity requirement, the system prioritizes rooms on the **lower floors** (`floorNo` ascending).
3.  **Combination Logic**: If a single room isn't large enough, it strategically combines the largest available rooms to keep the logistical footprint small.
4.  **Verification**: Validates input counts against total system capacity before attempting allocation.

---

## 🛠️ Tech Stack

- **Framework**: `React 18` (via Vite)
- **Icons**: `Lucide React`
- **Logic**: Custom Greedy Optimization (JavaScript)
- **Styling**: Vanilla CSS (CSS Variables, Glassmorphism, Modern Flex/Grid)
- **Deployment**: `gh-pages` / `vercel`

---

## 📂 Project Structure

```text
├── src/
│   ├── components/
│   │   ├── AllocationPanel.jsx    # Calculation & Results display
│   │   ├── ClassroomForm.jsx      # Entry form for new rooms
│   │   └── ClassroomList.jsx      # Data table view
│   ├── utils/
│   │   └── allocationLogic.js     # The Greedy Allocation Algorithm
│   ├── App.jsx                    # Root orchestrator & Sidebar navigation
│   └── index.css                  # Global design system & theme
├── README.md                      # Documentation
└── package.json                   # Dependencies
```

---

## ⚙️ Local Setup

1. **Clone the repo**:
   ```bash
   git clone https://github.com/nipuunjainn/RoomAllocater.git
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Launch Dev Server**:
   ```bash
   npm run dev
   ```

---

## 📝 Submission Assets

- **Git Commit Plan**: See [COMMIT_PLAN.md](./COMMIT_PLAN.md)
- **Demo Script**: See [DEMO_SCRIPT.md](./DEMO_SCRIPT.md)

---

Developed with ❤️ for the College Exam Seat Planner Assignment.
