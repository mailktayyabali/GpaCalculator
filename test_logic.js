import { calculateGpa } from './src/utils/gpaLogic.js';

const testCases = [
  // Test 1: Boundary check 50 -> 1.0
  {
    mode: 'marks',
    courses: [{ marks: '50', credits: '1' }],
    expected: '1.00'
  },
  // Test 2: Boundary check 80 -> 4.0
  {
    mode: 'marks',
    courses: [{ marks: '80', credits: '1' }],
    expected: '4.00'
  },
  // Test 3: Formula check 60 -> 2.0
  {
    mode: 'marks',
    courses: [{ marks: '60', credits: '1' }],
    expected: '2.00'
  },
  // Test 4: Formula check 79 -> 3.9
  {
    mode: 'marks',
    courses: [{ marks: '79', credits: '1' }],
    expected: '3.90'
  }
];

testCases.forEach((test, index) => {
  const result = calculateGpa(test.courses, test.mode);
  if (result === test.expected) {
    console.log(`Test ${index + 1} Passed`);
  } else {
    console.error(`Test ${index + 1} Failed: Expected ${test.expected}, got ${result}`);
  }
});
