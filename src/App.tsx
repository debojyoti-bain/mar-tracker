// src/App.tsx
import { useLedger } from './hooks/useLedger';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { QuickAddPanel } from './components/QuickAddPanel';
import { Timeline } from './components/Timeline';

export function App() {
  const {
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
      <main className="ledger-container">
        {/* Top Section: Prominent Total Score & Theme Toggle */}
        <Header 
          totalPoints={totalPoints} 
          entryCount={entries.length} 
          unit="pts" 
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Action Controls: Quick point buttons & custom button builder */}
        <QuickAddPanel
          buttons={buttons}
          onQuickAdd={(points, title) => addEntry(points, title)}
          onAddButton={(label, points) => addQuickButton(label, points)}
          onDeleteButton={(id) => deleteQuickButton(id)}
        />

        {/* Audit Log: Editable Timeline grouped by year */}
        <Timeline
          groups={groupedEntries}
          onUpdateEntry={updateEntry}
          onDeleteEntry={deleteEntry}
          unit="pts"
        />
      </main>
    </div>
  );
}

export default App;
