import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { BarChart3, Database, FileText, LayoutDashboard, Settings, Users, Activity, Brain } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useState } from "react";

const items = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/datasets", label: "Datasets", icon: Database },
  { to: "/admin/train", label: "Train Models", icon: Brain },
  { to: "/admin/predictions", label: "Predictions", icon: Activity },
  { to: "/admin/reports", label: "Reports", icon: FileText },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

function SidebarBody({ onClick }: { onClick?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <Logo />
      <nav className="mt-2 flex flex-col gap-1">
        {items.map(({ to, label, icon: Icon, exact }) => {
          const active = exact ? pathname === to : pathname.startsWith(to);
          return (
            <Link
              key={to} to={to} onClick={onClick}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-4 text-xs text-muted-foreground">
        <Button asChild variant="outline" size="sm" className="w-full">
          <Link to="/app/dashboard"><BarChart3 className="mr-2 h-4 w-4" />Back to app</Link>
        </Button>
      </div>
    </div>
  );
}

export function AdminShell() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r bg-sidebar md:block">
        <SidebarBody />
      </aside>
      <div className="md:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur-md">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden"><Menu className="h-5 w-5" /></Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0"><SidebarBody onClick={() => setOpen(false)} /></SheetContent>
          </Sheet>
          <h1 className="font-semibold">Admin Panel</h1>
          <div className="ml-auto"><ThemeToggle /></div>
        </header>
        <main className="p-6"><Outlet /></main>
      </div>
    </div>
  );
}
