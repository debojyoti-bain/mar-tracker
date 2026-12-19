// src/App.tsx
import { useState } from 'react';
import { useLedger } from './hooks/useLedger';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { QuickAddPanel } from './components/QuickAddPanel';
import { Timeline } from './components/Timeline';
import { Sidebar } from './components/Sidebar';

export function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const {
    notebooks,
    activeNotebook,
    switchNotebook,
    createNotebook,
    deleteNotebook,
    entries,
    buttons,
    totalPoints,
    groupedEntries,
    addEntry,
    updateEntry,
    deleteEntry,
    addQuickButton,
    deleteQuickButton,
  } = useLedger();

  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-shell">
      {/* Slide-out Multi-Notebook Drawer */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        notebooks={notebooks}
        activeNotebookId={activeNotebook.id}
        onSwitchNotebook={switchNotebook}
        onCreateNotebook={createNotebook}
        onDeleteNotebook={deleteNotebook}
      />

      <main className="ledger-container">
        {/* Header with Running Total, Theme Toggle & Hamburger */}
        <Header 
          totalPoints={totalPoints} 
          entryCount={entries.length} 
          unit={activeNotebook.unit} 
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSidebar={() => setIsSidebarOpen(true)}
          notebookName={activeNotebook.name}
        />

        {/* Quick Action Button Keypad */}
        <QuickAddPanel
          buttons={buttons}
          onQuickAdd={(points, title) => addEntry(points, title)}
          onAddButton={(label, points) => addQuickButton(label, points)}
          onDeleteButton={(id) => deleteQuickButton(id)}
        />

        {/* Audit Timeline */}
        <Timeline
          groups={groupedEntries}
          onUpdateEntry={updateEntry}
          onDeleteEntry={deleteEntry}
          unit={activeNotebook.unit}
        />
      </main>
    </div>
  );
}

export default App;
