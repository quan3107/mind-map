"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  Edit3,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useAppContext } from "@/components/mindmap/app-context";

interface InspectorProps {
  onClose?: () => void;
}

export function Inspector({ onClose }: InspectorProps) {
  const { addChildNode, deleteNode, state, updateNodeLabel } = useAppContext();
  const [editValue, setEditValue] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectedNode = state.selectedNodeId
    ? state.nodes[state.selectedNodeId]
    : null;

  useEffect(() => {
    setIsEditing(false);
  }, [state.selectedNodeId]);

  useEffect(() => {
    if (isEditing) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isEditing]);

  if (!selectedNode) {
    return (
      <div className="flex h-full w-full flex-col border-l border-[#D7D0C3] bg-[#FFFDF8]">
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5C6675]">
            Inspector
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
        <div className="flex flex-1 items-center justify-center px-6">
          <p className="text-center text-[13px] leading-6 text-[#5C6675]">
            Select a node on the mindmap to view details and edit.
          </p>
        </div>
      </div>
    );
  }

  const isRoot = selectedNode.id === "root";

  return (
    <div className="flex h-full w-full flex-col border-l border-[#D7D0C3] bg-[#FFFDF8]">
      <div className="flex items-center justify-between px-4 pb-2 pt-4">
        <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5C6675]">
          Inspector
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

      <div className="flex-1 overflow-y-auto">
        <div className="border-b border-[#D7D0C3] px-4 py-3">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                className="flex-1 rounded-lg border border-[#1F5EFF] bg-white px-3 py-1.5 text-[14px] text-[#1E2430] outline-none"
                onChange={(event) => setEditValue(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && editValue.trim()) {
                    updateNodeLabel(selectedNode.id, editValue.trim());
                    setIsEditing(false);
                  }
                  if (event.key === "Escape") {
                    setIsEditing(false);
                  }
                }}
                value={editValue}
              />
              <button
                className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1F5EFF] text-white transition-colors hover:bg-[#1A50DD]"
                onClick={() => {
                  if (editValue.trim()) {
                    updateNodeLabel(selectedNode.id, editValue.trim());
                  }
                  setIsEditing(false);
                }}
                type="button"
              >
                <Check className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div>
              {isRoot ? (
                <span className="mb-2 inline-flex rounded bg-[#1E2430] px-1.5 py-0.5 text-[10px] font-medium text-white">
                  ROOT
                </span>
              ) : null}
              <p className="text-[16px] font-medium text-[#1E2430]">
                {selectedNode.label}
              </p>
            </div>
          )}
        </div>

        <div className="border-b border-[#D7D0C3] px-4 py-3">
          <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.05em] text-[#5C6675]">
            Summary
          </p>
          <p className="text-[13px] leading-6 text-[#1E2430]">
            {selectedNode.summary}
          </p>
        </div>

        {selectedNode.excerpt ? (
          <div className="border-b border-[#D7D0C3] px-4 py-3">
            <div className="mb-2 flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-[#5C6675]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#5C6675]">
                Source Excerpt
              </p>
            </div>
            <div className="rounded-xl border border-[#D7D0C3] bg-[#F6F4EE] p-3">
              <p className="font-mono text-[13px] italic leading-6 text-[#5C6675]">
                &quot;{selectedNode.excerpt}&quot;
              </p>
            </div>
          </div>
        ) : null}

        <div className="px-4 py-3">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.05em] text-[#5C6675]">
            Actions
          </p>
          <div className="flex flex-col gap-1.5">
            <button
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] transition-colors hover:bg-[#ECE7DB]"
              onClick={() => {
                setEditValue(selectedNode.label);
                setIsEditing(true);
              }}
              type="button"
            >
              <Edit3 className="h-4 w-4 text-[#5C6675]" />
              <span className="text-[#1E2430]">Rename node</span>
            </button>

            <button
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] transition-colors hover:bg-[#ECE7DB]"
              onClick={() => addChildNode(selectedNode.id)}
              type="button"
            >
              <Plus className="h-4 w-4 text-[#5C6675]" />
              <span className="text-[#1E2430]">Add child node</span>
            </button>

            <button
              className={[
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] transition-colors",
                isRoot ? "cursor-not-allowed opacity-40" : "hover:bg-[#B42318]/8",
              ].join(" ")}
              disabled={isRoot}
              onClick={() => {
                if (!isRoot) deleteNode(selectedNode.id);
              }}
              type="button"
            >
              <Trash2
                className={
                  isRoot ? "h-4 w-4 text-[#D7D0C3]" : "h-4 w-4 text-[#B42318]"
                }
              />
              <span className={isRoot ? "text-[#D7D0C3]" : "text-[#B42318]"}>
                Delete node
              </span>
              {isRoot ? (
                <span className="ml-auto text-[11px] text-[#5C6675]">
                  Root can&apos;t be deleted
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
