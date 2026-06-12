"use client";

import { useState } from "react";

type AddCardFormProps = {
  onSubmit: (title: string, details: string) => void;
  onCancel: () => void;
};

export function AddCardForm({ onSubmit, onCancel }: AddCardFormProps) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    onSubmit(trimmedTitle, details);
    setTitle("");
    setDetails("");
  };

  return (
    <form
      data-testid="add-card-form"
      onSubmit={handleSubmit}
      className="rounded-lg border border-blue-primary/20 bg-white p-3 shadow-sm"
    >
      <input
        data-testid="add-card-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Card title"
        required
        className="mb-2 w-full rounded border border-gray-200 px-2 py-1.5 text-sm text-dark-navy outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/20"
        autoFocus
      />
      <textarea
        data-testid="add-card-details"
        value={details}
        onChange={(event) => setDetails(event.target.value)}
        placeholder="Details (optional)"
        rows={3}
        className="mb-3 w-full resize-none rounded border border-gray-200 px-2 py-1.5 text-sm text-gray-text outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/20"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          data-testid="add-card-submit"
          className="rounded bg-purple-secondary px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-purple-secondary/90 focus:outline-none focus:ring-2 focus:ring-purple-secondary/40"
        >
          Add card
        </button>
        <button
          type="button"
          data-testid="add-card-cancel"
          onClick={onCancel}
          className="rounded px-3 py-1.5 text-sm text-gray-text transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
