export function calcAverage(grades) {
  if (grades.length === 0) return null
  const sum = grades.reduce((acc, g) => acc + g, 0)
  return Math.round(sum / grades.length * 100) / 100
}

export function validateGrade(n) {
  return Number.isInteger(n) && n >= 1 && n <= 6
}
