# 2-Minute Demo Script

**Total Time: ~120 Seconds**

### 1. Introduction (0:00 - 0:15)
- "Hi, I'm [Your Name], and I'm presenting the College Exam Seat Planner. This app helps administrators allocate classrooms efficiently using a floor-priority greedy algorithm."

### 2. Adding Classrooms (0:15 - 0:45)
- Go to the **Add Classroom** tab.
- "Let's add some rooms. I'll add Room 101 on Floor 0 with 50 seats." (Action: Type and Click Add).
- "Now let's add Room 201 on Floor 1 with 100 seats." (Action: Type and Click Add).
- "And Room 102 on Floor 0 with 30 seats." (Action: Type and Click Add).

### 3. Viewing the List (0:45 - 1:00)
- Switch to **View Classrooms**.
- "You can see all our rooms here. Notice the badges for floors and washroom proximity."

### 4. Running Allocation (1:00 - 1:45)
- Go to **Allocate Seats**.
- **Case 1 (Optimizing for Efficiency & Floor)**:
  - "If we have 100 students: The app will look for the minimum rooms needed. Between Room 201 (Floor 1, 100 seats) and another Room 301 (Floor 2, 100 seats), it will select Room 201 because it's on a lower floor, while still only using a single room."
  - Action: Enter 100, Click Allocate. Point out the success panel.
- **Case 2 (Insufficient Seats)**:
  - "If we enter a count higher than our total capacity, say 500..."
  - Action: Enter 500, Click Allocate. Show the error message.

### 5. Conclusion (1:45 - 2:00)
- "The app is fully responsive, uses local storage for persistence, and ensures minimum room usage on preferred floors. Thank you!"
