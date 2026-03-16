"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Download,
  FileJson,
  GitBranch,
  Image as ImageIcon,
  Menu,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import { useAppContext } from "@/components/mindmap/app-context";

interface TopBarProps {
  onToggleInspector?: () => void;
  onToggleSidebar?: () => void;
}

export function TopBar({ onToggleInspector, onToggleSidebar }: TopBarProps) {
  const router = useRouter();
  const { resetApp, state } = useAppContext();
  const [showExportMenu, setShowExportMenu] = useState(false);

  const closeMenu = () => setShowExportMenu(false);

  const handleExportJson = () => {
    const fileName = state.fileName.replace(/\.[^.]+$/, "") || "mindmap";
    const payload = JSON.stringify(state.nodes, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${fileName}-mindmap.json`;
    link.click();
    URL.revokeObjectURL(url);

    closeMenu();
    toast.success("Mindmap exported as JSON", {
      description: "The file has been downloaded to your device.",
    });
  };

  return (
    <div className="flex h-14 flex-shrink-0 items-center justify-between border-b border-[#D7D0C3] bg-[#FFFDF8] px-4">
      <div className="flex items-center gap-3">
        <button
          className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors hover:bg-[#ECE7DB] lg:hidden"
          onClick={onToggleSidebar}
          type="button"
        >
          <Menu className="h-4 w-4 text-[#5C6675]" />
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1E2430]">
            <GitBranch className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="hidden text-[15px] font-semibold text-[#1E2430] sm:inline">
            Mindmap
          </span>
        </div>

        <div className="mx-1 hidden h-5 w-px bg-[#D7D0C3] sm:block" />
        <span className="hidden max-w-[200px] truncate text-[13px] text-[#5C6675] sm:inline">
          {state.fileName}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <button
            className="flex items-center gap-1.5 rounded-lg bg-[#1F5EFF] px-3 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1A50DD]"
            onClick={() => setShowExportMenu((current) => !current)}
            type="button"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Export</span>
            <ChevronDown className="h-3 w-3" />
          </button>

          {showExportMenu ? (
            <>
              <button
                aria-label="Close export menu"
                className="fixed inset-0 z-40 cursor-default"
                onClick={closeMenu}
                type="button"
              />
              <div className="absolute right-0 top-full z-50 mt-1 w-48 overflow-hidden rounded-xl border border-[#D7D0C3] bg-[#FFFDF8] py-1 shadow-lg">
                <button
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] transition-colors hover:bg-[#ECE7DB]"
                  onClick={() => {
                    closeMenu();
                    toast.message("PNG export is UI-only right now", {
                      description:
                        "The control is ported; image export will be wired next.",
                    });
                  }}
                  type="button"
                >
                  <ImageIcon className="h-4 w-4 text-[#5C6675]" />
                  <span className="text-[#1E2430]">Export as PNG</span>
                </button>
                <button
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] transition-colors hover:bg-[#ECE7DB]"
                  onClick={handleExportJson}
                  type="button"
                >
                  <FileJson className="h-4 w-4 text-[#5C6675]" />
                  <span className="text-[#1E2430]">Export as JSON</span>
                </button>
              </div>
            </>
          ) : null}
        </div>

        <button
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#5C6675] transition-colors hover:bg-[#ECE7DB] hover:text-[#1E2430]"
          onClick={() => {
            resetApp();
            router.push("/");
          }}
          type="button"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        <button
          className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors hover:bg-[#ECE7DB] lg:hidden"
          onClick={onToggleInspector}
          type="button"
        >
          <Menu className="h-4 w-4 text-[#5C6675]" />
        </button>
      </div>
    </div>
  );
}
