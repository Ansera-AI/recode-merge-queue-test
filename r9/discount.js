export function discount(total, code) {
  if (code === "SAVE10") {
    return total * 0.9;
  }
  return total;
}
