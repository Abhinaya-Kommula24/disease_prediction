import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FadeIn } from "@/components/motion";
import { useEffect, useState } from "react";
import { diseaseLabel, loadHistory, type PredictionRecord } from "@/lib/predictions";
import { format } from "date-fns";

export const Route = createFileRoute("/admin/predictions")({
  head: () => ({ meta: [{ title: "Predictions — Admin" }] }),
  component: AdminPredictions,
});

function AdminPredictions() {
  const [records, setRecords] = useState<PredictionRecord[]>([]);
  useEffect(() => setRecords(loadHistory()), []);

  return (
    <FadeIn>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">All Predictions</h1>
          <p className="text-muted-foreground">Full log across all users.</p>
        </div>
        <Card className="p-0">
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
              {records.length === 0 && (
                <TableRow><TableCell colSpan={5} className="text-center py-10 text-muted-foreground">No predictions logged</TableCell></TableRow>
              )}
              {records.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{format(new Date(r.date), "MMM d, yyyy HH:mm")}</TableCell>
                  <TableCell>{diseaseLabel(r.disease)}</TableCell>
                  <TableCell><Badge variant={r.prediction === "Negative" || r.prediction === "Benign" ? "secondary" : "destructive"}>{r.prediction}</Badge></TableCell>
                  <TableCell>{r.confidence}%</TableCell>
                  <TableCell><Badge variant="outline">{r.risk}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </FadeIn>
  );
}
