import { useState } from 'react';

const STORAGE_KEY = 'winter-theme';

const readPreference = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
};

const savePreference = (enabled) => {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
  } catch {
    // Storage can be blocked; the toggle still works for this visit.
  }
};

// The theme is only offered from December to February, so it never looks out of date.
export const useWinterTheme = () => {
  const [today] = useState(() => new Date());
  const [enabled, setEnabled] = useState(readPreference);

  const inSeason = [11, 0, 1].includes(today.getMonth());
  const isWinter = inSeason && enabled;

  const toggle = () => {
    savePreference(!enabled);
    setEnabled(!enabled);
  };

  return { inSeason, isWinter, toggle };
};
