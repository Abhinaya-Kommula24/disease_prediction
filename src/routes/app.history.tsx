import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useEffect, useMemo, useState } from "react";
import { deleteRecord, diseaseLabel, loadHistory, type Disease, type PredictionRecord } from "@/lib/predictions";
import { Download, Search, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { FadeIn } from "@/components/motion";
import { downloadReport } from "@/components/PredictionResult";
import { toast } from "sonner";

export const Route = createFileRoute("/app/history")({
  head: () => ({ meta: [{ title: "Prediction History — BioPredict AI" }] }),
  component: HistoryPage,
});

function HistoryPage() {
  const [records, setRecords] = useState<PredictionRecord[]>([]);
  const [disease, setDisease] = useState<Disease | "all">("all");
  const [q, setQ] = useState("");

  useEffect(() => setRecords(loadHistory()), []);

  const filtered = useMemo(() => {
    return records.filter((r) => {
      if (disease !== "all" && r.disease !== disease) return false;
      if (q && !`${r.prediction} ${r.risk} ${diseaseLabel(r.disease)}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [records, disease, q]);

  const handleDelete = (id: string) => {
    setRecords(deleteRecord(id));
    toast.success("Record deleted");
  };

  return (
    <FadeIn>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Prediction History</h1>
          <p className="mt-1 text-muted-foreground">Browse, filter, and download your past predictions.</p>
        </div>

        <Card className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative max-w-xs flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search predictions" className="pl-9" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <Select value={disease} onValueChange={(v) => setDisease(v as Disease | "all")}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All diseases</SelectItem>
                <SelectItem value="diabetes">Diabetes</SelectItem>
                <SelectItem value="heart">Heart Disease</SelectItem>
                <SelectItem value="breast">Breast Cancer</SelectItem>
              </SelectContent>
            </Select>
            <Badge variant="secondary" className="ml-auto">{filtered.length} records</Badge>
          </div>
        </Card>

        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Disease</TableHead>
                  <TableHead>Prediction</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Risk</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 && (
                  <TableRow><TableCell colSpan={6} className="text-center py-10 text-muted-foreground">No records found</TableCell></TableRow>
                )}
                {filtered.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="whitespace-nowrap">{format(new Date(r.date), "MMM d, yyyy HH:mm")}</TableCell>
                    <TableCell>{diseaseLabel(r.disease)}</TableCell>
                    <TableCell>
                      <Badge variant={r.prediction === "Negative" || r.prediction === "Benign" ? "secondary" : "destructive"}>{r.prediction}</Badge>
                    </TableCell>
                    <TableCell>{r.confidence}%</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={
                        r.risk === "High" ? "border-destructive text-destructive" :
                        r.risk === "Moderate" ? "border-warning text-warning" :
                        "border-emerald text-emerald"
                      }>{r.risk}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon"
                        onClick={() => downloadReport(`${r.disease}-${r.id}.json`, r)}>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(r.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </FadeIn>
  );
}
