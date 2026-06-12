"use client";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { useState } from "react";
import { useBoard } from "@/lib/board-context";
import type { Card } from "@/lib/types";
import { Column } from "./Column";
import { KanbanCard } from "./KanbanCard";

function findColumnIdByCardId(
  columns: { id: string; cardIds: string[] }[],
  cardId: string,
) {
  return columns.find((column) => column.cardIds.includes(cardId))?.id;
}

export function Board() {
  const { state, moveCard, deleteCard } = useBoard();
  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    const card = state.cards[String(event.active.id)];
    if (card) setActiveCard(card);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveCard(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const sourceColumnId = findColumnIdByCardId(state.columns, activeId);
    if (!sourceColumnId) return;

    let destinationColumnId = findColumnIdByCardId(state.columns, overId);
    let destinationIndex: number;

    if (destinationColumnId) {
      destinationIndex = state.columns
        .find((column) => column.id === destinationColumnId)!
        .cardIds.indexOf(overId);
    } else {
      destinationColumnId = overId;
      const destinationColumn = state.columns.find(
        (column) => column.id === overId,
      );
      if (!destinationColumn) return;
      destinationIndex = destinationColumn.cardIds.length;
    }

    if (
      sourceColumnId === destinationColumnId &&
      state.columns
        .find((column) => column.id === sourceColumnId)!
        .cardIds.indexOf(activeId) === destinationIndex
    ) {
      return;
    }

    moveCard(activeId, sourceColumnId, destinationColumnId, destinationIndex);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-gray-200 bg-white px-6 py-5 shadow-sm">
        <h1 className="text-2xl font-bold text-dark-navy">Project Board</h1>
        <div className="mt-2 h-1 w-16 rounded-full bg-accent-yellow" />
        <p className="mt-2 text-sm text-gray-text">
          Drag cards between columns to track progress
        </p>
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div
          data-testid="board"
          className="flex gap-4 overflow-x-auto p-6"
        >
          {state.columns.map((column) => (
            <Column key={column.id} column={column} />
          ))}
        </div>

        <DragOverlay>
          {activeCard ? (
            <div className="w-72 rotate-1 opacity-95">
              <KanbanCard card={activeCard} onDelete={deleteCard} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
