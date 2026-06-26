import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion";
import { Download, FileText } from "lucide-react";
import { toast } from "sonner";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, Legend,
} from "recharts";

export const Route = createFileRoute("/admin/reports")({
  head: () => ({ meta: [{ title: "Reports — Admin" }] }),
  component: Reports,
});

const roc = Array.from({ length: 11 }, (_, i) => {
  const x = i / 10;
  return { fpr: x, tpr: Math.min(1, Math.sqrt(x) + 0.05) };
});

const metrics = [
  { name: "Diabetes", accuracy: 0.94, precision: 0.92, recall: 0.93, f1: 0.925 },
  { name: "Heart", accuracy: 0.91, precision: 0.90, recall: 0.89, f1: 0.895 },
  { name: "Breast", accuracy: 0.97, precision: 0.96, recall: 0.97, f1: 0.965 },
];

const confusion = [
  { label: "TN", value: 142 }, { label: "FP", value: 8 },
  { label: "FN", value: 6 }, { label: "TP", value: 96 },
];

function Reports() {
  return (
    <FadeIn>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Reports</h1>
            <p className="text-muted-foreground">Model performance and evaluation metrics.</p>
          </div>
          <Button onClick={() => toast.success("Report exported")} className="gradient-brand text-white border-0">
            <Download className="mr-2 h-4 w-4" />Generate PDF
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics[0] && (
            <>
              {(["accuracy", "precision", "recall", "f1"] as const).map((k) => (
                <Card key={k} className="p-5">
                  <div className="text-xs uppercase text-muted-foreground">{k}</div>
                  <div className="mt-2 text-3xl font-bold text-gradient-brand">{(metrics.reduce((s, m) => s + m[k], 0) / metrics.length * 100).toFixed(1)}%</div>
                  <Badge variant="secondary" className="mt-2 text-emerald">Avg across models</Badge>
                </Card>
              ))}
            </>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <h3 className="font-semibold">ROC Curve</h3>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <LineChart data={roc}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="fpr" stroke="var(--muted-foreground)" fontSize={12} label={{ value: "FPR", position: "insideBottom", offset: -2, fontSize: 11 }} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} label={{ value: "TPR", angle: -90, position: "insideLeft", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Line type="monotone" dataKey="tpr" stroke="var(--primary)" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold">Confusion Matrix (Diabetes)</h3>
            <div className="mx-auto mt-4 grid max-w-sm grid-cols-2 gap-2 text-center">
              {confusion.map((c) => (
                <div key={c.label} className={`rounded-xl border p-6 ${c.label === "TP" || c.label === "TN" ? "bg-emerald/10 border-emerald/40" : "bg-destructive/10 border-destructive/40"}`}>
                  <div className="text-xs text-muted-foreground">{c.label}</div>
                  <div className="mt-1 text-2xl font-bold">{c.value}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="font-semibold">Model performance comparison</h3>
          <div className="mt-4 h-72">
            <ResponsiveContainer>
              <BarChart data={metrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis domain={[0.8, 1]} stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                <Legend />
                <Bar dataKey="accuracy" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="precision" fill="var(--chart-2)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="recall" fill="var(--chart-3)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="f1" fill="var(--chart-4)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex items-center gap-3 p-4 text-sm text-muted-foreground">
          <FileText className="h-4 w-4" />
          Exported reports include all metrics, confusion matrices and ROC curves per model.
        </Card>
      </div>
    </FadeIn>
  );
}
