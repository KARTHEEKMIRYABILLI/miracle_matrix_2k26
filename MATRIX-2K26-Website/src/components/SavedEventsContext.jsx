import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { events } from '../data/events.js';
import { resolveSavedEvents, toggleSavedId } from '../data/savedEvents.mjs';

const SavedEventsContext = createContext(null);
const storageKey = 'matrix2k26.saved-events';

function readSavedIds() {
  try {
    const value = JSON.parse(window.localStorage.getItem(storageKey) || '[]');
    return Array.isArray(value) ? value.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function SavedEventsProvider({ children }) {
  const [savedIds, setSavedIds] = useState(readSavedIds);
  const savedEvents = useMemo(() => resolveSavedEvents(savedIds, events), [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(savedIds));
    } catch {
      // Keep the current session usable when browser storage is unavailable.
    }
  }, [savedIds]);

  const toggleSaved = (id) => setSavedIds((current) => toggleSavedId(current, id));
  const isSaved = (id) => savedIds.includes(id);

  return (
    <SavedEventsContext.Provider value={{ savedIds, savedEvents, toggleSaved, isSaved }}>
      {children}
    </SavedEventsContext.Provider>
  );
}

export function useSavedEvents() {
  const context = useContext(SavedEventsContext);
  if (!context) throw new Error('useSavedEvents must be used inside SavedEventsProvider');
  return context;
}
