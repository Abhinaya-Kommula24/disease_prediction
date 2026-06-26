import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FadeIn } from "@/components/motion";
import { Upload, Trash2, Database } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/datasets")({
  head: () => ({ meta: [{ title: "Datasets — Admin" }] }),
  component: AdminDatasets,
});

type Dataset = { name: string; rows: number; columns: number; uploaded: string };

const initial: Dataset[] = [
  { name: "Diabetes.csv", rows: 768, columns: 9, uploaded: "2024-08-04" },
  { name: "Heart.csv", rows: 303, columns: 14, uploaded: "2024-08-12" },
  { name: "BreastCancer.csv", rows: 569, columns: 31, uploaded: "2024-09-01" },
];

function AdminDatasets() {
  const [items, setItems] = useState(initial);
  const inputRef = useRef<HTMLInputElement>(null);

  const onFile = (f: File | undefined) => {
    if (!f) return;
    setItems((cur) => [...cur, { name: f.name, rows: Math.floor(Math.random() * 800 + 100), columns: Math.floor(Math.random() * 25 + 5), uploaded: new Date().toISOString().slice(0, 10) }]);
    toast.success(`${f.name} uploaded`);
  };

  return (
    <FadeIn>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Datasets</h1>
            <p className="text-muted-foreground">Upload and manage training datasets.</p>
          </div>
          <Button onClick={() => inputRef.current?.click()} className="gradient-brand text-white border-0"><Upload className="mr-2 h-4 w-4" />Upload CSV</Button>
          <input ref={inputRef} type="file" accept=".csv" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        </div>

        <Card className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Rows</TableHead>
                <TableHead>Columns</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((d) => (
                <TableRow key={d.name}>
                  <TableCell className="flex items-center gap-2 font-medium"><Database className="h-4 w-4 text-primary" />{d.name}</TableCell>
                  <TableCell>{d.rows.toLocaleString()}</TableCell>
                  <TableCell>{d.columns}</TableCell>
                  <TableCell>{d.uploaded}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => { setItems((cur) => cur.filter((x) => x.name !== d.name)); toast.success("Removed"); }}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </FadeIn>
  );
}
