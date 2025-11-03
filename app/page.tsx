"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import AccessibilityQuestionnaire from "@/components/AccessibilityQuestionnaire";

export default function Home() {
  const router = useRouter();
  const { settings, hasCompletedQuestionnaire } = useAccessibility();

  useEffect(() => {
    if (hasCompletedQuestionnaire) {
      router.push("/dashboard");
    }
  }, [hasCompletedQuestionnaire, router]);

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <AccessibilityQuestionnaire />
      </div>
    </main>
  );
}
