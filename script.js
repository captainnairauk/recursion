function fibs(num) {
  if (num == 0) {
    return [];
  }

  if (num == 1) {
    return [0];
  }

  const result = [0, 1];

  for (let i = 2; i < num; i++) {
    const nextFib = result[i - 1] + result[i - 2];
    result.push(nextFib);
  }

  return result;
}

function fibsRec(number) {
  if (number <= 0) return [];
  if (number === 1) return [0];
  if (number === 2) return [0, 1];

  const prevFibs = fibsRec(number - 1);
  const nextFib = prevFibs[prevFibs.length - 1] + prevFibs[prevFibs.length - 2];
  prevFibs.push(nextFib);
  return prevFibs;
}
