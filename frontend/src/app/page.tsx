"use client";

import { Board } from "@/components/Board";
import { BoardProvider } from "@/lib/board-context";

export default function Home() {
  return (
    <BoardProvider>
      <Board />
    </BoardProvider>
  );
}
