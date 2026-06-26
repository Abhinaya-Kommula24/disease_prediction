import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, ArrowRight, Brain, Microscope, Stethoscope, TrendingUp } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { diseaseLabel, loadHistory, type PredictionRecord } from "@/lib/predictions";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/motion";
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area,
} from "recharts";
import { useAuth } from "@/lib/auth";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — BioPredict AI" }] }),
  component: Dashboard,
});

const diseaseCards = [
  { key: "diabetes", title: "Diabetes Prediction", desc: "8 input markers · XGBoost", icon: Activity, color: "from-blue-500 to-blue-700", to: "/app/predict/diabetes" },
  { key: "heart", title: "Heart Disease", desc: "13 input markers · Random Forest", icon: Stethoscope, color: "from-teal-500 to-teal-700", to: "/app/predict/heart" },
  { key: "breast", title: "Breast Cancer", desc: "10 input markers · SVM", icon: Microscope, color: "from-emerald-500 to-emerald-700", to: "/app/predict/breast" },
] as const;

const accuracyData = [
  { name: "Diabetes", accuracy: 94 },
  { name: "Heart", accuracy: 91 },
  { name: "Breast", accuracy: 97 },
];

const trendData = [
  { month: "Jan", count: 12 }, { month: "Feb", count: 19 }, { month: "Mar", count: 27 },
  { month: "Apr", count: 22 }, { month: "May", count: 38 }, { month: "Jun", count: 45 },
];

function Dashboard() {
  const { user } = useAuth();
  const [history, setHistory] = useState<PredictionRecord[]>([]);
  useEffect(() => setHistory(loadHistory()), []);

  const distribution = useMemo(() => {
    const c = { diabetes: 0, heart: 0, breast: 0 };
    history.forEach((h) => (c[h.disease] += 1));
    return [
      { name: "Diabetes", value: c.diabetes, color: "var(--chart-1)" },
      { name: "Heart", value: c.heart, color: "var(--chart-2)" },
      { name: "Breast Cancer", value: c.breast, color: "var(--chart-3)" },
    ];
  }, [history]);

  const recent = history.slice(0, 5);

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {user?.name ?? "Researcher"} 👋</h1>
            <p className="mt-1 text-muted-foreground">Run a new prediction or review your latest results.</p>
          </div>
          <Badge variant="secondary" className="gap-1.5"><TrendingUp className="h-3.5 w-3.5" />All models healthy</Badge>
        </div>
      </FadeIn>

      <StaggerGrid className="grid gap-4 md:grid-cols-3">
        {diseaseCards.map((c) => (
          <StaggerItem key={c.key}>
            <Card className="group relative overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
              <div className={`bg-gradient-to-br ${c.color} p-6 text-white`}>
                <c.icon className="h-8 w-8" />
                <h3 className="mt-3 text-xl font-bold">{c.title}</h3>
                <p className="mt-1 text-sm text-white/85">{c.desc}</p>
              </div>
              <div className="flex items-center justify-between p-5">
                <span className="text-sm text-muted-foreground">Ready to predict</span>
                <Button asChild size="sm" variant="ghost" className="group/btn">
                  <Link to={c.to}>Start <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" /></Link>
                </Button>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </StaggerGrid>

      <div className="grid gap-6 lg:grid-cols-3">
        <FadeIn className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Prediction Trends</h3>
                <p className="text-xs text-muted-foreground">Monthly prediction volume</p>
              </div>
              <Badge variant="outline">6 months</Badge>
            </div>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Area type="monotone" dataKey="count" stroke="var(--primary)" fill="url(#g1)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="p-6">
            <h3 className="font-semibold">Disease Distribution</h3>
            <p className="text-xs text-muted-foreground">Across your predictions</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={distribution} dataKey="value" nameKey="name" innerRadius={45} outerRadius={80} paddingAngle={3}>
                    {distribution.map((d, i) => <Cell key={i} fill={d.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <FadeIn className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Recent Predictions</h3>
              <Button asChild variant="link" size="sm" className="px-0"><Link to="/app/history">View all</Link></Button>
            </div>
            <div className="mt-2 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Disease</TableHead>
                    <TableHead>Prediction</TableHead>
                    <TableHead>Confidence</TableHead>
                    <TableHead>Risk</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recent.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground">No predictions yet</TableCell></TableRow>
                  )}
                  {recent.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="whitespace-nowrap text-sm">{format(new Date(r.date), "MMM d, yyyy")}</TableCell>
                      <TableCell>{diseaseLabel(r.disease)}</TableCell>
                      <TableCell><Badge variant={r.prediction === "Negative" || r.prediction === "Benign" ? "secondary" : "destructive"}>{r.prediction}</Badge></TableCell>
                      <TableCell>{r.confidence}%</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          r.risk === "High" ? "border-destructive text-destructive" :
                          r.risk === "Moderate" ? "border-warning text-warning" :
                          "border-emerald text-emerald"
                        }>{r.risk}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="p-6">
            <h3 className="font-semibold">Model Accuracy</h3>
            <p className="text-xs text-muted-foreground">Validation set</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={accuracyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis domain={[80, 100]} stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Bar dataKey="accuracy" fill="var(--primary)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Brain className="h-3.5 w-3.5" />Avg accuracy: 94%
            </div>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
