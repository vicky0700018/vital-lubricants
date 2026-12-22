import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { defaultData, mergeWithDefaults, newId, type SiteData } from "./site-data";

const STORAGE_KEY = "vital-lubricants-site-data";
const SESSION_KEY = "vital-lubricants-admin-session";

type Store = {
  data: SiteData;
  /** True once saved content has been read from this browser. */
  ready: boolean;
  /** Applies a change and saves it. Returns false when the browser refused to save (storage full). */
  update: (change: (current: SiteData) => SiteData, activity?: string) => boolean;
  reset: () => void;
};

const StoreContext = createContext<Store | null>(null);

function readSaved(): SiteData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? mergeWithDefaults(JSON.parse(raw)) : defaultData;
  } catch {
    return defaultData;
  }
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData);
  const [ready, setReady] = useState(false);
  const latest = useRef(data);

  useEffect(() => {
    const load = () => {
      const saved = readSaved();
      latest.current = saved;
      setData(saved);
    };
    load();
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) load();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback<Store["update"]>((change, activity) => {
    let next = change(latest.current);
    if (activity) {
      next = {
        ...next,
        activity: [
          { id: newId("a"), text: activity, at: new Date().toISOString() },
          ...next.activity,
        ].slice(0, 40),
      };
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      return false;
    }
    latest.current = next;
    setData(next);
    return true;
  }, []);

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to clear.
    }
    latest.current = defaultData;
    setData(defaultData);
  }, []);

  const value = useMemo(() => ({ data, ready, update, reset }), [data, ready, update, reset]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useSite(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useSite must be used inside SiteDataProvider");
  return store;
}

// Demo sign-in: a flag in this browser only. Not real security.
export function adminSignIn(remember: boolean) {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
    if (remember) window.localStorage.setItem(SESSION_KEY, "1");
    else window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage unavailable: the session lasts until the page reloads.
  }
}

export function adminSignOut() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Nothing to clear.
  }
}

export function isAdminSignedIn(): boolean {
  try {
    return (
      window.sessionStorage.getItem(SESSION_KEY) === "1" ||
      window.localStorage.getItem(SESSION_KEY) === "1"
    );
  } catch {
    return false;
  }
}
