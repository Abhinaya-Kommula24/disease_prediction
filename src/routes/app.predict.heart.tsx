import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import { Stethoscope, Loader2 } from "lucide-react";
import { addRecord, predictHeart } from "@/lib/predictions";
import { PredictionResult, downloadReport } from "@/components/PredictionResult";
import { FadeIn } from "@/components/motion";
import { toast } from "sonner";

export const Route = createFileRoute("/app/predict/heart")({
  head: () => ({ meta: [{ title: "Heart Disease Prediction — BioPredict AI" }] }),
  component: HeartPage,
});

type FormValues = {
  age: number; gender: number; cp: number; trestbps: number; chol: number; fbs: number;
  restecg: number; thalach: number; exang: number; oldpeak: number; slope: number; ca: number; thal: number;
};

function HeartPage() {
  const { register, handleSubmit, control, formState: { errors } } = useForm<FormValues>({
    defaultValues: { gender: 1, cp: 0, fbs: 0, restecg: 0, exang: 0, slope: 1, ca: 0, thal: 2 },
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof predictHeart> | null>(null);
  const [inputs, setInputs] = useState<FormValues | null>(null);

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const numeric = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, Number(v)])) as FormValues;
    const r = predictHeart(numeric);
    setResult(r); setInputs(numeric);
    addRecord({
      id: crypto.randomUUID(), date: new Date().toISOString(), disease: "heart",
      prediction: r.prediction, confidence: r.confidence, risk: r.risk, inputs: numeric,
    });
    setLoading(false);
    toast.success("Prediction complete");
  };

  const num = (name: keyof FormValues, label: string, placeholder?: string, step?: string) => (
    <div key={name} className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} type="number" step={step ?? "1"} placeholder={placeholder}
        {...register(name, { required: "Required", valueAsNumber: true })} />
      {errors[name] && <p className="text-xs text-destructive">{errors[name]?.message as string}</p>}
    </div>
  );

  const sel = (name: keyof FormValues, label: string, options: { value: number; label: string }[]) => (
    <div key={name} className="space-y-1.5">
      <Label>{label}</Label>
      <Controller
        control={control} name={name}
        render={({ field }) => (
          <Select value={String(field.value)} onValueChange={(v) => field.onChange(Number(v))}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {options.map((o) => <SelectItem key={o.value} value={String(o.value)}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <FadeIn className="lg:col-span-3">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white"><Stethoscope className="h-5 w-5" /></div>
            <div>
              <h1 className="text-xl font-bold">Heart Disease Prediction</h1>
              <p className="text-sm text-muted-foreground">Enter cardiovascular measurements</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 sm:grid-cols-2">
            {num("age", "Age", "29–77")}
            {sel("gender", "Gender", [{ value: 1, label: "Male" }, { value: 0, label: "Female" }])}
            {sel("cp", "Chest Pain Type", [
              { value: 0, label: "Typical Angina" }, { value: 1, label: "Atypical Angina" },
              { value: 2, label: "Non-anginal" }, { value: 3, label: "Asymptomatic" },
            ])}
            {num("trestbps", "Resting Blood Pressure", "94–200")}
            {num("chol", "Cholesterol (mg/dL)", "126–564")}
            {sel("fbs", "Fasting Blood Sugar > 120", [{ value: 1, label: "Yes" }, { value: 0, label: "No" }])}
            {sel("restecg", "Rest ECG", [
              { value: 0, label: "Normal" }, { value: 1, label: "ST-T abnormality" }, { value: 2, label: "Hypertrophy" },
            ])}
            {num("thalach", "Max Heart Rate", "71–202")}
            {sel("exang", "Exercise Angina", [{ value: 1, label: "Yes" }, { value: 0, label: "No" }])}
            {num("oldpeak", "Old Peak (ST depression)", "0.0–6.2", "0.1")}
            {sel("slope", "Slope", [{ value: 0, label: "Up" }, { value: 1, label: "Flat" }, { value: 2, label: "Down" }])}
            {sel("ca", "CA (major vessels)", [0, 1, 2, 3, 4].map((v) => ({ value: v, label: String(v) })))}
            {sel("thal", "Thal", [
              { value: 1, label: "Normal" }, { value: 2, label: "Fixed defect" }, { value: 3, label: "Reversible defect" },
            ])}
            <Button type="submit" disabled={loading} className="sm:col-span-2 gradient-brand text-white border-0">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}Predict Heart Disease
            </Button>
          </form>
        </Card>
      </FadeIn>

      <div className="lg:col-span-2">
        {result && inputs ? (
          <PredictionResult
            prediction={result.prediction === "Positive" ? "At Risk" : "Healthy"}
            positiveLabels={["At Risk"]}
            confidence={result.confidence}
            risk={result.risk}
            recommendations={
              result.prediction === "Positive"
                ? ["Schedule a cardiology consultation", "Lipid panel and stress test recommended", "Reduce sodium and saturated fat intake", "Begin moderate aerobic exercise program"]
                : ["Maintain heart-healthy lifestyle", "Annual cardiovascular screening", "Monitor blood pressure regularly"]
            }
            onDownload={() => downloadReport(`heart-report-${Date.now()}.json`, { disease: "Heart Disease", inputs, result })}
          />
        ) : (
          <Card className="flex h-full items-center justify-center p-8 text-center text-sm text-muted-foreground">
            Submit the form to see prediction results, confidence and medical suggestions.
          </Card>
        )}
      </div>
    </div>
  );
}
