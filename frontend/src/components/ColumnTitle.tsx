"use client";

import { useEffect, useRef, useState } from "react";

type ColumnTitleProps = {
  title: string;
  onRename: (title: string) => void;
};

export function ColumnTitle({ title, onRename }: ColumnTitleProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const commit = () => {
    const trimmed = value.trim();
    if (trimmed) {
      onRename(trimmed);
    } else {
      setValue(title);
    }
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        data-testid="column-title-input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit();
          if (event.key === "Escape") {
            setValue(title);
            setIsEditing(false);
          }
        }}
        className="w-full rounded border border-blue-primary/40 bg-white px-2 py-1 text-sm font-semibold text-dark-navy outline-none focus:ring-2 focus:ring-blue-primary/30"
        aria-label="Column title"
      />
    );
  }

  return (
    <button
      type="button"
      data-testid="column-title"
      onClick={() => {
        setValue(title);
        setIsEditing(true);
      }}
      className="w-full truncate text-left text-sm font-semibold text-dark-navy transition-colors hover:text-blue-primary focus:outline-none focus:ring-2 focus:ring-blue-primary/30 rounded px-1 -mx-1"
      title="Click to rename"
    >
      {title}
    </button>
  );
}
