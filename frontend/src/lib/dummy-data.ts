import type { BoardState } from "./types";

export const initialBoardState: BoardState = {
  columns: [
    { id: "col-backlog", title: "Backlog", cardIds: ["card-1", "card-2"] },
    { id: "col-todo", title: "To Do", cardIds: ["card-3", "card-4"] },
    {
      id: "col-in-progress",
      title: "In Progress",
      cardIds: ["card-5", "card-6"],
    },
    { id: "col-review", title: "Review", cardIds: ["card-7", "card-8"] },
    { id: "col-done", title: "Done", cardIds: ["card-9", "card-10"] },
  ],
  cards: {
    "card-1": {
      id: "card-1",
      title: "Research competitors",
      details: "Review top 5 kanban tools and note standout UX patterns.",
    },
    "card-2": {
      id: "card-2",
      title: "Define MVP scope",
      details: "Lock features to board, columns, cards, and drag-and-drop only.",
    },
    "card-3": {
      id: "card-3",
      title: "Set up project",
      details: "Scaffold Next.js app with Tailwind and testing tooling.",
    },
    "card-4": {
      id: "card-4",
      title: "Design color palette",
      details: "Apply navy, blue, purple, yellow, and gray across the UI.",
    },
    "card-5": {
      id: "card-5",
      title: "Build board layout",
      details: "Five fixed columns with responsive horizontal scrolling.",
    },
    "card-6": {
      id: "card-6",
      title: "Implement drag and drop",
      details: "Move cards within and across columns with smooth feedback.",
    },
    "card-7": {
      id: "card-7",
      title: "Write unit tests",
      details: "Cover reducer logic and core component interactions.",
    },
    "card-8": {
      id: "card-8",
      title: "Add E2E tests",
      details: "Playwright specs for load, CRUD, rename, and drag-drop.",
    },
    "card-9": {
      id: "card-9",
      title: "Polish UI",
      details: "Refine spacing, shadows, and hover states for a pro finish.",
    },
    "card-10": {
      id: "card-10",
      title: "Ship MVP",
      details: "Verify build, tests, and dev server are all green.",
    },
  },
};
