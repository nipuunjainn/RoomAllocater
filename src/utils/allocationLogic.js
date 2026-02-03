/**
 * Allocates rooms for a given number of students.
 * 
 * Strategy:
 * 1. To minimize the number of rooms: Sort classrooms by capacity descending.
 * 2. To prefer lower floor classrooms for the same capacity: Sort by floorNo ascending.
 * 3. Pick rooms until the total capacity meets or exceeds the total students.
 * 
 * @param {number} totalStudents - Total students to allocate.
 * @param {Array} classrooms - Array of classroom objects.
 * @returns {Object} - Result containing allocatedRooms list or error message.
 */
export const allocateExam = (totalStudents, classrooms) => {
  if (!totalStudents || totalStudents <= 0) {
    return { error: "Please enter a valid number of students." };
  }

  if (!classrooms || classrooms.length === 0) {
    return { error: "No classrooms available in the system." };
  }

  let available = [...classrooms];
  let allocatedRooms = [];
  let remainingStudents = totalStudents;
  let totalCapacityFound = 0;

  while (remainingStudents > 0 && available.length > 0) {
    // OPTIMIZATION: Check if any single remaining room can cover the rest.
    // If so, pick the one on the lowest floor.
    const potentialFinishers = available.filter(r => r.capacity >= remainingStudents);

    if (potentialFinishers.length > 0) {
      // Pick the finisher with the lowest floor
      const bestFinisher = potentialFinishers.sort((a, b) => a.floorNo - b.floorNo || a.capacity - b.capacity)[0];
      allocatedRooms.push({
        ...bestFinisher,
        allocatedStudents: remainingStudents
      });
      totalCapacityFound += bestFinisher.capacity;
      remainingStudents = 0;
    } else {
      // No single room can finish it. Pick the largest room available to minimize count.
      // If same capacity, pick the lowest floor.
      available.sort((a, b) => b.capacity - a.capacity || a.floorNo - b.floorNo);
      const biggest = available.shift();
      allocatedRooms.push({
        ...biggest,
        allocatedStudents: biggest.capacity
      });
      totalCapacityFound += biggest.capacity;
      remainingStudents -= biggest.capacity;
    }
  }

  if (remainingStudents > 0) {
    return { error: "Not enough seats available" };
  }

  return {
    allocatedRooms,
    totalCapacity: totalCapacityFound,
    studentCount: totalStudents
  };
};
