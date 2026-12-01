import { useCallback, useEffect, useState } from 'react';

const KEY = 'idokon_theme';
const root = document.documentElement;
const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

/** Light/dark only: the device setting until the visitor uses the toggle. index.html sets the class before paint. */
export function useDark() {
  const [dark, setDark] = useState(() => root.classList.contains('dark'));
  const apply = useCallback((next) => {
    root.classList.toggle('dark', next);
    setDark(next);
  }, []);
  useEffect(() => {
    const device = matchMedia('(prefers-color-scheme: dark)');
    const follow = (e) => { if (!saved()) apply(e.matches); };
    device.addEventListener('change', follow);
    return () => device.removeEventListener('change', follow);
  }, [apply]);
  const toggle = useCallback(() => {
    const next = !root.classList.contains('dark');
    try { localStorage.setItem(KEY, next ? 'dark' : 'light'); } catch { /* storage unavailable */ }
    apply(next);
  }, [apply]);
  return [dark, toggle];
}
