import { describe, expect, it } from "vitest";
import { boardReducer } from "./board-reducer";
import { initialBoardState } from "./dummy-data";
import type { BoardState } from "./types";

const testState: BoardState = {
  columns: [
    { id: "col-a", title: "A", cardIds: ["c1", "c2"] },
    { id: "col-b", title: "B", cardIds: ["c3"] },
    { id: "col-c", title: "C", cardIds: [] },
    { id: "col-d", title: "D", cardIds: [] },
    { id: "col-e", title: "E", cardIds: [] },
  ],
  cards: {
    c1: { id: "c1", title: "One", details: "First" },
    c2: { id: "c2", title: "Two", details: "Second" },
    c3: { id: "c3", title: "Three", details: "Third" },
  },
};

describe("boardReducer", () => {
  it("renames a column", () => {
    const next = boardReducer(testState, {
      type: "RENAME_COLUMN",
      columnId: "col-a",
      title: "  Alpha  ",
    });

    expect(next.columns[0].title).toBe("Alpha");
  });

  it("rejects empty rename titles", () => {
    const next = boardReducer(testState, {
      type: "RENAME_COLUMN",
      columnId: "col-a",
      title: "   ",
    });

    expect(next).toBe(testState);
  });

  it("adds a card to a column", () => {
    const next = boardReducer(testState, {
      type: "ADD_CARD",
      columnId: "col-b",
      card: { id: "c4", title: "Four", details: "New" },
    });

    expect(next.cards.c4).toEqual({ id: "c4", title: "Four", details: "New" });
    expect(next.columns[1].cardIds).toContain("c4");
  });

  it("deletes a card and removes it from its column", () => {
    const next = boardReducer(testState, {
      type: "DELETE_CARD",
      cardId: "c2",
    });

    expect(next.cards.c2).toBeUndefined();
    expect(next.columns[0].cardIds).toEqual(["c1"]);
  });

  it("deletes the last card in a column", () => {
    const next = boardReducer(testState, {
      type: "DELETE_CARD",
      cardId: "c3",
    });

    expect(next.columns[1].cardIds).toEqual([]);
  });

  it("moves a card across columns", () => {
    const next = boardReducer(testState, {
      type: "MOVE_CARD",
      cardId: "c1",
      sourceColumnId: "col-a",
      destinationColumnId: "col-b",
      destinationIndex: 1,
    });

    expect(next.columns[0].cardIds).toEqual(["c2"]);
    expect(next.columns[1].cardIds).toEqual(["c3", "c1"]);
  });

  it("reorders a card within the same column", () => {
    const next = boardReducer(testState, {
      type: "MOVE_CARD",
      cardId: "c1",
      sourceColumnId: "col-a",
      destinationColumnId: "col-a",
      destinationIndex: 1,
    });

    expect(next.columns[0].cardIds).toEqual(["c2", "c1"]);
  });

  it("does not change state when moving to the same position", () => {
    const next = boardReducer(testState, {
      type: "MOVE_CARD",
      cardId: "c1",
      sourceColumnId: "col-a",
      destinationColumnId: "col-a",
      destinationIndex: 0,
    });

    expect(next.columns[0].cardIds).toEqual(["c1", "c2"]);
  });

  it("loads dummy data with five columns and ten cards", () => {
    expect(initialBoardState.columns).toHaveLength(5);
    expect(Object.keys(initialBoardState.cards)).toHaveLength(10);
  });
});
