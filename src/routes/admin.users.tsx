import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FadeIn } from "@/components/motion";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: "Users — Admin" }] }),
  component: AdminUsers,
});

const seed = [
  { name: "Dr. Sarah Chen", email: "sarah@medlab.edu", role: "admin", status: "active", joined: "2024-01-15" },
  { name: "Mark Patel", email: "mark@uci.edu", role: "user", status: "active", joined: "2024-03-02" },
  { name: "Dr. Liu Wei", email: "liu.wei@hospital.org", role: "user", status: "active", joined: "2024-04-21" },
  { name: "Jane Doe", email: "jane@uni.edu", role: "user", status: "inactive", joined: "2024-05-14" },
  { name: "Dr. Carlos Vega", email: "vega@clinic.cl", role: "user", status: "active", joined: "2024-06-09" },
];

function AdminUsers() {
  const [q, setQ] = useState("");
  const rows = seed.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <FadeIn>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Users</h1>
            <p className="text-muted-foreground">Manage platform users and access.</p>
          </div>
          <div className="relative w-72 max-w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search users" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>

        <Card className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((u) => (
                <TableRow key={u.email}>
                  <TableCell className="flex items-center gap-2">
                    <Avatar className="h-8 w-8"><AvatarFallback className="bg-primary text-primary-foreground text-xs">{u.name[0]}</AvatarFallback></Avatar>
                    <span className="font-medium">{u.name}</span>
                  </TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell><Badge variant={u.role === "admin" ? "default" : "secondary"}>{u.role}</Badge></TableCell>
                  <TableCell><Badge variant="outline" className={u.status === "active" ? "border-emerald text-emerald" : "border-muted-foreground text-muted-foreground"}>{u.status}</Badge></TableCell>
                  <TableCell>{u.joined}</TableCell>
                  <TableCell className="text-right"><Button variant="ghost" size="sm">Edit</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </FadeIn>
  );
}
