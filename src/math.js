export function add(a, b) {
  return a + b;
}

export function divide(a, b) {
  return a / b;
}

export function average(list) {
  let total = 0;
  for (const n of list) total += n;
  return total / list.length;
}
