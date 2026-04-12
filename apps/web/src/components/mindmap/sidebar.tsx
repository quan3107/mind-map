"use client";

import { useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  RotateCcw,
  X,
} from "lucide-react";
import { useAppContext } from "@/components/mindmap/app-context";

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const router = useRouter();
  const { resetApp, setSelectedNode, state, toggleCollapse } = useAppContext();

  const formatTime = (value: Date | null) =>
    value
      ? value.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      : "";

  const renderNode = (nodeId: string, depth = 0) => {
    const node = state.nodes[nodeId];
    if (!node) return null;

    const hasChildren = node.children.length > 0;
    const isRoot = nodeId === "root";
    const isSelected = state.selectedNodeId === nodeId;

    return (
      <div key={nodeId}>
        <div
          className={[
            "flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-left transition-colors",
            isSelected
              ? "bg-[#E6EEFF] text-[#1F5EFF]"
              : "text-[#1E2430] hover:bg-[#ECE7DB]",
          ].join(" ")}
          style={{ paddingLeft: `${8 + depth * 16}px` }}
        >
          {hasChildren ? (
            <button
              className="flex h-4 w-4 items-center justify-center"
              onClick={(event) => {
                event.stopPropagation();
                toggleCollapse(nodeId);
              }}
              type="button"
            >
              {node.collapsed ? (
                <ChevronRight className="h-3.5 w-3.5 text-[#5C6675]" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-[#5C6675]" />
              )}
            </button>
          ) : (
            <span className="w-4" />
          )}

          <button
            className="min-w-0 flex-1 truncate text-left text-[13px]"
            onClick={() => setSelectedNode(nodeId)}
            type="button"
          >
            <span className={isRoot ? "font-medium" : undefined}>{node.label}</span>
          </button>
        </div>

        {hasChildren && !node.collapsed ? (
          <div>{node.children.map((childId) => renderNode(childId, depth + 1))}</div>
        ) : null}
      </div>
    );
  };

  return (
    <div className="flex h-full w-full flex-col border-r border-[#D7D0C3] bg-[#FFFDF8]">
      <div className="flex items-center justify-between px-4 pb-2 pt-4">
        <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5C6675]">
          Document
        </span>
        {onClose ? (
          <button
            className="flex h-6 w-6 items-center justify-center rounded-md transition-colors hover:bg-[#ECE7DB] lg:hidden"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4 text-[#5C6675]" />
          </button>
        ) : null}
      </div>

      <div className="border-b border-[#D7D0C3] px-4 pb-4">
        <div className="mt-1 flex items-start gap-3">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#ECE7DB]">
            <FileText className="h-4 w-4 text-[#5C6675]" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-medium text-[#1E2430]">
              {state.fileName}
            </p>
            <div className="mt-0.5 flex items-center gap-2">
              <span className="rounded bg-[#ECE7DB] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#5C6675]">
                {state.fileType}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-[#5C6675]">
                <Clock className="h-3 w-3" />
                {formatTime(state.uploadTimestamp)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-3">
        <p className="mb-2 px-2 text-[11px] font-medium uppercase tracking-[0.05em] text-[#5C6675]">
          Outline
        </p>
        {state.rootId ? renderNode(state.rootId) : null}
      </div>

      <div className="border-t border-[#D7D0C3] px-4 py-3">
        <button
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D7D0C3] px-3 py-2 text-[13px] font-medium text-[#5C6675] transition-colors hover:bg-[#ECE7DB] hover:text-[#1E2430]"
          onClick={() => {
            resetApp();
            router.push("/");
          }}
          type="button"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New Document
        </button>
      </div>
    </div>
  );
}
