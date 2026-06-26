import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Brain, TrendingUp, Users } from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/motion";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard — BioPredict AI" }] }),
  component: AdminDash,
});

const widgets = [
  { label: "Users", value: "1,284", icon: Users, delta: "+12%" },
  { label: "Predictions Today", value: "342", icon: Activity, delta: "+18%" },
  { label: "Model Accuracy", value: "94.2%", icon: Brain, delta: "+0.4%" },
  { label: "Active Sessions", value: "87", icon: TrendingUp, delta: "+6%" },
];

const lineData = [
  { d: "Mon", v: 120 }, { d: "Tue", v: 180 }, { d: "Wed", v: 150 },
  { d: "Thu", v: 220 }, { d: "Fri", v: 280 }, { d: "Sat", v: 190 }, { d: "Sun", v: 240 },
];

const barData = [
  { name: "Diabetes", value: 482 }, { name: "Heart", value: 391 }, { name: "Breast", value: 411 },
];

const activities = [
  { who: "Dr. Chen", what: "ran a Diabetes prediction", when: "2 min ago" },
  { who: "Admin", what: "uploaded Heart.csv", when: "14 min ago" },
  { who: "Dr. Park", what: "trained Heart Disease model", when: "1 h ago" },
  { who: "M. Patel", what: "registered a new account", when: "2 h ago" },
];

function AdminDash() {
  return (
    <div className="space-y-6">
      <FadeIn>
        <h1 className="text-2xl font-bold">Overview</h1>
        <p className="text-muted-foreground">Platform health and activity at a glance.</p>
      </FadeIn>

      <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {widgets.map((w) => (
          <StaggerItem key={w.label}>
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><w.icon className="h-5 w-5" /></div>
                <Badge variant="secondary" className="text-emerald">{w.delta}</Badge>
              </div>
              <div className="mt-4 text-2xl font-bold">{w.value}</div>
              <div className="text-xs text-muted-foreground">{w.label}</div>
            </Card>
          </StaggerItem>
        ))}
      </StaggerGrid>

      <div className="grid gap-6 lg:grid-cols-3">
        <FadeIn className="lg:col-span-2">
          <Card className="p-6">
            <h3 className="font-semibold">Predictions this week</h3>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Line type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>
        <FadeIn delay={0.1}>
          <Card className="p-6">
            <h3 className="font-semibold">Predictions by model</h3>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Bar dataKey="value" fill="var(--teal)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>
      </div>

      <FadeIn>
        <Card className="p-6">
          <h3 className="font-semibold">Latest Activities</h3>
          <ul className="mt-4 divide-y">
            {activities.map((a, i) => (
              <li key={i} className="flex items-center justify-between py-3 text-sm">
                <span><span className="font-medium">{a.who}</span> {a.what}</span>
                <span className="text-xs text-muted-foreground">{a.when}</span>
              </li>
            ))}
          </ul>
        </Card>
      </FadeIn>
    </div>
  );
}
