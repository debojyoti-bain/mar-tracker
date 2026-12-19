// src/hooks/useLedger.ts
import { useState, useEffect, useMemo, useCallback } from 'react';
import type { 
  LedgerEntry, 
  QuickActionButton, 
  Notebook, 
  AcademicYearGroup, 
  UpdateLedgerEntryPayload 
} from '../types/ledger';
import { storage, DEFAULT_NOTEBOOK } from '../utils/storage';

export function useLedger() {
  // Multi-Notebook collections
  const [notebooks, setNotebooks] = useState<Notebook[]>(() => storage.getNotebooks());
  const [activeNotebookId, setActiveNotebookId] = useState<string>(() => storage.getActiveNotebookId());

  // Master records
  const [allEntries, setAllEntries] = useState<LedgerEntry[]>(() => storage.getEntries());
  const [allButtons, setAllButtons] = useState<QuickActionButton[]>(() => storage.getQuickButtons());

  // Disk synchronization effects
  useEffect(() => {
    storage.saveNotebooks(notebooks);
  }, [notebooks]);

  useEffect(() => {
    storage.saveActiveNotebookId(activeNotebookId);
  }, [activeNotebookId]);

  useEffect(() => {
    storage.saveEntries(allEntries);
  }, [allEntries]);

  useEffect(() => {
    storage.saveQuickButtons(allButtons);
  }, [allButtons]);

  /**
   * Selector: Resolves the currently active notebook.
   * Defensively falls back to the first notebook or DEFAULT_NOTEBOOK.
   */
  const activeNotebook = useMemo((): Notebook => {
    const found = notebooks.find((nb) => nb.id === activeNotebookId);
    return found || notebooks[0] || DEFAULT_NOTEBOOK;
  }, [notebooks, activeNotebookId]);

  /**
   * Filtered slices: Only entries & buttons belonging to the active notebook
   */
  const currentEntries = useMemo(() => {
    return allEntries.filter((entry) => entry.notebookId === activeNotebook.id);
  }, [allEntries, activeNotebook.id]);

  const currentButtons = useMemo(() => {
    return allButtons.filter((btn) => btn.notebookId === activeNotebook.id);
  }, [allButtons, activeNotebook.id]);

  // Actions: Notebook Management
  const switchNotebook = useCallback((id: string) => {
    setActiveNotebookId(id);
  }, []);

  const createNotebook = useCallback((name: string, unit: string) => {
    const newNb: Notebook = {
      id: crypto.randomUUID(),
      name: name.trim() || 'Untitled Notebook',
      unit: unit.trim() || 'pts',
      createdAt: Date.now(),
    };

    setNotebooks((prev) => [...prev, newNb]);
    setActiveNotebookId(newNb.id); // Automatically switch to the newly created notebook
  }, []);

  const deleteNotebook = useCallback((id: string) => {
    if (notebooks.length <= 1) {
      alert('You must keep at least one notebook.');
      return;
    }

    setNotebooks((prev) => prev.filter((nb) => nb.id !== id));
    // Cascade delete: remove all entries and buttons for this deleted notebook
    setAllEntries((prev) => prev.filter((e) => e.notebookId !== id));
    setAllButtons((prev) => prev.filter((b) => b.notebookId !== id));

    // Fallback active notebook if the deleted one was currently active
    if (activeNotebookId === id) {
      const remaining = notebooks.filter((nb) => nb.id !== id);
      setActiveNotebookId(remaining[0]?.id || DEFAULT_NOTEBOOK.id);
    }
  }, [notebooks, activeNotebookId]);

  // Actions: Ledger Entries (Scoped to active notebook)
  const addEntry = useCallback((points: number, rawTitle?: string, rawDate?: string) => {
    const trimmedTitle = rawTitle?.trim();
    const fallbackTitle = `Entry ${currentEntries.length + 1}`;
    const today = new Date().toISOString().split('T')[0];

    const newEntry: LedgerEntry = {
      id: crypto.randomUUID(),
      notebookId: activeNotebook.id,
      title: trimmedTitle && trimmedTitle.length > 0 ? trimmedTitle : fallbackTitle,
      points: Number(points),
      date: rawDate && rawDate.trim().length > 0 ? rawDate : today,
      createdAt: Date.now(),
    };

    setAllEntries((prev) => [newEntry, ...prev]);
  }, [currentEntries.length, activeNotebook.id]);

  const updateEntry = useCallback((id: string, updates: UpdateLedgerEntryPayload) => {
    setAllEntries((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, ...updates } : entry))
    );
  }, []);

  const deleteEntry = useCallback((id: string) => {
    setAllEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  // Actions: Quick Buttons (Scoped to active notebook)
  const addQuickButton = useCallback((label: string, points: number) => {
    const newBtn: QuickActionButton = {
      id: crypto.randomUUID(),
      notebookId: activeNotebook.id,
      label: label.trim() || `+${points}`,
      points: Number(points),
    };
    setAllButtons((prev) => [...prev, newBtn]);
  }, [activeNotebook.id]);

  const deleteQuickButton = useCallback((id: string) => {
    setAllButtons((prev) => prev.filter((btn) => btn.id !== id));
  }, []);

  // Selector: Cumulative Total for current notebook
  const totalPoints = useMemo(() => {
    return currentEntries.reduce((acc, entry) => acc + (Number(entry.points) || 0), 0);
  }, [currentEntries]);

  // Selector: Academic Year Clustering for current notebook
  const groupedEntries = useMemo((): AcademicYearGroup[] => {
    const groups: Record<string, LedgerEntry[]> = {};

    currentEntries.forEach((entry) => {
      const year = entry.date ? entry.date.split('-')[0] : 'Unspecified';
      if (!groups[year]) {
        groups[year] = [];
      }
      groups[year].push(entry);
    });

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
  }, [currentEntries]);

  return {
    notebooks,
    activeNotebook,
    switchNotebook,
    createNotebook,
    deleteNotebook,
    entries: currentEntries,
    buttons: currentButtons,
    totalPoints,
    groupedEntries,
    addEntry,
    updateEntry,
    deleteEntry,
    addQuickButton,
    deleteQuickButton,
  };
}
