"use client";

import { useSyncExternalStore } from "react";

const KEY = "ide-open-tabs";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function snapshot(): string {
  try {
    return sessionStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function writeOpenTabs(tabs: string[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(tabs));
  } catch {
    // Storage can be unavailable (private mode); tabs then just don't persist.
  }
  listeners.forEach((l) => l());
}

/** Open editor tabs (hrefs), remembered for the browser session. */
export function useOpenTabs(): string[] {
  return parse(useSyncExternalStore(subscribe, snapshot, () => "[]"));
}
