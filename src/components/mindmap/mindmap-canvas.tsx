"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useAppContext } from "@/components/mindmap/app-context";

interface NodePosition {
  width: number;
  x: number;
  y: number;
}

interface EdgeDef {
  from: string;
  to: string;
}

export function MindmapCanvas() {
  const { setSelectedNode, state, toggleCollapse } = useAppContext();
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [panStartOffset, setPanStartOffset] = useState({ x: 0, y: 0 });

  const { bounds, edges, positions } = useMemo(() => {
    if (!Object.keys(state.nodes).length) {
      return {
        bounds: { maxX: 800, maxY: 600, minX: 0, minY: 0 },
        edges: [] as EdgeDef[],
        positions: new Map<string, NodePosition>(),
      };
    }

    const nextPositions = new Map<string, NodePosition>();
    const nextEdges: EdgeDef[] = [];

    const getSubtreeWidth = (nodeId: string, depth: number): number => {
      const node = state.nodes[nodeId];
      if (!node) return 0;

      const nodeWidth = depth === 0 ? 220 : 160;
      if (node.collapsed || node.children.length === 0) return nodeWidth;

      const visibleChildren = node.children.filter(
        (childId) => state.nodes[childId],
      );
      const spacing = 32;

      return Math.max(
        nodeWidth,
        visibleChildren.reduce(
          (sum, childId, index) =>
            sum +
            getSubtreeWidth(childId, depth + 1) +
            (index > 0 ? spacing : 0),
          0,
        ),
      );
    };

    const assignPositions = (
      nodeId: string,
      centerX: number,
      y: number,
      depth: number,
    ) => {
      const node = state.nodes[nodeId];
      if (!node) return;

      const nodeWidth = depth === 0 ? 220 : 160;
      nextPositions.set(nodeId, {
        width: nodeWidth,
        x: centerX - nodeWidth / 2,
        y,
      });

      if (node.collapsed || node.children.length === 0) return;

      const visibleChildren = node.children.filter(
        (childId) => state.nodes[childId],
      );
      const verticalSpacing = depth === 0 ? 110 : 90;
      const horizontalSpacing = 32;
      const childWidths = visibleChildren.map((childId) =>
        getSubtreeWidth(childId, depth + 1),
      );
      const totalWidth = childWidths.reduce(
        (sum, width, index) => sum + width + (index > 0 ? horizontalSpacing : 0),
        0,
      );

      let currentX = centerX - totalWidth / 2;

      visibleChildren.forEach((childId, index) => {
        const childCenter = currentX + childWidths[index] / 2;
        assignPositions(childId, childCenter, y + verticalSpacing, depth + 1);
        nextEdges.push({ from: nodeId, to: childId });
        currentX += childWidths[index] + horizontalSpacing;
      });
    };

    assignPositions("root", 500, 60, 0);

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    nextPositions.forEach((position) => {
      minX = Math.min(minX, position.x);
      minY = Math.min(minY, position.y);
      maxX = Math.max(maxX, position.x + position.width);
      maxY = Math.max(maxY, position.y + 50);
    });

    return {
      bounds: {
        minX: minX - 40,
        minY: minY - 20,
        maxX: maxX + 40,
        maxY: maxY + 60,
      },
      edges: nextEdges,
      positions: nextPositions,
    };
  }, [state.nodes]);

  const fitView = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const contentWidth = bounds.maxX - bounds.minX;
    const contentHeight = bounds.maxY - bounds.minY;
    if (contentWidth <= 0 || contentHeight <= 0) return;

    const scaleX = rect.width / contentWidth;
    const scaleY = rect.height / contentHeight;
    const nextZoom = Math.min(scaleX, scaleY, 1.2) * 0.85;
    const centerX = (bounds.minX + bounds.maxX) / 2;
    const centerY = (bounds.minY + bounds.maxY) / 2;

    setZoom(nextZoom);
    setPan({
      x: rect.width / 2 - centerX * nextZoom,
      y: rect.height / 2 - centerY * nextZoom,
    });
  }, [bounds]);

  useEffect(() => {
    fitView();
  }, [fitView]);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none overflow-hidden bg-[#F6F4EE]"
      onClick={(event) => {
        if (!(event.target as HTMLElement).closest("[data-node]")) {
          setSelectedNode(null);
        }
      }}
      onMouseDown={(event) => {
        if ((event.target as HTMLElement).closest("[data-node]")) return;
        setIsPanning(true);
        setPanStart({ x: event.clientX, y: event.clientY });
        setPanStartOffset(pan);
      }}
      onMouseLeave={() => setIsPanning(false)}
      onMouseMove={(event) => {
        if (!isPanning) return;
        setPan({
          x: panStartOffset.x + (event.clientX - panStart.x),
          y: panStartOffset.y + (event.clientY - panStart.y),
        });
      }}
      onMouseUp={() => setIsPanning(false)}
      onWheel={(event) => {
        event.preventDefault();

        const nextZoom = Math.max(
          0.2,
          Math.min(3, zoom * (event.deltaY > 0 ? 0.9 : 1.1)),
        );
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        setPan({
          x: mouseX - (mouseX - pan.x) * (nextZoom / zoom),
          y: mouseY - (mouseY - pan.y) * (nextZoom / zoom),
        });
        setZoom(nextZoom);
      }}
      style={{ cursor: isPanning ? "grabbing" : "grab" }}
    >
      <svg className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <pattern
            height={24 * zoom}
            id="dot-grid"
            patternUnits="userSpaceOnUse"
            width={24 * zoom}
            x={pan.x % (24 * zoom)}
            y={pan.y % (24 * zoom)}
          >
            <circle cx={1} cy={1} fill="#D7D0C3" opacity="0.5" r={1} />
          </pattern>
        </defs>
        <rect fill="url(#dot-grid)" height="100%" width="100%" />
      </svg>

      <div
        style={{
          left: 0,
          position: "absolute",
          top: 0,
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: "0 0",
        }}
      >
        <svg
          className="pointer-events-none absolute left-0 top-0"
          style={{
            height: bounds.maxY + 100,
            overflow: "visible",
            width: bounds.maxX + 100,
          }}
        >
          {edges.map((edge) => {
            const fromPosition = positions.get(edge.from);
            const toPosition = positions.get(edge.to);
            if (!fromPosition || !toPosition) return null;

            const x1 = fromPosition.x + fromPosition.width / 2;
            const y1 = fromPosition.y + 44;
            const x2 = toPosition.x + toPosition.width / 2;
            const y2 = toPosition.y;
            const midY = (y1 + y2) / 2;

            return (
              <path
                key={`${edge.from}-${edge.to}`}
                d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                fill="none"
                stroke="#D7D0C3"
                strokeWidth={2}
              />
            );
          })}
        </svg>

        {Array.from(positions.entries()).map(([nodeId, position]) => {
          const node = state.nodes[nodeId];
          if (!node) return null;

          const isRoot = nodeId === "root";
          const isSelected = state.selectedNodeId === nodeId;
          const hasChildren = node.children.length > 0;

          return (
            <div
              key={nodeId}
              className={[
                "absolute flex cursor-pointer items-center justify-center gap-1.5 text-center transition-all duration-150",
                isRoot
                  ? isSelected
                    ? "rounded-2xl bg-[#1F5EFF] text-white shadow-[0_0_0_3px_#E6EEFF]"
                    : "rounded-2xl bg-[#1E2430] text-white hover:shadow-[0_2px_8px_rgba(30,36,48,0.25)]"
                  : isSelected
                    ? "rounded-xl border-2 border-[#1F5EFF] bg-[#E6EEFF] text-[#1F5EFF] shadow-[0_0_0_2px_#E6EEFF]"
                    : "rounded-xl border border-[#D7D0C3] bg-white text-[#1E2430] hover:border-[#1F5EFF]/40 hover:shadow-[0_2px_6px_rgba(0,0,0,0.06)]",
              ].join(" ")}
              data-node
              onClick={(event) => {
                event.stopPropagation();
                setSelectedNode(nodeId);
              }}
              style={{
                fontSize: isRoot ? "15px" : "14px",
                fontWeight: isRoot ? 600 : 500,
                left: position.x,
                padding: isRoot ? "12px 20px" : "10px 16px",
                top: position.y,
                whiteSpace: "nowrap",
                width: position.width,
              }}
            >
              {hasChildren ? (
                <button
                  className={
                    isRoot
                      ? "opacity-70 transition-opacity hover:opacity-100"
                      : "text-[#5C6675] transition-colors hover:text-[#1E2430]"
                  }
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleCollapse(nodeId);
                  }}
                  type="button"
                >
                  {node.collapsed ? (
                    <ChevronRight className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              ) : null}
              <span className="truncate">{node.label}</span>
              {node.collapsed && node.children.length > 0 ? (
                <span
                  className={[
                    "ml-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium",
                    isRoot
                      ? "bg-white/20 text-white/80"
                      : isSelected
                        ? "bg-[#1F5EFF]/10 text-[#1F5EFF]"
                        : "bg-[#ECE7DB] text-[#5C6675]",
                  ].join(" ")}
                >
                  {node.children.length}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-4 left-4 overflow-hidden rounded-xl border border-[#D7D0C3] bg-[#FFFDF8] shadow-sm">
        <div className="flex flex-col">
          <button
            className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-[#ECE7DB]"
            onClick={() => setZoom((value) => Math.min(3, value * 1.2))}
            title="Zoom in"
            type="button"
          >
            <ZoomIn className="h-4 w-4 text-[#5C6675]" />
          </button>
          <div className="h-px bg-[#D7D0C3]" />
          <button
            className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-[#ECE7DB]"
            onClick={() => setZoom((value) => Math.max(0.2, value * 0.8))}
            title="Zoom out"
            type="button"
          >
            <ZoomOut className="h-4 w-4 text-[#5C6675]" />
          </button>
          <div className="h-px bg-[#D7D0C3]" />
          <button
            className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-[#ECE7DB]"
            onClick={fitView}
            title="Fit to view"
            type="button"
          >
            <Maximize2 className="h-4 w-4 text-[#5C6675]" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 right-4">
        <span className="rounded-lg border border-[#D7D0C3] bg-[#FFFDF8] px-2 py-1 font-mono text-[11px] text-[#5C6675]">
          {Math.round(zoom * 100)}%
        </span>
      </div>
    </div>
  );
}
