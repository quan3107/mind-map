"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Circle,
  FileText,
  GitBranch,
  Loader2,
  X,
} from "lucide-react";
import { useAppContext } from "@/components/mindmap/app-context";

type StepStatus = "pending" | "active" | "done";

export function ProcessingScreen() {
  const router = useRouter();
  const { state, resetApp } = useAppContext();
  const [steps, setSteps] = useState<
    { label: string; description: string; status: StepStatus }[]
  >([
    {
      label: "Extracting text",
      description: "Reading and parsing document content",
      status: "active",
    },
    {
      label: "Building structure",
      description: "Identifying key topics and relationships",
      status: "pending",
    },
    {
      label: "Rendering map",
      description: "Generating your interactive mindmap",
      status: "pending",
    },
  ]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!state.fileName) {
      router.replace("/");
      return;
    }

    const stepOne = window.setTimeout(() => {
      setSteps((prev) => [
        { ...prev[0], status: "done" },
        { ...prev[1], status: "active" },
        prev[2],
      ]);
    }, 1400);

    const stepTwo = window.setTimeout(() => {
      setSteps((prev) => [
        prev[0],
        { ...prev[1], status: "done" },
        { ...prev[2], status: "active" },
      ]);
    }, 2800);

    const stepThree = window.setTimeout(() => {
      setSteps((prev) => [
        prev[0],
        prev[1],
        { ...prev[2], status: "done" },
      ]);
    }, 4200);

    const navigateTimer = window.setTimeout(() => {
      router.push("/workspace");
    }, 4800);

    return () => {
      window.clearTimeout(stepOne);
      window.clearTimeout(stepTwo);
      window.clearTimeout(stepThree);
      window.clearTimeout(navigateTimer);
    };
  }, [router, state.fileName]);

  const targetProgress = useMemo(() => {
    if (steps[2].status === "done") return 100;
    if (steps[1].status === "done") return 80;
    if (steps[0].status === "done") return 48;
    return 18;
  }, [steps]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        const delta = targetProgress - prev;
        if (Math.abs(delta) < 0.5) return targetProgress;
        return prev + delta * 0.1;
      });
    }, 40);

    return () => window.clearInterval(interval);
  }, [targetProgress]);

  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E2430]">
            <GitBranch className="h-4 w-4 text-white" />
          </div>
          <span className="text-[18px] font-semibold text-[#1E2430]">
            Mindmap
          </span>
        </div>
      </header>

      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECE7DB]">
              <FileText className="h-5 w-5 text-[#5C6675]" />
            </div>
            <div>
              <p className="text-[14px] font-medium text-[#1E2430]">
                {state.fileName}
              </p>
              <p className="text-[12px] text-[#5C6675]">
                {state.fileType} · {(state.fileSize / 1024).toFixed(0)} KB
              </p>
            </div>
          </div>

          <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-[#ECE7DB]">
            <div
              className="h-full rounded-full bg-[#1F5EFF] transition-[width] duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>

          <div className="rounded-2xl border border-[#D7D0C3] bg-[#FFFDF8] p-6">
            <div className="space-y-5">
              {steps.map((step) => (
                <div key={step.label} className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {step.status === "done" ? (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1D7A46]">
                        <Check className="h-3.5 w-3.5 text-white" />
                      </div>
                    ) : null}
                    {step.status === "active" ? (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E6EEFF]">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1F5EFF]" />
                      </div>
                    ) : null}
                    {step.status === "pending" ? (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#D7D0C3]">
                        <Circle className="h-2 w-2 text-[#D7D0C3]" />
                      </div>
                    ) : null}
                  </div>

                  <div>
                    <p
                      className={
                        step.status === "pending"
                          ? "text-[14px] font-medium text-[#5C6675]"
                          : "text-[14px] font-medium text-[#1E2430]"
                      }
                    >
                      {step.label}
                    </p>
                    <p className="text-[13px] text-[#5C6675]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              className="flex items-center gap-2 rounded-xl px-4 py-2 text-[14px] text-[#5C6675] transition-colors hover:bg-[#ECE7DB] hover:text-[#1E2430]"
              onClick={() => {
                resetApp();
                router.push("/");
              }}
              type="button"
            >
              <X className="h-4 w-4" />
              Cancel
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
