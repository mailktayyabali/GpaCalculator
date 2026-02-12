// Grade Scale for "By Grade" mode - using median values of the ranges
export const gradeScale = [
  { label: 'A+', value: 4.0 }, // 90+
  { label: 'A', value: 4.0 },  // 80-89
  { label: 'A-', value: 3.85 }, // 78-79 (3.8-3.9)
  { label: 'B+', value: 3.55 }, // 74-77 (3.4-3.7)
  { label: 'B', value: 3.15 },  // 70-73 (3.0-3.3)
  { label: 'B-', value: 2.85 }, // 68-69 (2.8-2.9)
  { label: 'C+', value: 2.55 }, // 64-67 (2.4-2.7)
  { label: 'C', value: 2.15 },  // 60-63 (2.0-2.3)
  { label: 'C-', value: 1.85 }, // 58-59 (1.8-1.9)
  { label: 'D+', value: 1.55 }, // 54-57 (1.4-1.7)
  { label: 'D', value: 1.15 },  // 50-53 (1.0-1.3)
  { label: 'F', value: 0.0 },   // <50
];

export const calculateGpa = (courses, mode = 'grade') => {
  let totalPoints = 0;
  let totalCredits = 0;

  courses.forEach((course) => {
    let gradeValue = 0;
    const credits = parseFloat(course.credits);

    if (isNaN(credits) || credits <= 0) return;

    if (mode === 'grade') {
      const grade = gradeScale.find((g) => g.label === course.grade);
      if (grade) gradeValue = grade.value;
      else return; // Skip if grade not selected
    } else {
      // Marks mode: Use formula from user's table
      // range 50->1.0 to 80->4.0 linear step 0.1 per mark
      const mark = parseFloat(course.marks);
      if (isNaN(mark)) return;

      if (mark >= 80) {
        gradeValue = 4.0;
      } else if (mark < 50) {
        gradeValue = 0.0;
      } else {
        // Formula: 1.0 + (mark - 50) * 0.1
        // Example: 50 -> 1.0 + 0 = 1.0
        // Example: 60 -> 1.0 + 1.0 = 2.0
        // Example: 79 -> 1.0 + 2.9 = 3.9
        gradeValue = 1.0 + (mark - 50) * 0.1;
      }
    }

    totalPoints += gradeValue * credits;
    totalCredits += credits;
  });

  return totalCredits === 0 ? 0 : (totalPoints / totalCredits).toFixed(2);
};
