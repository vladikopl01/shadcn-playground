import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "./components/ui/sonner.tsx";

// biome-ignore lint/style/noNonNullAssertion: <>
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <Toaster
      closeButton
      duration={Infinity}
      toastOptions={{
        classNames: { toast: "group group-[.toaster]:pointer-events-auto" },
      }}
    />
  </StrictMode>,
);
