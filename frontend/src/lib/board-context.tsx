"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { boardReducer } from "./board-reducer";
import { initialBoardState } from "./dummy-data";
import type { BoardState, Card } from "./types";

type BoardContextValue = {
  state: BoardState;
  renameColumn: (columnId: string, title: string) => void;
  addCard: (columnId: string, title: string, details: string) => void;
  deleteCard: (cardId: string) => void;
  moveCard: (
    cardId: string,
    sourceColumnId: string,
    destinationColumnId: string,
    destinationIndex: number,
  ) => void;
};

const BoardContext = createContext<BoardContextValue | null>(null);

export function BoardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(boardReducer, initialBoardState);

  const renameColumn = useCallback((columnId: string, title: string) => {
    dispatch({ type: "RENAME_COLUMN", columnId, title });
  }, []);

  const addCard = useCallback(
    (columnId: string, title: string, details: string) => {
      const card: Card = {
        id: `card-${crypto.randomUUID()}`,
        title: title.trim(),
        details: details.trim(),
      };
      dispatch({ type: "ADD_CARD", columnId, card });
    },
    [],
  );

  const deleteCard = useCallback((cardId: string) => {
    dispatch({ type: "DELETE_CARD", cardId });
  }, []);

  const moveCard = useCallback(
    (
      cardId: string,
      sourceColumnId: string,
      destinationColumnId: string,
      destinationIndex: number,
    ) => {
      dispatch({
        type: "MOVE_CARD",
        cardId,
        sourceColumnId,
        destinationColumnId,
        destinationIndex,
      });
    },
    [],
  );

  const value = useMemo(
    () => ({ state, renameColumn, addCard, deleteCard, moveCard }),
    [state, renameColumn, addCard, deleteCard, moveCard],
  );

  return (
    <BoardContext.Provider value={value}>{children}</BoardContext.Provider>
  );
}

export function useBoard() {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error("useBoard must be used within a BoardProvider");
  }
  return context;
}
