import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2, Download, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export type ResultProps = {
  prediction: string;
  positiveLabels: string[];
  confidence: number;
  risk: "Low" | "Moderate" | "High";
  recommendations: string[];
  onDownload: () => void;
};

export function PredictionResult({ prediction, positiveLabels, confidence, risk, recommendations, onDownload }: ResultProps) {
  const isPositive = positiveLabels.includes(prediction);
  const riskColor =
    risk === "High" ? "bg-destructive text-destructive-foreground" :
    risk === "Moderate" ? "bg-warning text-warning-foreground" :
    "bg-emerald text-emerald-foreground";

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <Card className="overflow-hidden p-0">
        <div className={`p-6 text-white ${isPositive ? "bg-gradient-to-br from-rose-500 to-rose-700" : "bg-gradient-to-br from-emerald-500 to-emerald-700"}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isPositive ? <ShieldAlert className="h-7 w-7" /> : <CheckCircle2 className="h-7 w-7" />}
              <div>
                <div className="text-xs uppercase tracking-wider text-white/80">Prediction</div>
                <div className="text-2xl font-bold">{prediction}</div>
              </div>
            </div>
            <Badge className={`${riskColor} border-0`}>{risk} Risk</Badge>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Model confidence</span>
            <span className="text-2xl font-bold text-gradient-brand">{confidence}%</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted">
            <motion.div
              initial={{ width: 0 }} animate={{ width: `${confidence}%` }} transition={{ duration: 1 }}
              className={`h-full ${isPositive ? "bg-destructive" : "gradient-brand"}`}
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button onClick={onDownload} variant="outline" size="sm"><Download className="mr-2 h-4 w-4" />Download report</Button>
          </div>
        </div>
      </Card>

      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Recommendations</AlertTitle>
        <AlertDescription>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {recommendations.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </AlertDescription>
      </Alert>

      <p className="text-xs text-muted-foreground">
        This is a research prototype using mock prediction logic. Not for clinical decision-making.
      </p>
    </motion.div>
  );
}

export function downloadReport(filename: string, content: Record<string, unknown>) {
  const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
