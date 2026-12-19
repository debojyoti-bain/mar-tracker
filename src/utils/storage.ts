// src/utils/storage.ts
import type { LedgerEntry, QuickActionButton } from '../types/ledger';

const STORAGE_KEYS = {
  ENTRIES: 'martracker_entries_v1',
  BUTTONS: 'martracker_quick_buttons_v1',
} as const;

/**
 * Default preset buttons loaded on first run.
 */
const DEFAULT_BUTTONS: QuickActionButton[] = [
  { id: 'btn-5', label: 'Tech Talk / Webinar', points: 5 },
  { id: 'btn-10', label: 'NPTEL / MOOC Course', points: 10 },
  { id: 'btn-20', label: 'Hackathon / Publication', points: 20 },
];

export const storage = {
  /**
   * Safely loads ledger entries from localStorage.
   * Falls back to empty array [] if corrupted or not found.
   */
  getEntries(): LedgerEntry[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ENTRIES);
      if (!raw) return [];
      return JSON.parse(raw) as LedgerEntry[];
    } catch (error) {
      console.error('Failed to parse ledger entries from storage:', error);
      return [];
    }
  },

  /**
   * Safely serializes and saves ledger entries to localStorage.
   */
  saveEntries(entries: LedgerEntry[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
      return true;
    } catch (error) {
      console.error('Failed to save ledger entries to storage:', error);
      return false;
    }
  },

  /**
   * Safely loads quick action buttons.
   * Falls back to DEFAULT_BUTTONS if none exist.
   */
  getQuickButtons(): QuickActionButton[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.BUTTONS);
      if (!raw) return DEFAULT_BUTTONS;
      return JSON.parse(raw) as QuickActionButton[];
    } catch (error) {
      console.error('Failed to parse quick buttons from storage:', error);
      return DEFAULT_BUTTONS;
    }
  },

  /**
   * Safely saves quick action buttons to localStorage.
   */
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
