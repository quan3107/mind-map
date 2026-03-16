"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Braces, GitBranch, Upload, X } from "lucide-react";
import { useAppContext } from "@/components/mindmap/app-context";

const SUPPORTED_TYPES: Record<string, string> = {
  "application/pdf": "PDF",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "DOCX",
  "text/plain": "TXT",
  "text/markdown": "MD",
};

const SUPPORTED_EXTENSIONS = [".pdf", ".docx", ".txt", ".md"];
const MAX_SIZE = 10 * 1024 * 1024;

export function UploadScreen() {
  const router = useRouter();
  const { setFile } = useAppContext();
  const [error, setError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = useCallback((file: File) => {
    const extension = `.${file.name.split(".").pop()?.toLowerCase()}`;
    const isSupported =
      SUPPORTED_TYPES[file.type] || SUPPORTED_EXTENSIONS.includes(extension);

    if (!isSupported) {
      return `Unsupported file type "${extension}". Please upload a PDF, DOCX, TXT, or MD file.`;
    }

    if (file.size > MAX_SIZE) {
      return `File is too large (${(file.size / 1024 / 1024).toFixed(1)} MB). Maximum size is 10 MB.`;
    }

    return null;
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      const validationError = validateFile(file);

      if (validationError) {
        setError(validationError);
        return;
      }

      setError(null);
      setFile(
        file.name,
        file.name.split(".").pop()?.toUpperCase() || "",
        file.size,
      );
      router.push("/processing");
    },
    [router, setFile, validateFile],
  );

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
        <div className="w-full max-w-lg">
          <div className="mb-8 text-center">
            <h1 className="mb-3 text-[32px] font-semibold leading-[1.15] text-[#1E2430]">
              Turn documents into
              <br />
              structured mindmaps
            </h1>
            <p className="text-[16px] leading-7 text-[#5C6675]">
              Upload a document and get an editable, visual mindmap in seconds.
              <br />
              Understand structure at a glance.
            </p>
          </div>

          <div
            className={[
              "rounded-[24px] border-2 border-dashed transition-all duration-200",
              isDragOver
                ? "border-[#1F5EFF] bg-[#E6EEFF]"
                : "border-[#D7D0C3] bg-[#FFFDF8] hover:border-[#1F5EFF]/40",
            ].join(" ")}
            onDragLeave={(event) => {
              event.preventDefault();
              setIsDragOver(false);
            }}
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragOver(true);
            }}
            onDrop={(event) => {
              event.preventDefault();
              setIsDragOver(false);
              const file = event.dataTransfer.files[0];
              if (file) handleFile(file);
            }}
          >
            <div className="flex flex-col items-center px-6 py-12">
              <div
                className={[
                  "mb-4 flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-200",
                  isDragOver
                    ? "bg-[#1F5EFF] -translate-y-1 scale-105"
                    : "bg-[#ECE7DB]",
                ].join(" ")}
              >
                <Upload
                  className={
                    isDragOver ? "h-6 w-6 text-white" : "h-6 w-6 text-[#5C6675]"
                  }
                />
              </div>

              <p className="mb-1 text-[16px] font-medium text-[#1E2430]">
                {isDragOver
                  ? "Drop your file here"
                  : "Drag and drop your document"}
              </p>
              <p className="mb-5 text-[14px] text-[#5C6675]">
                or browse from your computer
              </p>

              <button
                className="rounded-xl bg-[#1F5EFF] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1A50DD]"
                onClick={() => fileInputRef.current?.click()}
                type="button"
              >
                Browse file
              </button>

              <input
                ref={fileInputRef}
                accept=".pdf,.docx,.txt,.md"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) handleFile(file);
                }}
                type="file"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            {["PDF", "DOCX", "TXT", "MD"].map((type) => (
              <span
                key={type}
                className="rounded-lg bg-[#ECE7DB] px-2.5 py-1 font-mono text-[12px] font-medium text-[#5C6675]"
              >
                .{type.toLowerCase()}
              </span>
            ))}
            <span className="ml-1 text-[12px] text-[#5C6675]">up to 10 MB</span>
          </div>

          {error ? (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#B42318]/20 bg-[#B42318]/8 p-4">
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#B42318]" />
              <div className="flex-1">
                <p className="text-[14px] font-medium text-[#B42318]">
                  Upload failed
                </p>
                <p className="mt-0.5 text-[13px] text-[#B42318]/80">{error}</p>
              </div>
              <button
                className="text-[#B42318]/60 transition-colors hover:text-[#B42318]"
                onClick={() => setError(null)}
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : null}

          <div className="mt-8 rounded-xl border border-[#D7D0C3] bg-[#FFFDF8] p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#E6EEFF]">
                <Braces className="h-4 w-4 text-[#1F5EFF]" />
              </div>
              <div>
                <p className="text-[14px] font-medium text-[#1E2430]">
                  What you&apos;ll get
                </p>
                <p className="mt-0.5 text-[13px] leading-5 text-[#5C6675]">
                  A structured mindmap with key topics, summaries, and source
                  excerpts ready to edit, explore, and export.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-[12px] text-[#5C6675]">
            Your document is processed in-session and never stored. No account
            needed.
          </p>
        </div>
      </main>
    </div>
  );
}
