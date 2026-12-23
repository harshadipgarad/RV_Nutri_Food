import { useEffect, useState } from 'react';

// useState that is also saved in the browser (localStorage)
export default function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be blocked; the site still works without it.
    }
  }, [key, value]);

  return [value, setValue];
}
