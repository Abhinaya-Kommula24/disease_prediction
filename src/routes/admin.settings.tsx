import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FadeIn } from "@/components/motion";
import { useTheme } from "@/lib/theme";
import { toast } from "sonner";
import { CheckCircle2, Database } from "lucide-react";

export const Route = createFileRoute("/admin/settings")({
  head: () => ({ meta: [{ title: "Settings — Admin" }] }),
  component: Settings,
});

function Settings() {
  const { theme, setTheme } = useTheme();

  return (
    <FadeIn>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Platform preferences and API configuration.</p>
        </div>

        <Card className="space-y-4 p-6">
          <h3 className="font-semibold">Appearance</h3>
          <div className="flex items-center justify-between">
            <div>
              <Label>Dark mode</Label>
              <p className="text-xs text-muted-foreground">Toggle the global theme.</p>
            </div>
            <Switch checked={theme === "dark"} onCheckedChange={(c) => setTheme(c ? "dark" : "light")} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Language</Label>
              <p className="text-xs text-muted-foreground">Interface language.</p>
            </div>
            <Select defaultValue="en">
              <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        <Card className="space-y-4 p-6">
          <h3 className="font-semibold">Notifications</h3>
          <div className="flex items-center justify-between">
            <div><Label>Email reports</Label><p className="text-xs text-muted-foreground">Weekly model performance digest.</p></div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div><Label>System alerts</Label><p className="text-xs text-muted-foreground">Failure & retraining alerts.</p></div>
            <Switch defaultChecked />
          </div>
        </Card>

        <Card className="space-y-4 p-6">
          <h3 className="font-semibold">API Configuration</h3>
          <div className="space-y-1.5">
            <Label>FastAPI base URL</Label>
            <Input defaultValue="https://api.biopredict.local/v1" />
          </div>
          <div className="space-y-1.5">
            <Label>API token</Label>
            <Input type="password" defaultValue="bp_live_••••••••••••" />
          </div>
          <div className="flex items-center justify-between rounded-lg border bg-muted/30 p-3">
            <div className="flex items-center gap-2 text-sm"><Database className="h-4 w-4 text-primary" /> Database status</div>
            <Badge variant="outline" className="border-emerald text-emerald gap-1.5"><CheckCircle2 className="h-3 w-3" />Connected</Badge>
          </div>
          <Button onClick={() => toast.success("Settings saved")} className="gradient-brand text-white border-0">Save Settings</Button>
        </Card>
      </div>
    </FadeIn>
  );
}
