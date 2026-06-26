import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Activity, ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/auth")({
  component: AuthLayout,
});

function AuthLayout() {
  return (
    <div className="min-h-screen bg-background grid lg:grid-cols-2">
      <div className="relative hidden lg:flex flex-col justify-between p-10 text-white gradient-brand overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        </div>
        <Link to="/" className="relative flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/20 backdrop-blur"><Activity className="h-5 w-5" /></div>
          <span className="font-bold">BioPredict AI</span>
        </Link>
        <div className="relative">
          <h2 className="text-4xl font-bold leading-tight">Predict disease risk with confidence.</h2>
          <p className="mt-4 max-w-md text-white/85">
            Join researchers worldwide using ML models trained on validated medical datasets to make faster, more reliable predictions.
          </p>
          <Card className="glass mt-8 max-w-sm bg-white/15 border-white/20 p-5 text-white">
            <blockquote className="text-sm">
              "BioPredict AI cut our prediction pipeline from days to minutes. The reports are publication-ready."
            </blockquote>
            <div className="mt-3 text-xs text-white/80">— Dr. Sarah Chen, Medical Research Institute</div>
          </Card>
        </div>
        <div className="relative text-xs text-white/70">© {new Date().getFullYear()} BioPredict AI</div>
      </div>

      <div className="flex flex-col">
        <header className="flex h-16 items-center justify-between border-b px-6">
          <Link to="/" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
          <div className="flex items-center gap-2 lg:hidden"><Logo /></div>
          <ThemeToggle />
        </header>
        <div className="flex flex-1 items-center justify-center p-6">
          <div className="w-full max-w-md"><Outlet /></div>
        </div>
      </div>
    </div>
  );
}
