"use client";

import { Toaster } from "sonner";
import { AppProvider } from "@/components/mindmap/app-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#FFFDF8",
            border: "1px solid #D7D0C3",
            color: "#1E2430",
            fontFamily: "var(--font-ibm-plex-sans), sans-serif",
          },
        }}
      />
    </AppProvider>
  );
}
