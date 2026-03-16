"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cloneMockNodes } from "@/components/mindmap/mock-data";
import type { AppState } from "@/components/mindmap/types";

interface AppContextType {
  state: AppState;
  setFile: (name: string, type: string, size: number) => void;
  setSelectedNode: (id: string | null) => void;
  updateNodeLabel: (id: string, label: string) => void;
  addChildNode: (parentId: string) => void;
  deleteNode: (id: string) => void;
  toggleCollapse: (id: string) => void;
  resetApp: () => void;
}

const initialState: AppState = {
  fileName: "",
  fileType: "",
  fileSize: 0,
  uploadTimestamp: null,
  nodes: {},
  rootId: "root",
  selectedNodeId: null,
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  const setFile = useCallback((name: string, type: string, size: number) => {
    setState((prev) => ({
      ...prev,
      fileName: name,
      fileType: type,
      fileSize: size,
      uploadTimestamp: new Date(),
      nodes: cloneMockNodes(),
      selectedNodeId: null,
    }));
  }, []);

  const setSelectedNode = useCallback((id: string | null) => {
    setState((prev) => ({ ...prev, selectedNodeId: id }));
  }, []);

  const updateNodeLabel = useCallback((id: string, label: string) => {
    setState((prev) => ({
      ...prev,
      nodes: {
        ...prev.nodes,
        [id]: { ...prev.nodes[id], label },
      },
    }));
  }, []);

  const addChildNode = useCallback((parentId: string) => {
    const newId = `node-${Date.now()}`;

    setState((prev) => ({
      ...prev,
      nodes: {
        ...prev.nodes,
        [parentId]: {
          ...prev.nodes[parentId],
          children: [...prev.nodes[parentId].children, newId],
        },
        [newId]: {
          id: newId,
          label: "New Node",
          summary: "Add a summary for this node.",
          excerpt: "",
          children: [],
          parentId,
          collapsed: false,
        },
      },
      selectedNodeId: newId,
    }));
  }, []);

  const deleteNode = useCallback((id: string) => {
    if (id === "root") return;

    setState((prev) => {
      const node = prev.nodes[id];

      if (!node?.parentId) {
        return prev;
      }

      const nextNodes = { ...prev.nodes };
      const removeDescendants = (nodeId: string) => {
        const current = nextNodes[nodeId];
        if (!current) return;
        current.children.forEach(removeDescendants);
        delete nextNodes[nodeId];
      };

      nextNodes[node.parentId] = {
        ...nextNodes[node.parentId],
        children: nextNodes[node.parentId].children.filter(
          (childId) => childId !== id,
        ),
      };

      removeDescendants(id);

      return {
        ...prev,
        nodes: nextNodes,
        selectedNodeId: prev.selectedNodeId === id ? null : prev.selectedNodeId,
      };
    });
  }, []);

  const toggleCollapse = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      nodes: {
        ...prev.nodes,
        [id]: {
          ...prev.nodes[id],
          collapsed: !prev.nodes[id].collapsed,
        },
      },
    }));
  }, []);

  const resetApp = useCallback(() => {
    setState(initialState);
  }, []);

  const value = useMemo<AppContextType>(
    () => ({
      state,
      setFile,
      setSelectedNode,
      updateNodeLabel,
      addChildNode,
      deleteNode,
      toggleCollapse,
      resetApp,
    }),
    [
      addChildNode,
      deleteNode,
      resetApp,
      setFile,
      setSelectedNode,
      state,
      toggleCollapse,
      updateNodeLabel,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }

  return context;
}
