# Room Allocator 🎓

An automated classroom allocation system for college exams. Built as a technical assignment to demonstrate greedy optimization and modern React development.

## 🚀 Live Demo
[Insert Link Here e.g. https://nipuunjainn.github.io/RoomAllocater]

## ✨ Features
- **Classroom Management**: Add and view classrooms with Room ID, Capacity, Floor Number, and Washroom Proximity.
- **Smart Allocation**: Automatically calculates the minimum number of rooms needed for a given student count.
- **Flexible Greedy Logic**: Prioritizes minimum room count while favoring lower floors and specific capacity matches.
- **Premium UI**: Sleek, Ocean-themed dashboard with Lucide React icons.
- **Persistence**: Data stays saved in your browser's local storage.

## 🧠 Allocation Logic
The application uses an optimized **Flexible Greedy Algorithm**:
1. **Single Room Check**: First, it checks if any single room can hold the remaining students. If several can, it **prioritizes the one on the lowest floor**.
2. **Efficiency Strategy**: If no single room works, it selects the largest available rooms to **minimize the total room count**, while still favoring lower floors for rooms of equal size.
3. **Distribution**: Clearly displays exactly how many students are allocated to each specific room.

## 🛠️ Tech Stack
- **Frontend**: React 18 (Vite)
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (CSS Variables, Flexbox/Grid, Glassmorphism)
- **Storage**: Browser LocalStorage

## ⚙️ Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/nipuunjainn/RoomAllocater.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## 📝 Submission Assets
- **Git Commit Plan**: See [COMMIT_PLAN.md](./COMMIT_PLAN.md)
- **Demo Script**: See [DEMO_SCRIPT.md](./DEMO_SCRIPT.md)
