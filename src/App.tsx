import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { modules } from "./catalog";
import { ActionLink } from "./components/ui";
import { Landing } from "./pages/Landing";
import { Workspace } from "./pages/Workspace";

export function App() {
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem("verse-theme") === "light";
    } catch {
      return false;
    }
  });
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    try {
      localStorage.setItem("verse-theme", light ? "light" : "dark");
    } catch {
      /* Theme remains available for this session. */
    }
  }, [light]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [pathname]);

  const theme = { light, toggle: () => setLight((current) => !current) };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Routes>
        <Route path="/" element={<Landing theme={theme} />} />
        <Route element={<Workspace theme={theme} />}>
          {modules.map(({ path }) => (
            <Route key={path} path={path} />
          ))}
        </Route>
        <Route
          path="*"
          element={
            <main className="missing-page" id="main-content" tabIndex={-1}>
              <h1>Page unavailable</h1>
              <ActionLink to="/dashboard">Open dashboard</ActionLink>
            </main>
          }
        />
      </Routes>
    </>
  );
}
