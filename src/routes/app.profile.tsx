import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/lib/auth";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FadeIn } from "@/components/motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/app/profile")({
  head: () => ({ meta: [{ title: "Profile — BioPredict AI" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { register, handleSubmit } = useForm({
    defaultValues: { name: user?.name ?? "", email: user?.email ?? "", institution: user?.institution ?? "", role: user?.role ?? "user" },
  });
  const pw = useForm<{ current: string; next: string; confirm: string }>();

  return (
    <FadeIn>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="mt-1 text-muted-foreground">Manage your personal info and credentials.</p>
        </div>

        <Card className="flex items-center gap-4 p-6">
          <Avatar className="h-20 w-20">
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl">{user?.name?.[0]?.toUpperCase() ?? "U"}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="text-xl font-semibold">{user?.name}</div>
            <div className="text-sm text-muted-foreground">{user?.email}</div>
            <div className="mt-2 text-xs text-muted-foreground">{user?.institution} · {user?.role}</div>
          </div>
        </Card>

        <Tabs defaultValue="profile">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="p-6">
              <form onSubmit={handleSubmit((d) => { updateUser(d); toast.success("Profile updated"); })} className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5"><Label>Name</Label><Input {...register("name")} /></div>
                <div className="space-y-1.5"><Label>Email</Label><Input type="email" {...register("email")} /></div>
                <div className="space-y-1.5"><Label>Institution</Label><Input {...register("institution")} /></div>
                <div className="space-y-1.5"><Label>Role</Label><Input {...register("role")} disabled /></div>
                <Button type="submit" className="sm:col-span-2 gradient-brand text-white border-0">Update Profile</Button>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="password">
            <Card className="p-6">
              <form onSubmit={pw.handleSubmit(() => { toast.success("Password updated"); pw.reset(); })} className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 sm:col-span-2"><Label>Current password</Label><Input type="password" {...pw.register("current", { required: true })} /></div>
                <div className="space-y-1.5"><Label>New password</Label><Input type="password" {...pw.register("next", { required: true })} /></div>
                <div className="space-y-1.5"><Label>Confirm new</Label><Input type="password" {...pw.register("confirm", { required: true })} /></div>
                <Button type="submit" className="sm:col-span-2 gradient-brand text-white border-0">Change Password</Button>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </FadeIn>
  );
}
