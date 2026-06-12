"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card } from "@/lib/types";

type KanbanCardProps = {
  card: Card;
  onDelete: (cardId: string) => void;
};

export function KanbanCard({ card, onDelete }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-testid={`card-${card.id}`}
      className={`group relative rounded-lg border border-gray-200/80 bg-white p-3 shadow-sm transition-shadow ${
        isDragging ? "z-10 opacity-90 shadow-lg ring-2 ring-blue-primary/30" : "hover:shadow-md"
      }`}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          data-testid={`card-drag-handle-${card.id}`}
          className="mt-0.5 shrink-0 cursor-grab touch-none text-gray-text/50 hover:text-blue-primary active:cursor-grabbing"
          aria-label={`Drag ${card.title}`}
          {...attributes}
          {...listeners}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <circle cx="4" cy="3" r="1.5" />
            <circle cx="10" cy="3" r="1.5" />
            <circle cx="4" cy="7" r="1.5" />
            <circle cx="10" cy="7" r="1.5" />
            <circle cx="4" cy="11" r="1.5" />
            <circle cx="10" cy="11" r="1.5" />
          </svg>
        </button>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-dark-navy">{card.title}</h3>
          {card.details ? (
            <p className="mt-1 text-xs leading-relaxed text-gray-text">{card.details}</p>
          ) : null}
        </div>
        <button
          type="button"
          data-testid={`card-delete-${card.id}`}
          onClick={() => onDelete(card.id)}
          className="shrink-0 rounded p-1 text-gray-text opacity-0 transition-all hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-200"
          aria-label={`Delete ${card.title}`}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 4h8M5.5 4V3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1M6 6.5v3M8 6.5v3M4.5 4l.5 7a1 1 0 0 0 1 .9h2a1 1 0 0 0 1-.9l.5-7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
