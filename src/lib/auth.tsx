import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type User = {
  id: string;
  name: string;
  email: string;
  institution?: string;
  role: "user" | "admin";
  avatar?: string;
};

type AuthCtx = {
  user: User | null;
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<User>;
  logout: () => void;
  updateUser: (u: Partial<User>) => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const KEY = "biopredict.user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(KEY, JSON.stringify(u));
    else localStorage.removeItem(KEY);
  };

  const value: AuthCtx = {
    user,
    login: async (email) => {
      const u: User = {
        id: crypto.randomUUID(),
        name: email.split("@")[0] ?? "Researcher",
        email,
        role: email.includes("admin") ? "admin" : "user",
        institution: "BioPredict Research Lab",
      };
      persist(u);
      return u;
    },
    register: async (name, email) => {
      const u: User = {
        id: crypto.randomUUID(),
        name,
        email,
        role: "user",
        institution: "BioPredict Research Lab",
      };
      persist(u);
      return u;
    },
    logout: () => persist(null),
    updateUser: (patch) => {
      if (!user) return;
      const next = { ...user, ...patch };
      persist(next);
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside AuthProvider");
  return c;
}
