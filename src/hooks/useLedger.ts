// src/hooks/useLedger.ts
import { useState, useEffect, useMemo, useCallback } from 'react';
import type { 
  LedgerEntry, 
  QuickActionButton, 
  AcademicYearGroup, 
  UpdateLedgerEntryPayload 
} from '../types/ledger';
import { storage } from '../utils/storage';

export function useLedger() {
  // Lazy initial state: loads from disk only ONCE when the app mounts
  const [entries, setEntries] = useState<LedgerEntry[]>(() => storage.getEntries());
  const [buttons, setButtons] = useState<QuickActionButton[]>(() => storage.getQuickButtons());

  // Automatically sync to localStorage whenever state changes
  useEffect(() => {
    storage.saveEntries(entries);
  }, [entries]);

  useEffect(() => {
    storage.saveQuickButtons(buttons);
  }, [buttons]);

  /**
   * Action: Logs an entry with custom points.
   * Requirement: Smart fallback to "Achievement X" if title is empty.
   */
  const addEntry = useCallback((points: number, rawTitle?: string, rawDate?: string) => {
    const trimmedTitle = rawTitle?.trim();
    const fallbackTitle = `Achievement ${entries.length + 1}`;
    const today = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD

    const newEntry: LedgerEntry = {
      id: crypto.randomUUID(),
      title: trimmedTitle && trimmedTitle.length > 0 ? trimmedTitle : fallbackTitle,
      points: Number(points),
      date: rawDate && rawDate.trim().length > 0 ? rawDate : today,
      createdAt: Date.now(),
    };

    // Prepend to top: newest actions appear first in audit log
    setEntries((prev) => [newEntry, ...prev]);
  }, [entries.length]);

  /**
   * Action: Inline edit an entry (title, points, or date)
   */
  const updateEntry = useCallback((id: string, updates: UpdateLedgerEntryPayload) => {
    setEntries((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, ...updates } : entry))
    );
  }, []);

  /**
   * Action: Delete an entry from the ledger
   */
  const deleteEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  /**
   * Action: Add a custom quick-action button
   */
  const addQuickButton = useCallback((label: string, points: number) => {
    const newBtn: QuickActionButton = {
      id: crypto.randomUUID(),
      label: label.trim() || `+${points} Pts`,
      points: Number(points),
    };
    setButtons((prev) => [...prev, newBtn]);
  }, []);

  /**
   * Action: Remove a quick-action button
   */
  const deleteQuickButton = useCallback((id: string) => {
    setButtons((prev) => prev.filter((btn) => btn.id !== id));
  }, []);

  /**
   * Selector: Prominent cumulative running total.
   * Recomputes ONLY when entries change.
   */
  const totalPoints = useMemo(() => {
    return entries.reduce((acc, entry) => acc + (Number(entry.points) || 0), 0);
  }, [entries]);

  /**
   * Selector: Clusters entries chronologically grouped by academic year.
   * E.g., entries from "2024-03-12" grouped under "2024".
   */
  const groupedEntries = useMemo((): AcademicYearGroup[] => {
    const groups: Record<string, LedgerEntry[]> = {};

    entries.forEach((entry) => {
      // Extract YYYY safely
      const year = entry.date ? entry.date.split('-')[0] : 'Unspecified';
      if (!groups[year]) {
        groups[year] = [];
      }
      groups[year].push(entry);
    });

    // Sort years descending (newest year first)
    const sortedYears = Object.keys(groups).sort((a, b) => b.localeCompare(a));

    return sortedYears.map((year) => {
      const yearEntries = groups[year];
      const subtotal = yearEntries.reduce((acc, curr) => acc + (Number(curr.points) || 0), 0);
      return {
        academicYear: year,
        entries: yearEntries,
        subtotal,
      };
    });
  }, [entries]);

  return {
    entries,
    buttons,
    totalPoints,
    groupedEntries,
    addEntry,
    updateEntry,
    deleteEntry,
    addQuickButton,
    deleteQuickButton,
  };
}
