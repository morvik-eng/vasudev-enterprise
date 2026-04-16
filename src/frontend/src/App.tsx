import { RouterProvider, createRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import SplashScreen from "./components/SplashScreen";
import { routeTree } from "./routeTree";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  const [splashDone, setSplashDone] = useState(() => {
    return sessionStorage.getItem("ve_splash_shown") === "true";
  });

  useEffect(() => {
    if (splashDone) return;
  }, [splashDone]);

  function handleSplashComplete() {
    sessionStorage.setItem("ve_splash_shown", "true");
    setSplashDone(true);
  }

  return (
    <>
      {!splashDone && <SplashScreen onComplete={handleSplashComplete} />}
      <div
        style={{
          opacity: splashDone ? 1 : 0,
          transition: "opacity 0.6s ease",
          pointerEvents: splashDone ? "all" : "none",
        }}
      >
        <RouterProvider router={router} />
      </div>
    </>
  );
}
