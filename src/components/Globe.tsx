import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ArrowRight, Globe2, Pause, Play, X } from "lucide-react";
import { Link } from "react-router-dom";
import { technologies } from "../catalog";

const GlobeScene = lazy(() => import("./GlobeScene"));
const staticSceneQuery = "(prefers-reduced-motion: reduce), (max-width: 640px)";
const subscribe = (onChange: () => void) => {
  const media = matchMedia(staticSceneQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

function supportsWebGL() {
  try {
    const context = document.createElement("canvas").getContext("webgl2");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function Globe() {
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [supported] = useState(supportsWebGL);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const layer = useRef<HTMLDivElement>(null);
  const staticPreferred = useSyncExternalStore(
    subscribe,
    () => matchMedia(staticSceneQuery).matches,
  );
  const animated = supported && !staticPreferred && !failed;
  const active = hovered ?? selected;
  const technology = active === null ? null : technologies[active];

  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = scene.current;
    const markFailed = () => setFailed(true);
    container?.addEventListener("webglcontextlost", markFailed, true);
    return () =>
      container?.removeEventListener("webglcontextlost", markFailed, true);
  }, []);

  return (
    <div className="globe-region" aria-label="Technology explorer">
      <div className="globe-stage">
        <div className="star-field" aria-hidden="true" />
        <div
          className={`static-globe ${animated && loaded ? "static-hidden" : ""}`}
          aria-hidden="true"
        >
          <div className="static-sphere" />
          <div className="static-orbit" />
          <div className="static-orbit static-orbit-reverse" />
        </div>
        <div className="scene-canvas" ref={scene}>
          {animated && (
            <SceneBoundary onError={() => setFailed(true)}>
              <Suspense fallback={null}>
                <SceneReady onReady={setLoaded} />
                <GlobeScene
                  active={selected}
                  paused={paused || hovered !== null}
                  badgeLayer={layer}
                />
              </Suspense>
            </SceneBoundary>
          )}
        </div>
        <div
          className={`orbit-labels ${animated && loaded ? "live-orbit" : ""}`}
          ref={layer}
        >
          {technologies.map(({ name, color, icon: Icon }, index) => (
            <button
              key={name}
              type="button"
              className="orbit-badge"
              style={{ "--technology-color": color } as CSSProperties}
              aria-pressed={selected === index}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(index);
              }}
              onPointerLeave={() => setHovered(null)}
              onClick={() => {
                setHovered(null);
                setSelected(selected === index ? null : index);
              }}
            >
              <Icon size={15} aria-hidden="true" />
              {name}
            </button>
          ))}
        </div>
        <div className="scene-controls">
          <span>
            <span className="status-dot" />
            {animated && loaded ? "3D globe" : "Static globe"}
          </span>
          {animated && loaded && (
            <button
              className="icon-button"
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Resume globe motion" : "Pause globe motion"}
            >
              {paused ? (
                <Play size={16} aria-hidden="true" />
              ) : (
                <Pause size={16} aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
      <div className="technology-details" aria-live="polite">
        {technology ? (
          <>
            <div>
              <strong>{technology.name}</strong>
              <p>{technology.description}</p>
            </div>
            <Link
              className="text-link"
              to={technology.path}
              aria-label={`Open ${technology.name} workspace`}
            >
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
            {selected !== null && (
              <button
                className="icon-button"
                aria-label="Clear technology selection"
                onClick={() => {
                  setSelected(null);
                  setHovered(null);
                }}
              >
                <X size={17} aria-hidden="true" />
              </button>
            )}
          </>
        ) : (
          <>
            <Globe2 size={18} aria-hidden="true" />
            <p>Select a technology to explore its workspace.</p>
          </>
        )}
      </div>
    </div>
  );
}

function SceneReady({ onReady }: { onReady: (ready: boolean) => void }) {
  useEffect(() => {
    onReady(true);
    return () => onReady(false);
  }, [onReady]);
  return null;
}
