"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.replace("/login-page");
      } else {
        setUser(data.user);
      }
    });
  }, []);

  if (!user) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-semibold">Welcome, {user.email}</h1>

      <Button
        onClick={async () => {
          await supabase.auth.signOut();
          router.push("/login-page");
        }}
      >
        Log Out
      </Button>
    </div>
  );
}
