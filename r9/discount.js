export function discount(total, code) {
  if (code.toUpperCase() === "SAVE10") {
    return total * 0.9;
  }
  return total;
}
