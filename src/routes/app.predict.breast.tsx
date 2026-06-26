import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Microscope, Loader2 } from "lucide-react";
import { addRecord, predictBreast } from "@/lib/predictions";
import { PredictionResult, downloadReport } from "@/components/PredictionResult";
import { FadeIn } from "@/components/motion";
import { toast } from "sonner";

export const Route = createFileRoute("/app/predict/breast")({
  head: () => ({ meta: [{ title: "Breast Cancer Prediction — BioPredict AI" }] }),
  component: BreastPage,
});

type FormValues = {
  radius: number; texture: number; perimeter: number; area: number; smoothness: number;
  compactness: number; concavity: number; concavePoints: number; symmetry: number; fractal: number;
};

const fields: { name: keyof FormValues; label: string; placeholder: string }[] = [
  { name: "radius", label: "Radius Mean", placeholder: "6.9–28.1" },
  { name: "texture", label: "Texture Mean", placeholder: "9.7–39.3" },
  { name: "perimeter", label: "Perimeter Mean", placeholder: "43.8–188.5" },
  { name: "area", label: "Area Mean", placeholder: "143–2501" },
  { name: "smoothness", label: "Smoothness Mean", placeholder: "0.05–0.16" },
  { name: "compactness", label: "Compactness Mean", placeholder: "0.02–0.35" },
  { name: "concavity", label: "Concavity Mean", placeholder: "0.0–0.43" },
  { name: "concavePoints", label: "Concave Points Mean", placeholder: "0.0–0.20" },
  { name: "symmetry", label: "Symmetry Mean", placeholder: "0.10–0.30" },
  { name: "fractal", label: "Fractal Dimension Mean", placeholder: "0.05–0.10" },
];

function BreastPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof predictBreast> | null>(null);
  const [inputs, setInputs] = useState<FormValues | null>(null);

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const numeric = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, Number(v)])) as FormValues;
    const r = predictBreast(numeric);
    setResult(r); setInputs(numeric);
    addRecord({
      id: crypto.randomUUID(), date: new Date().toISOString(), disease: "breast",
      prediction: r.prediction, confidence: r.confidence, risk: r.risk, inputs: numeric,
    });
    setLoading(false);
    toast.success("Prediction complete");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <FadeIn className="lg:col-span-3">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white"><Microscope className="h-5 w-5" /></div>
            <div>
              <h1 className="text-xl font-bold">Breast Cancer Prediction</h1>
              <p className="text-sm text-muted-foreground">Enter cytology measurements (Wisconsin dataset)</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.name} className="space-y-1.5">
                <Label htmlFor={f.name}>{f.label}</Label>
                <Input id={f.name} type="number" step="0.001" placeholder={f.placeholder}
                  {...register(f.name, { required: "Required", valueAsNumber: true })} />
                {errors[f.name] && <p className="text-xs text-destructive">{errors[f.name]?.message as string}</p>}
              </div>
            ))}
            <Button type="submit" disabled={loading} className="sm:col-span-2 gradient-brand text-white border-0">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}Predict
            </Button>
          </form>
        </Card>
      </FadeIn>

      <div className="lg:col-span-2">
        {result && inputs ? (
          <PredictionResult
            prediction={result.prediction}
            positiveLabels={["Malignant"]}
            confidence={result.confidence}
            risk={result.risk}
            recommendations={
              result.prediction === "Malignant"
                ? ["Urgent oncology referral", "Biopsy confirmation required", "Discuss treatment options: surgery, chemo, radiation", "Schedule follow-up imaging in 4 weeks"]
                : ["Continue regular self-examination", "Annual mammography recommended", "Maintain healthy lifestyle"]
            }
            onDownload={() => downloadReport(`breast-report-${Date.now()}.json`, { disease: "Breast Cancer", inputs, result })}
          />
        ) : (
          <Card className="flex h-full items-center justify-center p-8 text-center text-sm text-muted-foreground">
            Submit the form to view classification (benign/malignant), confidence and treatment recommendation.
          </Card>
        )}
      </div>
    </div>
  );
}
