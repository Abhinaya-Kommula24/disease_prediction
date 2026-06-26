import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FadeIn } from "@/components/motion";
import { Brain, Save, Play, Activity, Stethoscope, Microscope } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/train")({
  head: () => ({ meta: [{ title: "Train Models — Admin" }] }),
  component: TrainPage,
});

const models = [
  { key: "diabetes", title: "Train Diabetes Model", algo: "XGBoost", icon: Activity, color: "from-blue-500 to-blue-700" },
  { key: "heart", title: "Train Heart Disease", algo: "Random Forest", icon: Stethoscope, color: "from-teal-500 to-teal-700" },
  { key: "breast", title: "Train Breast Cancer", algo: "SVM", icon: Microscope, color: "from-emerald-500 to-emerald-700" },
] as const;

function TrainCard({ m }: { m: typeof models[number] }) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const train = async () => {
    setRunning(true); setDone(false); setProgress(0); setLogs([]);
    const steps = [
      "Loading dataset...", "Preprocessing features...", "Splitting train/test 80/20...",
      `Initializing ${m.algo}...`, "Training epoch 1/5...", "Training epoch 2/5...",
      "Training epoch 3/5...", "Training epoch 4/5...", "Training epoch 5/5...",
      "Evaluating on test set...", `✓ Done — accuracy ${(90 + Math.random() * 8).toFixed(2)}%`,
    ];
    for (let i = 0; i < steps.length; i++) {
      await new Promise((r) => setTimeout(r, 350));
      setLogs((l) => [...l, steps[i]!]);
      setProgress(Math.round(((i + 1) / steps.length) * 100));
    }
    setRunning(false); setDone(true);
    toast.success(`${m.algo} model trained`);
  };

  return (
    <Card className="overflow-hidden p-0">
      <div className={`bg-gradient-to-br ${m.color} p-5 text-white`}>
        <m.icon className="h-7 w-7" />
        <h3 className="mt-2 font-bold">{m.title}</h3>
        <Badge className="mt-2 bg-white/20 text-white border-0">{m.algo}</Badge>
      </div>
      <div className="space-y-3 p-5">
        <Progress value={progress} />
        <div className="h-32 overflow-auto rounded-md bg-muted/60 p-2 font-mono text-[11px]">
          {logs.length === 0 ? <span className="text-muted-foreground">Logs will appear here…</span> :
            logs.map((l, i) => <div key={i}>$ {l}</div>)}
        </div>
        <div className="flex gap-2">
          <Button size="sm" disabled={running} onClick={train} className="gradient-brand text-white border-0">
            <Play className="mr-1.5 h-3.5 w-3.5" />{running ? "Training…" : "Train"}
          </Button>
          <Button size="sm" variant="outline" disabled={!done} onClick={() => toast.success("Model saved")}>
            <Save className="mr-1.5 h-3.5 w-3.5" />Save Model
          </Button>
        </div>
      </div>
    </Card>
  );
}

function TrainPage() {
  return (
    <FadeIn>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Train Models</h1>
          <p className="text-muted-foreground">Retrain disease prediction models on the latest datasets.</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border bg-muted/30 p-3 text-sm">
          <Brain className="h-4 w-4 text-primary" />
          Mock training — no real ML pipeline is executed in this demo.
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {models.map((m) => <TrainCard key={m.key} m={m} />)}
        </div>
      </div>
    </FadeIn>
  );
}
