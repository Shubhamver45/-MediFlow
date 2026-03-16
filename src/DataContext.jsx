import React, { createContext, useContext, useState, useCallback } from 'react';
import { STORAGE_KEYS } from './config/app.config.js';
import { SEED_DATA } from './config/seed.data.js';

const DATA_KEY = STORAGE_KEYS.data;
const DataContext = createContext(null);

export const useData = () => useContext(DataContext);

function cloneSeed() {
  return structuredClone(SEED_DATA);
}

function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore parse/storage errors and use clean seed.
  }
  return cloneSeed();
}

export function DataProvider({ children }) {
  const [data, setData] = useState(loadData);

  const persist = useCallback((nextOrUpdater) => {
    setData((prev) => {
      const next = typeof nextOrUpdater === 'function' ? nextOrUpdater(prev) : nextOrUpdater;
      try {
        localStorage.setItem(DATA_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors.
      }
      return next;
    });
  }, []);

  const updateField = useCallback((key, value) => {
    persist((prev) => ({ ...prev, [key]: value }));
  }, [persist]);

  const addItem = useCallback((key, item) => {
    persist((prev) => ({ ...prev, [key]: [...(prev[key] || []), item] }));
  }, [persist]);

  const updateItem = useCallback((key, index, updates) => {
    persist((prev) => {
      const arr = [...(prev[key] || [])];
      arr[index] = { ...arr[index], ...updates };
      return { ...prev, [key]: arr };
    });
  }, [persist]);

  const removeItem = useCallback((key, index) => {
    persist((prev) => {
      const arr = [...(prev[key] || [])];
      arr.splice(index, 1);
      return { ...prev, [key]: arr };
    });
  }, [persist]);

  const resetField = useCallback((key) => {
    persist((prev) => ({ ...prev, [key]: structuredClone(SEED_DATA[key]) }));
  }, [persist]);

  const resetAll = useCallback(() => {
    persist(cloneSeed());
  }, [persist]);

  return (
    <DataContext.Provider value={{ data, updateField, addItem, updateItem, removeItem, resetField, resetAll }}>
      {children}
    </DataContext.Provider>
  );
}
