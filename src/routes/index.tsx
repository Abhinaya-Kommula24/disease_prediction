import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, Brain, FileText, ShieldCheck, Zap, History, Database, Github, ArrowRight, CheckCircle2, FlaskConical, Stethoscope, Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/motion";
import { motion } from "framer-motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BioPredict AI — AI-Powered Disease Prediction Platform" },
      { name: "description", content: "Predict Diabetes, Heart Disease, and Breast Cancer using Machine Learning. Fast, accurate, research-grade predictions." },
      { property: "og:title", content: "BioPredict AI" },
      { property: "og:description", content: "AI-powered platform for medical disease prediction." },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Brain, title: "Machine Learning Prediction", desc: "State-of-the-art XGBoost, Random Forest and SVM models trained on validated medical datasets." },
  { icon: ShieldCheck, title: "Secure Authentication", desc: "JWT-based auth, encrypted sessions, and HIPAA-aligned data handling for clinical research." },
  { icon: Zap, title: "Fast Prediction", desc: "Sub-second inference with optimized serving. Run hundreds of predictions per minute." },
  { icon: FileText, title: "Medical Reports", desc: "Generate clinician-ready PDF reports with confidence intervals and recommendations." },
  { icon: Database, title: "Research Dashboard", desc: "Visualize model performance, confusion matrices, ROC curves, and dataset analytics." },
  { icon: History, title: "Prediction History", desc: "Track every prediction over time. Filter, export, and audit your full research log." },
];

const stats = [
  { value: "3", label: "Disease Models", icon: Stethoscope },
  { value: "1600+", label: "Patient Records", icon: Database },
  { value: "95%", label: "Prediction Accuracy", icon: CheckCircle2 },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a href="#features" className="text-muted-foreground hover:text-foreground">Features</a>
            <a href="#stats" className="text-muted-foreground hover:text-foreground">Stats</a>
            <a href="#about" className="text-muted-foreground hover:text-foreground">About</a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm"><Link to="/auth/login">Sign in</Link></Button>
            <Button asChild size="sm" className="gradient-brand text-white border-0 hover:opacity-90">
              <Link to="/auth/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute top-20 right-1/4 h-96 w-96 rounded-full bg-teal/30 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald/20 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:py-28 lg:grid-cols-2">
          <FadeIn>
            <Badge variant="secondary" className="mb-6 gap-1.5 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
              Powered by Machine Learning
            </Badge>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              AI-Powered{" "}
              <span className="text-gradient-brand">Disease Prediction</span>{" "}
              Platform
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Predict <span className="font-semibold text-foreground">Diabetes</span>, <span className="font-semibold text-foreground">Heart Disease</span>, and <span className="font-semibold text-foreground">Breast Cancer</span> using state-of-the-art Machine Learning models trained on validated medical datasets.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="gradient-brand text-white border-0 hover:opacity-90 shadow-lg shadow-primary/25">
                <Link to="/auth/register">Get Started <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline"><a href="#features">Learn More</a></Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald" /> No credit card</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald" /> Research-grade</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald" /> Free for academia</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <HeroIllustration />
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="border-y bg-muted/30 py-12">
        <div className="mx-auto grid max-w-5xl gap-4 px-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.08}>
              <Card className="glass p-6 text-center">
                <s.icon className="mx-auto h-7 w-7 text-primary" />
                <div className="mt-3 text-4xl font-bold text-gradient-brand">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-24">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-4">Features</Badge>
            <h2 className="text-3xl font-bold sm:text-4xl">Everything you need for clinical ML research</h2>
            <p className="mt-4 text-muted-foreground">From data ingestion to predictions to publication-ready reports.</p>
          </div>
        </FadeIn>

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <Card className="group h-full p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
                <div className="grid h-12 w-12 place-items-center rounded-xl gradient-brand text-white shadow-md transition-transform group-hover:scale-110">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Disease cards */}
      <section className="border-t bg-muted/20 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="outline" className="mb-4">Prediction Models</Badge>
              <h2 className="text-3xl font-bold sm:text-4xl">Three powerful models</h2>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { name: "Diabetes", algo: "XGBoost", icon: Activity, color: "from-blue-500 to-blue-700", to: "/app/predict/diabetes" },
              { name: "Heart Disease", algo: "Random Forest", icon: Stethoscope, color: "from-teal-500 to-teal-700", to: "/app/predict/heart" },
              { name: "Breast Cancer", algo: "SVM", icon: Microscope, color: "from-emerald-500 to-emerald-700", to: "/app/predict/breast" },
            ].map((d, i) => (
              <FadeIn key={d.name} delay={i * 0.1}>
                <Card className="overflow-hidden p-0">
                  <div className={`bg-gradient-to-br ${d.color} p-6 text-white`}>
                    <d.icon className="h-8 w-8" />
                    <h3 className="mt-3 text-xl font-bold">{d.name}</h3>
                    <p className="text-sm text-white/80">{d.algo}</p>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground">Trained on validated medical datasets with high accuracy and interpretability.</p>
                    <Button asChild variant="link" className="mt-2 px-0">
                      <Link to={d.to}>Try prediction <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
                    </Button>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <Card className="gradient-brand overflow-hidden border-0 p-10 text-center text-white">
          <FlaskConical className="mx-auto h-10 w-10" />
          <h2 className="mt-4 text-3xl font-bold">Start predicting in seconds</h2>
          <p className="mx-auto mt-2 max-w-xl text-white/90">Join researchers and clinicians using BioPredict AI for fast, reliable disease risk prediction.</p>
          <Button asChild size="lg" variant="secondary" className="mt-6">
            <Link to="/auth/register">Create free account <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t bg-muted/30 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
          <Logo />
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground">About</a>
            <a href="mailto:hello@biopredict.ai" className="hover:text-foreground">Contact</a>
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-foreground">
              <Github className="h-4 w-4" /> GitHub
            </a>
          </nav>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} BioPredict AI</p>
        </div>
      </footer>
    </div>
  );
}

