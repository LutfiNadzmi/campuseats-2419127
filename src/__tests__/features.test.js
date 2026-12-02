import { describe, it, expect } from "vitest";
import { cleanNote, setLineNote, MAX_NOTE_LENGTH } from "../features.js";

const cart = [
  { item: { id: "a", name: "Teh Tarik" }, qty: 1, note: "" },
  { item: { id: "b", name: "Cendol" }, qty: 2, note: "" },
];

describe("order notes", () => {
  it("saves a normal note on the right cart line only", () => {
    const next = setLineNote(cart, "b", "less sugar");
    expect(next[1].note).toBe("less sugar");
    expect(next[0].note).toBe("");
  });

  it("does not change the original cart", () => {
    setLineNote(cart, "a", "hot");
    expect(cart[0].note).toBe("");
  });

  it("trims spaces around a note", () => {
    expect(cleanNote("  no cucumber  ")).toBe("no cucumber");
  });

  it("turns a spaces-only note into an empty note", () => {
    expect(cleanNote("     ")).toBe("");
  });

  it("treats a missing note as empty", () => {
    expect(cleanNote(undefined)).toBe("");
  });

  it("cuts a very long note to the maximum length", () => {
    const long = "x".repeat(MAX_NOTE_LENGTH + 100);
    expect(cleanNote(long)).toHaveLength(MAX_NOTE_LENGTH);
    expect(setLineNote(cart, "a", long)[0].note).toHaveLength(MAX_NOTE_LENGTH);
  });
});
