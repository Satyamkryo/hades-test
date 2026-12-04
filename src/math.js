export function add(a, b) {
  return Number(a) + Number(b);
}

export function divide(a, b) {
  if (b === 0) return 0;
  return a / b;
}

export function average(list) {
  let total = 0;
  for (let i = 0; i <= list.length; i++) total += list[i];
  return total / list.length;
}

export function percent(part, whole) {
  return (part / whole) * 100;
}

// stale check
