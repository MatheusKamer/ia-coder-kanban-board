"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useState } from "react";
import type { Column as ColumnType } from "@/lib/types";
import { useBoard } from "@/lib/board-context";
import { AddCardForm } from "./AddCardForm";
import { ColumnTitle } from "./ColumnTitle";
import { KanbanCard } from "./KanbanCard";

type ColumnProps = {
  column: ColumnType;
};

export function Column({ column }: ColumnProps) {
  const { state, renameColumn, addCard, deleteCard } = useBoard();
  const [isAdding, setIsAdding] = useState(false);
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  const cards = column.cardIds
    .map((id) => state.cards[id])
    .filter(Boolean);

  return (
    <section
      data-testid={`column-${column.id}`}
      className="flex w-72 shrink-0 flex-col rounded-xl bg-white/70 shadow-sm ring-1 ring-gray-200/60"
    >
      <header className="border-b-2 border-accent-yellow px-4 py-3">
        <ColumnTitle
          title={column.title}
          onRename={(title) => renameColumn(column.id, title)}
        />
        <p className="mt-1 text-xs text-gray-text">{cards.length} cards</p>
      </header>

      <div
        ref={setNodeRef}
        className={`flex min-h-[120px] flex-1 flex-col gap-2 p-3 transition-colors ${
          isOver ? "bg-blue-primary/5" : ""
        }`}
      >
        <SortableContext
          items={column.cardIds}
          strategy={verticalListSortingStrategy}
        >
          {cards.map((card) => (
            <KanbanCard key={card.id} card={card} onDelete={deleteCard} />
          ))}
        </SortableContext>

        {isAdding ? (
          <AddCardForm
            onSubmit={(title, details) => {
              addCard(column.id, title, details);
              setIsAdding(false);
            }}
            onCancel={() => setIsAdding(false)}
          />
        ) : (
          <button
            type="button"
            data-testid={`add-card-button-${column.id}`}
            onClick={() => setIsAdding(true)}
            className="rounded-lg border border-dashed border-purple-secondary/40 px-3 py-2 text-sm font-medium text-purple-secondary transition-colors hover:border-purple-secondary hover:bg-purple-secondary/5 focus:outline-none focus:ring-2 focus:ring-purple-secondary/30"
          >
            + Add card
          </button>
        )}
      </div>
    </section>
  );
}
