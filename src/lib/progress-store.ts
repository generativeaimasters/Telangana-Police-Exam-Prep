"use client";

import { useSyncExternalStore } from "react";
import { isSubjectId } from "./subjects";
import type { Attempt } from "./types";

const STORAGE_KEY = "tpep:attempts:v1";
const MAX_ATTEMPTS = 50;
const EMPTY: readonly Attempt[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedAttempts: readonly Attempt[] = EMPTY;

function isAttempt(value: unknown): value is Attempt {
  if (typeof value !== "object" || value === null) return false;
  const a = value as Record<string, unknown>;
  return (
    typeof a.id === "string" &&
    (a.mode === "practice" || a.mode === "mock") &&
    (a.subjectId === null || (typeof a.subjectId === "string" && isSubjectId(a.subjectId))) &&
    typeof a.correct === "number" &&
    typeof a.total === "number" &&
    typeof a.percent === "number" &&
    typeof a.durationSec === "number" &&
    typeof a.finishedAt === "number"
  );
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked (private mode, browser settings).
    return null;
  }
}

function getSnapshot(): readonly Attempt[] {
  const raw = readRaw();
  if (raw === cachedRaw) return cachedAttempts;

  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedAttempts = Array.isArray(parsed) ? parsed.filter(isAttempt) : EMPTY;
  } catch {
    cachedAttempts = EMPTY;
  }
  return cachedAttempts;
}

function getServerSnapshot(): readonly Attempt[] {
  return EMPTY;
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function write(attempts: readonly Attempt[]): boolean {
  try {
    if (attempts.length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
    }
  } catch {
    return false;
  }
  listeners.forEach((listener) => listener());
  return true;
}

/** Returns false when the browser refused to store the attempt. */
export function saveAttempt(attempt: Attempt): boolean {
  return write([attempt, ...getSnapshot()].slice(0, MAX_ATTEMPTS));
}

export function clearAttempts(): boolean {
  return write(EMPTY);
}

/** Newest first. Empty during server rendering and hydration. */
export function useAttempts(): readonly Attempt[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
