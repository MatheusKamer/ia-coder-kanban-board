import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BoardProvider } from "@/lib/board-context";
import { Board } from "./Board";

describe("Board", () => {
  it("renders five columns and dummy cards", () => {
    render(
      <BoardProvider>
        <Board />
      </BoardProvider>,
    );

    expect(screen.getByTestId("board")).toBeInTheDocument();
    expect(screen.getAllByTestId(/^column-col-/)).toHaveLength(5);
    expect(screen.getByText("Research competitors")).toBeInTheDocument();
    expect(screen.getByText("Ship MVP")).toBeInTheDocument();
  });
});
