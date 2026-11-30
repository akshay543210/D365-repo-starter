import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { geoContains } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import landData from "world-atlas/land-110m.json";
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  MathUtils,
  Vector3,
  type Group,
} from "three";
import { technologies } from "../catalog";

const radius = 1.85;
const land = feature(
  landData as unknown as Topology,
  landData.objects.land as unknown as GeometryCollection,
);
const axis = new Vector3(1, 0, 0);

function globePoint(lon: number, lat: number, distance = radius) {
  const azimuth = MathUtils.degToRad(lon);
  const elevation = MathUtils.degToRad(lat);
  return new Vector3(
    distance * Math.cos(elevation) * Math.sin(azimuth),
    distance * Math.sin(elevation),
    distance * Math.cos(elevation) * Math.cos(azimuth),
  );
}

function pointGeometry() {
  const points: Vector3[] = [];
  for (let lat = -78; lat <= 84; lat += 1.55) {
    const step = 1.55 / Math.cos(MathUtils.degToRad(lat));
    for (let lon = -180; lon < 180; lon += step) {
      if (geoContains(land, [lon, lat])) points.push(globePoint(lon, lat));
    }
  }
  return new BufferGeometry().setFromPoints(points);
}

function gridGeometry() {
  const points: Vector3[] = [];
  for (let lat = -75; lat <= 75; lat += 15)
    for (let lon = -180; lon < 180; lon += 3)
      points.push(globePoint(lon, lat), globePoint(lon + 3, lat));
  for (let lon = -180; lon < 180; lon += 15)
    for (let lat = -90; lat < 90; lat += 3)
      points.push(globePoint(lon, lat), globePoint(lon, lat + 3));
  return new BufferGeometry().setFromPoints(points);
}

function orbitPoint(angle: number, inclination: number, size = 2.62) {
  return new Vector3(
    size * Math.cos(angle),
    size * Math.sin(angle),
    0,
  ).applyAxisAngle(axis, inclination);
}

function orbitGeometry(inclination: number, size: number) {
  return new BufferGeometry().setFromPoints(
    Array.from({ length: 129 }, (_, index) =>
      orbitPoint((index * Math.PI) / 64, inclination, size),
    ),
  );
}

