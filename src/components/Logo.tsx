import { Activity } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Logo({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="flex items-center gap-2 group">
      <div className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white shadow-md group-hover:scale-105 transition-transform">
        <Activity className="h-5 w-5" strokeWidth={2.5} />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-bold text-base text-gradient-brand">BioPredict</span>
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">AI</span>
      </div>
    </Link>
  );
}
