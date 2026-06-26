import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Activity, ArrowRight, Microscope, Stethoscope } from "lucide-react";

export const Route = createFileRoute("/app/predict")({
  component: PredictLayout,
});

function PredictLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/app/predict") {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Predictions</h1>
          <p className="mt-1 text-muted-foreground">Choose a disease model to run a new prediction.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Activity, title: "Diabetes", to: "/app/predict/diabetes", color: "from-blue-500 to-blue-700" },
            { icon: Stethoscope, title: "Heart Disease", to: "/app/predict/heart", color: "from-teal-500 to-teal-700" },
            { icon: Microscope, title: "Breast Cancer", to: "/app/predict/breast", color: "from-emerald-500 to-emerald-700" },
          ].map((c) => (
            <Card key={c.title} className="group overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className={`bg-gradient-to-br ${c.color} p-6 text-white`}>
                <c.icon className="h-8 w-8" />
                <h3 className="mt-3 text-xl font-bold">{c.title}</h3>
              </div>
              <Link to={c.to} className="flex items-center justify-between p-5 text-sm font-medium hover:bg-accent">
                Run prediction <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    );
  }
  return <Outlet />;
}
