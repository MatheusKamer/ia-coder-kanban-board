import type { BoardAction, BoardState } from "./types";

export function boardReducer(
  state: BoardState,
  action: BoardAction,
): BoardState {
  switch (action.type) {
    case "RENAME_COLUMN": {
      const title = action.title.trim();
      if (!title) return state;

      return {
        ...state,
        columns: state.columns.map((column) =>
          column.id === action.columnId ? { ...column, title } : column,
        ),
      };
    }

    case "ADD_CARD": {
      const column = state.columns.find((col) => col.id === action.columnId);
      if (!column) return state;

      return {
        ...state,
        cards: { ...state.cards, [action.card.id]: action.card },
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cardIds: [...col.cardIds, action.card.id] }
            : col,
        ),
      };
    }

    case "DELETE_CARD": {
      const remainingCards = { ...state.cards };
      delete remainingCards[action.cardId];

      return {
        cards: remainingCards,
        columns: state.columns.map((column) => ({
          ...column,
          cardIds: column.cardIds.filter((id) => id !== action.cardId),
        })),
      };
    }

    case "MOVE_CARD": {
      const {
        cardId,
        sourceColumnId,
        destinationColumnId,
        destinationIndex,
      } = action;

      const columns = state.columns.map((column) => ({
        ...column,
        cardIds: [...column.cardIds],
      }));

      const sourceColumn = columns.find((col) => col.id === sourceColumnId);
      const destinationColumn = columns.find(
        (col) => col.id === destinationColumnId,
      );

      if (!sourceColumn || !destinationColumn) return state;

      const sourceIndex = sourceColumn.cardIds.indexOf(cardId);
      if (sourceIndex === -1) return state;

      sourceColumn.cardIds.splice(sourceIndex, 1);

      const insertIndex = Math.max(
        0,
        Math.min(destinationIndex, destinationColumn.cardIds.length),
      );
      destinationColumn.cardIds.splice(insertIndex, 0, cardId);

      return { ...state, columns };
    }

    default:
      return state;
  }
}