function Scene({
  active,
  paused,
  badgeLayer,
}: {
  active: number | null;
  paused: boolean;
  badgeLayer: RefObject<HTMLDivElement | null>;
}) {
  const world = useRef<Group>(null);
  const elapsed = useRef(0);
  const cameraTarget = useMemo(() => new Vector3(), []);
  const { size, invalidate } = useThree();
  useEffect(() => {
    invalidate();
  }, [active, paused, invalidate]);
  const landPoints = useMemo(() => pointGeometry(), []);
  const grid = useMemo(() => gridGeometry(), []);
  const rings = useMemo(
    () =>
      [0.35, -0.48, 0.05].map((angle, i) =>
        orbitGeometry(angle, 2.62 + i * 0.12),
      ),
    [],
  );

  useFrame(({ camera }, frameDelta) => {
    const delta = Math.min(frameDelta, 0.05);
    if (!world.current) return;
    if (!paused) elapsed.current += delta;
    const time = elapsed.current;
    const focus =
      active === null
        ? null
        : orbitPoint(
            technologies[active].angle + time * 0.075,
            technologies[active].inclination,
          );
    const fit = Math.max(1, (0.9 * size.height) / size.width);
    cameraTarget.set(
      focus ? focus.x * 0.15 : 0,
      focus ? focus.y * 0.12 : 0,
      (focus ? 7.9 : 9.2) * fit,
    );
    camera.position.lerp(cameraTarget, 1 - Math.exp(-delta * 5));
    if (!paused || camera.position.distanceToSquared(cameraTarget) > 0.00001)
      invalidate();
    camera.updateMatrixWorld();
    world.current.rotation.y = -0.28 + time * 0.14;

    const badges = badgeLayer.current?.children;
    const marginX = Math.min(80, size.width / 4);
    technologies.forEach((tech, index) => {
      const badge = badges?.[index];
      if (!(badge instanceof HTMLElement)) return;
      const position = orbitPoint(tech.angle + time * 0.075, tech.inclination);
      position.project(camera);
      const x = MathUtils.clamp(
        size.width * (0.5 + position.x / 2),
        marginX,
        size.width - marginX,
      );
      const y = MathUtils.clamp(
        size.height * (0.5 - position.y / 2),
        24,
        size.height - 24,
      );
      badge.style.setProperty("--orbit-x", `${x}px`);
      badge.style.setProperty("--orbit-y", `${y}px`);
    });
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 2, 4]} color="#31569d" intensity={3.2} />
      <group rotation={[0, 0, -0.15]}>
        <group ref={world}>
          <mesh>
            <sphereGeometry args={[radius - 0.008, 64, 40]} />
            <meshStandardMaterial
              color="#0a2447"
              metalness={0.2}
              roughness={0.65}
            />
          </mesh>
          <lineSegments geometry={grid}>
            <lineBasicMaterial color="#3c6aa8" transparent opacity={0.35} />
          </lineSegments>
          <points geometry={landPoints}>
            <pointsMaterial
              color="#62c6ff"
              size={0.027}
              transparent
              opacity={0.86}
              blending={AdditiveBlending}
            />
          </points>
        </group>
        <mesh scale={1.045}>
          <sphereGeometry args={[radius, 64, 40]} />
          <shaderMaterial
            transparent
            depthWrite={false}
            blending={AdditiveBlending}
            uniforms={{ glow: { value: new Color("#2e8dff") } }}
            vertexShader={`varying vec3 n; varying vec3 eye;
            void main() {
              vec4 p = modelViewMatrix * vec4(position, 1.0);
              n = normalize(normalMatrix * normal);
              eye = normalize(-p.xyz);
              gl_Position = projectionMatrix * p;
            }`}
            fragmentShader={`uniform vec3 glow; varying vec3 n; varying vec3 eye;
            void main() {
              float rim = pow(1.0 - max(dot(normalize(n), normalize(eye)), 0.0), 3.0);
              gl_FragColor = vec4(glow, rim * 0.75);
            }`}
          />
        </mesh>
      </group>
      {rings.map((geometry, index) => (
        <lineLoop key={index} geometry={geometry}>
          <lineBasicMaterial
            color={index === 1 ? "#5c61a7" : "#4879b2"}
            transparent
            opacity={0.46}
          />
        </lineLoop>
      ))}
      <DataSignals paused={paused} />
    </>
  );
}

function DataSignals({ paused }: { paused: boolean }) {
  const signals = useRef<Group>(null);
  const clock = useRef(0);
  useFrame((_, delta) => {
    if (!paused) clock.current += Math.min(delta, 0.05);
    signals.current?.children.forEach((signal, index) => {
      const progress = ((clock.current + index * 2.4) % 9.6) / 9.6;
      signal.position.copy(
        orbitPoint(
          index * 1.7 + progress,
          index * 0.24 - 0.36,
          1.9 + progress * 1.25,
        ),
      );
      signal.scale.setScalar(Math.sin(progress * Math.PI));
    });
  });
  return (
    <group ref={signals}>
      {[0, 1, 2, 3].map((index) => (
        <mesh key={index}>
          <octahedronGeometry args={[0.055]} />
          <meshBasicMaterial color={index % 2 ? "#6de8cc" : "#89a5ff"} />
        </mesh>
      ))}
    </group>
  );
}

export default function GlobeScene(props: Parameters<typeof Scene>[0]) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.6]}
      frameloop="demand"
      camera={{ position: [0, 0, 9.2], fov: 43 }}
      gl={{ powerPreference: "low-power", alpha: true }}
    >
      <Scene {...props} />
    </Canvas>
  );
}
