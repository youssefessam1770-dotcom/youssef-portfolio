"use client";

import { useSyncExternalStore } from "react";

function emptySubscribe() {
  return () => {};
}

export function CopyrightYear() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return <span>{year}</span>;
}
