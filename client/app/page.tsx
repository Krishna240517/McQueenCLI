"use client";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";
import { router } from "better-auth/api";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function Home() {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  if (isPending) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Spinner />
      </div>
    )
  }

  if(!data?.session && !data?.user) {
    router.push("/sign-in");
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Button>Click Me</Button>
    </div>
  );
}
