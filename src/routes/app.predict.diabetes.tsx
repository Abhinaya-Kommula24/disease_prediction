import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Activity, Loader2 } from "lucide-react";
import { addRecord, predictDiabetes } from "@/lib/predictions";
import { PredictionResult, downloadReport } from "@/components/PredictionResult";
import { FadeIn } from "@/components/motion";
import { toast } from "sonner";

export const Route = createFileRoute("/app/predict/diabetes")({
  head: () => ({ meta: [{ title: "Diabetes Prediction — BioPredict AI" }] }),
  component: DiabetesPage,
});

type FormValues = {
  pregnancies: number; glucose: number; bloodPressure: number; skinThickness: number;
  insulin: number; bmi: number; pedigree: number; age: number;
};

const fields: { name: keyof FormValues; label: string; placeholder: string; step?: string }[] = [
  { name: "pregnancies", label: "Pregnancies", placeholder: "0–17" },
  { name: "glucose", label: "Glucose (mg/dL)", placeholder: "0–200" },
  { name: "bloodPressure", label: "Blood Pressure (mm Hg)", placeholder: "0–122" },
  { name: "skinThickness", label: "Skin Thickness (mm)", placeholder: "0–99" },
  { name: "insulin", label: "Insulin (mu U/ml)", placeholder: "0–846" },
  { name: "bmi", label: "BMI (kg/m²)", placeholder: "0–67", step: "0.1" },
  { name: "pedigree", label: "Diabetes Pedigree Function", placeholder: "0.0–2.5", step: "0.001" },
  { name: "age", label: "Age (years)", placeholder: "21–81" },
];

function DiabetesPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof predictDiabetes> | null>(null);
  const [inputs, setInputs] = useState<FormValues | null>(null);

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const numeric = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, Number(v)])) as FormValues;
    const r = predictDiabetes(numeric);
    setResult(r); setInputs(numeric);
    addRecord({
      id: crypto.randomUUID(), date: new Date().toISOString(), disease: "diabetes",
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
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white"><Activity className="h-5 w-5" /></div>
            <div>
              <h1 className="text-xl font-bold">Diabetes Prediction</h1>
              <p className="text-sm text-muted-foreground">Enter patient diagnostic measurements</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.name} className="space-y-1.5">
                <Label htmlFor={f.name}>{f.label}</Label>
                <Input id={f.name} type="number" step={f.step ?? "1"} placeholder={f.placeholder}
                  {...register(f.name, { required: "Required", valueAsNumber: true })} />
                {errors[f.name] && <p className="text-xs text-destructive">{errors[f.name]?.message as string}</p>}
              </div>
            ))}
            <Button type="submit" disabled={loading} className="sm:col-span-2 gradient-brand text-white border-0">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}Predict Diabetes
            </Button>
          </form>
        </Card>
      </FadeIn>

      <div className="lg:col-span-2">
        {result && inputs ? (
          <PredictionResult
            prediction={result.prediction === "Positive" ? "Diabetic" : "Healthy"}
            positiveLabels={["Diabetic"]}
            confidence={result.confidence}
            risk={result.risk}
            recommendations={
              result.prediction === "Positive"
                ? ["Consult an endocrinologist promptly", "Monitor blood glucose daily", "Adopt low-glycemic diet and regular exercise", "Repeat HbA1c test in 3 months"]
                : ["Maintain healthy diet and regular exercise", "Annual screening recommended", "Monitor BMI and waist circumference"]
            }
            onDownload={() => downloadReport(`diabetes-report-${Date.now()}.json`, { disease: "Diabetes", inputs, result })}
          />
        ) : (
          <Card className="flex h-full items-center justify-center p-8 text-center text-sm text-muted-foreground">
            Fill out the form and click "Predict Diabetes" to see results here.
          </Card>
        )}
      </div>
    </div>
  );
}
