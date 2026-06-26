export type Disease = "diabetes" | "heart" | "breast";

export type PredictionRecord = {
  id: string;
  date: string;
  disease: Disease;
  prediction: string; // "Positive" | "Negative" | "Benign" | "Malignant"
  confidence: number; // 0-100
  risk: "Low" | "Moderate" | "High";
  inputs: Record<string, number | string>;
};

const KEY = "biopredict.history";

export function loadHistory(): PredictionRecord[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  // seed
  const seed: PredictionRecord[] = [
    { id: "1", date: new Date(Date.now() - 86400000 * 2).toISOString(), disease: "diabetes", prediction: "Negative", confidence: 92, risk: "Low", inputs: {} },
    { id: "2", date: new Date(Date.now() - 86400000 * 5).toISOString(), disease: "heart", prediction: "Positive", confidence: 81, risk: "High", inputs: {} },
    { id: "3", date: new Date(Date.now() - 86400000 * 7).toISOString(), disease: "breast", prediction: "Benign", confidence: 95, risk: "Low", inputs: {} },
    { id: "4", date: new Date(Date.now() - 86400000 * 12).toISOString(), disease: "diabetes", prediction: "Positive", confidence: 76, risk: "Moderate", inputs: {} },
  ];
  localStorage.setItem(KEY, JSON.stringify(seed));
  return seed;
}

export function saveHistory(items: PredictionRecord[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function addRecord(r: PredictionRecord) {
  const all = loadHistory();
  const next = [r, ...all];
  saveHistory(next);
  return next;
}

export function deleteRecord(id: string) {
  const next = loadHistory().filter((r) => r.id !== id);
  saveHistory(next);
  return next;
}

// Mock prediction logic (deterministic-ish based on inputs)
export function predictDiabetes(d: {
  pregnancies: number; glucose: number; bloodPressure: number; skinThickness: number;
  insulin: number; bmi: number; pedigree: number; age: number;
}): { prediction: "Positive" | "Negative"; confidence: number; risk: "Low" | "Moderate" | "High" } {
  let score = 0;
  if (d.glucose > 140) score += 35;
  else if (d.glucose > 110) score += 18;
  if (d.bmi > 30) score += 20;
  else if (d.bmi > 25) score += 10;
  if (d.age > 45) score += 15;
  if (d.insulin > 200) score += 10;
  if (d.pedigree > 0.6) score += 12;
  if (d.bloodPressure > 90) score += 8;
  score = Math.min(99, Math.max(5, score + 5));
  const prediction = score >= 50 ? "Positive" : "Negative";
  const conf = prediction === "Positive" ? score : 100 - score;
  const risk = score > 70 ? "High" : score > 40 ? "Moderate" : "Low";
  return { prediction, confidence: Math.round(conf), risk };
}

export function predictHeart(d: {
  age: number; gender: number; cp: number; trestbps: number; chol: number; fbs: number;
  restecg: number; thalach: number; exang: number; oldpeak: number; slope: number; ca: number; thal: number;
}): { prediction: "Positive" | "Negative"; confidence: number; risk: "Low" | "Moderate" | "High" } {
  let score = 10;
  if (d.age > 55) score += 18;
  if (d.chol > 240) score += 14;
  if (d.trestbps > 140) score += 12;
  if (d.cp >= 2) score += 15;
  if (d.exang === 1) score += 12;
  if (d.oldpeak > 2) score += 14;
  if (d.ca >= 1) score += 10;
  if (d.thal >= 2) score += 8;
  score = Math.min(99, score);
  const prediction = score >= 50 ? "Positive" : "Negative";
  const conf = prediction === "Positive" ? score : 100 - score;
  const risk = score > 70 ? "High" : score > 40 ? "Moderate" : "Low";
  return { prediction, confidence: Math.round(conf), risk };
}

export function predictBreast(d: {
  radius: number; texture: number; perimeter: number; area: number; smoothness: number;
  compactness: number; concavity: number; concavePoints: number; symmetry: number; fractal: number;
}): { prediction: "Benign" | "Malignant"; confidence: number; risk: "Low" | "Moderate" | "High" } {
  let score = 0;
  if (d.radius > 17) score += 25;
  if (d.perimeter > 110) score += 18;
  if (d.area > 900) score += 18;
  if (d.concavity > 0.15) score += 15;
  if (d.concavePoints > 0.08) score += 14;
  if (d.compactness > 0.18) score += 10;
  score = Math.min(99, Math.max(3, score));
  const prediction = score >= 50 ? "Malignant" : "Benign";
  const conf = prediction === "Malignant" ? score : 100 - score;
  const risk = score > 70 ? "High" : score > 40 ? "Moderate" : "Low";
  return { prediction, confidence: Math.round(conf), risk };
}

export function diseaseLabel(d: Disease) {
  return d === "diabetes" ? "Diabetes" : d === "heart" ? "Heart Disease" : "Breast Cancer";
}
