"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/components/mindmap/app-context";
import { Inspector } from "@/components/mindmap/inspector";
import { MindmapCanvas } from "@/components/mindmap/mindmap-canvas";
import { Sidebar } from "@/components/mindmap/sidebar";
import { TopBar } from "@/components/mindmap/top-bar";

export function Workspace() {
  const router = useRouter();
  const { state } = useAppContext();
  const [showInspector, setShowInspector] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    if (!state.fileName) {
      router.replace("/");
    }
  }, [router, state.fileName]);

  useEffect(() => {
    if (state.selectedNodeId && window.innerWidth < 1024) {
      setShowInspector(true);
    }
  }, [state.selectedNodeId]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <TopBar
        onToggleInspector={() => setShowInspector((current) => !current)}
        onToggleSidebar={() => setShowSidebar((current) => !current)}
      />

      <div className="relative flex flex-1 overflow-hidden">
        <div className="hidden w-64 flex-shrink-0 lg:block">
          <Sidebar />
        </div>

        {showSidebar ? (
          <>
            <button
              aria-label="Close sidebar"
              className="fixed inset-0 z-40 bg-black/20 lg:hidden"
              onClick={() => setShowSidebar(false)}
              type="button"
            />
            <div className="fixed inset-y-0 left-0 z-50 w-[280px] translate-x-0 transition-transform duration-200 lg:hidden">
              <Sidebar onClose={() => setShowSidebar(false)} />
            </div>
          </>
        ) : null}

        <div className="min-w-0 flex-1">
          <MindmapCanvas />
        </div>

        <div className="hidden w-72 flex-shrink-0 lg:block">
          <Inspector />
        </div>

        {showInspector ? (
          <>
            <button
              aria-label="Close inspector"
              className="fixed inset-0 z-40 bg-black/20 lg:hidden"
              onClick={() => setShowInspector(false)}
              type="button"
            />
            <div className="fixed inset-y-0 right-0 z-50 w-[300px] translate-x-0 transition-transform duration-200 lg:hidden">
              <Inspector onClose={() => setShowInspector(false)} />
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