function HeroIllustration() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-0 rounded-3xl gradient-brand opacity-20 blur-2xl" />
      <Card className="glass relative h-full overflow-hidden p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
            <div className="h-2.5 w-2.5 rounded-full bg-warning/60" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald/60" />
          </div>
          <Badge variant="secondary" className="gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />Live</Badge>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="mt-5 rounded-xl border bg-card p-4"
        >
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Diabetes Prediction</span>
            <Badge className="bg-emerald text-emerald-foreground border-0">Healthy</Badge>
          </div>
          <div className="mt-3 flex items-end justify-between">
            <div className="text-3xl font-bold text-gradient-brand">92%</div>
            <div className="text-xs text-muted-foreground">Confidence</div>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
            <motion.div initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1.2, delay: 0.5 }} className="h-full gradient-brand" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="mt-3 grid grid-cols-2 gap-3"
        >
          {[
            { label: "Heart", value: 81, tag: "Moderate", color: "bg-warning" },
            { label: "Breast", value: 95, tag: "Benign", color: "bg-emerald" },
          ].map((m) => (
            <div key={m.label} className="rounded-xl border bg-card p-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{m.label}</span>
                <span className={`inline-block h-1.5 w-1.5 rounded-full ${m.color}`} />
              </div>
              <div className="mt-1 text-xl font-bold">{m.value}%</div>
              <div className="text-[10px] text-muted-foreground">{m.tag}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="mt-4 flex items-center gap-3 rounded-xl border bg-card p-3"
        >
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <Brain className="h-4 w-4" />
          </div>
          <div className="flex-1 text-xs">
            <div className="font-medium">XGBoost · Random Forest · SVM</div>
            <div className="text-muted-foreground">Trained on 1600+ patient records</div>
          </div>
        </motion.div>
      </Card>
    </div>
  );
}
