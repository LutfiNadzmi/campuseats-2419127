export const MAX_NOTE_LENGTH = 200;

// Trim the spaces and cap the length. Used when the order is placed.
export function cleanNote(note) {
  return (note ?? "").trim().slice(0, MAX_NOTE_LENGTH);
}

// Return a NEW cart where one line has the given note. The old cart is not changed.
// While typing we only cap the length (no trim), so spaces between words still work.
export function setLineNote(cart, itemId, note) {
  const capped = (note ?? "").slice(0, MAX_NOTE_LENGTH);
  return cart.map((line) =>
    line.item.id === itemId ? { ...line, note: capped } : line,
  );
}
