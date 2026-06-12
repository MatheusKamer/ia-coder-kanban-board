import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ColumnTitle } from "./ColumnTitle";

describe("ColumnTitle", () => {
  it("renames on commit", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();

    render(<ColumnTitle title="Backlog" onRename={onRename} />);

    await user.click(screen.getByTestId("column-title"));
    const input = screen.getByTestId("column-title-input");
    await user.clear(input);
    await user.type(input, "Ideas");
    await user.keyboard("{Enter}");

    expect(onRename).toHaveBeenCalledWith("Ideas");
  });

  it("restores title when empty on blur", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();

    render(<ColumnTitle title="Backlog" onRename={onRename} />);

    await user.click(screen.getByTestId("column-title"));
    const input = screen.getByTestId("column-title-input");
    await user.clear(input);
    await user.tab();

    expect(onRename).not.toHaveBeenCalled();
    expect(screen.getByTestId("column-title")).toHaveTextContent("Backlog");
  });
});
