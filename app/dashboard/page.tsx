"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import DashboardContent from "@/components/DashboardContent";

export default function Dashboard() {
  const router = useRouter();
  const { hasCompletedQuestionnaire } = useAccessibility();

  useEffect(() => {
    if (!hasCompletedQuestionnaire) {
      router.push("/");
    }
  }, [hasCompletedQuestionnaire, router]);

  if (!hasCompletedQuestionnaire) {
    return null;
  }

  return <DashboardContent />;
}
