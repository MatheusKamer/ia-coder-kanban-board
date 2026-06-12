import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AddCardForm } from "./AddCardForm";

describe("AddCardForm", () => {
  it("submits title and details", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm onSubmit={onSubmit} onCancel={onCancel} />);

    await user.type(screen.getByTestId("add-card-title"), "New task");
    await user.type(screen.getByTestId("add-card-details"), "Some details");
    await user.click(screen.getByTestId("add-card-submit"));

    expect(onSubmit).toHaveBeenCalledWith("New task", "Some details");
  });

  it("does not submit without a title", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<AddCardForm onSubmit={onSubmit} onCancel={vi.fn()} />);

    await user.click(screen.getByTestId("add-card-submit"));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("calls onCancel", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();

    render(<AddCardForm onSubmit={vi.fn()} onCancel={onCancel} />);
    await user.click(screen.getByTestId("add-card-cancel"));

    expect(onCancel).toHaveBeenCalledOnce();
  });
});
