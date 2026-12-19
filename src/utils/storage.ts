// src/utils/storage.ts
import type { LedgerEntry, QuickActionButton, Notebook } from '../types/ledger';

const STORAGE_KEYS = {
  NOTEBOOKS: 'martracker_notebooks_v1',
  ACTIVE_NOTEBOOK: 'martracker_active_nb_v1',
  ENTRIES: 'martracker_entries_v1',
  BUTTONS: 'martracker_quick_buttons_v1',
} as const;

export const DEFAULT_NOTEBOOK: Notebook = {
  id: 'nb-mar-default',
  name: 'College MAR Points',
  unit: 'pts',
  createdAt: 1704067200000,
};

const DEFAULT_BUTTONS: QuickActionButton[] = [
  { id: 'btn-5', notebookId: DEFAULT_NOTEBOOK.id, label: 'Tech Talk / Webinar', points: 5 },
  { id: 'btn-10', notebookId: DEFAULT_NOTEBOOK.id, label: 'NPTEL / MOOC Course', points: 10 },
  { id: 'btn-20', notebookId: DEFAULT_NOTEBOOK.id, label: 'Hackathon / Publication', points: 20 },
];

export const storage = {
  /**
   * Safely loads notebooks. Initializes with DEFAULT_NOTEBOOK if none exist.
   */
  getNotebooks(): Notebook[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.NOTEBOOKS);
      if (!raw) return [DEFAULT_NOTEBOOK];
      const parsed = JSON.parse(raw) as Notebook[];
      return parsed.length > 0 ? parsed : [DEFAULT_NOTEBOOK];
    } catch (error) {
      console.error('Failed to parse notebooks from storage:', error);
      return [DEFAULT_NOTEBOOK];
    }
  },

  saveNotebooks(notebooks: Notebook[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTEBOOKS, JSON.stringify(notebooks));
      return true;
    } catch (error) {
      console.error('Failed to save notebooks to storage:', error);
      return false;
    }
  },

  /**
   * Gets the last active notebook ID.
   */
  getActiveNotebookId(): string {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_NOTEBOOK);
      return saved || DEFAULT_NOTEBOOK.id;
    } catch {
      return DEFAULT_NOTEBOOK.id;
    }
  },

  saveActiveNotebookId(id: string): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_NOTEBOOK, id);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Loads entries with defensive migration: ensures legacy entries receive a notebookId.
   */
  getEntries(): LedgerEntry[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ENTRIES);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as (LedgerEntry & { notebookId?: string })[];
      // Inline Migration: If an old entry has no notebookId, attach it to default
      return parsed.map((entry) => ({
        ...entry,
        notebookId: entry.notebookId || DEFAULT_NOTEBOOK.id,
      }));
    } catch (error) {
      console.error('Failed to parse entries from storage:', error);
      return [];
    }
  },

  saveEntries(entries: LedgerEntry[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
      return true;
    } catch (error) {
      console.error('Failed to save entries to storage:', error);
      return false;
    }
  },

  /**
   * Loads quick buttons with migration.
   */
  getQuickButtons(): QuickActionButton[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.BUTTONS);
      if (!raw) return DEFAULT_BUTTONS;
      const parsed = JSON.parse(raw) as (QuickActionButton & { notebookId?: string })[];
      return parsed.map((btn) => ({
        ...btn,
        notebookId: btn.notebookId || DEFAULT_NOTEBOOK.id,
      }));
    } catch (error) {
      console.error('Failed to parse quick buttons from storage:', error);
      return DEFAULT_BUTTONS;
    }
  },

  saveQuickButtons(buttons: QuickActionButton[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.BUTTONS, JSON.stringify(buttons));
      return true;
    } catch (error) {
      console.error('Failed to save quick buttons to storage:', error);
      return false;
    }
  },
};
