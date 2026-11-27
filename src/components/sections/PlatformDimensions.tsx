'use client';

import { useEffect, useRef } from 'react';
import type * as Three from 'three';
import type { WebGLRenderer } from 'three';

import { GRAPH_NODES, GROUP_META, type GraphGroup } from '@/data/architecture-graph';

/** Request path, bottom layer first: entry, services, transport, data. */
const LAYER_ORDER = ['edge', 'service', 'data', 'ai'] as const satisfies readonly GraphGroup[];

const LAYERS = LAYER_ORDER.map((group) => ({
  group,
  meta: GROUP_META[group],
  systems: GRAPH_NODES.filter((node) => node.group === group),
}));

/**
 * Group colours re-read for a coffee ground. The paper-ground swatches are too
 * dark to separate from espresso, so each layer takes a lighter weight of the
 * same hue: cream, chilli, clay and mustard.
 */
const GROUND_COLOR: Readonly<Record<GraphGroup, string>> = {
  edge: '#e7d3be',
  service: '#e0475a',
  data: '#c9a58b',
  ai: '#e8b84b',
};

/** Distance at which the stack fits a wide canvas; narrow ones pull further back. */
const BASE_DISTANCE = 9.6;

interface PlatformScene {
  /** One frame, for reduced motion and for resizes while paused. */
  readonly draw: () => void;
  readonly start: () => void;
  readonly stop: () => void;
  readonly dispose: () => void;
}

/**
 * Builds the exploded stack and owns its renderer, listeners and frame loop.
 *
 * Kept outside the component so the effect stays a reader: it decides *when* the
 * scene may exist and run, this function decides what the scene is.
 */
function createPlatformScene(THREE: typeof Three, host: HTMLDivElement): PlatformScene | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return null;
  }

  const FOV = 36;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  const viewDirection = new THREE.Vector3(5.6, 4.4, 6.8).normalize();

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 2.4));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(8, 12, 6);
  scene.add(keyLight);

  const stack = new THREE.Group();
  scene.add(stack);

  const planeGeometry = new THREE.PlaneGeometry(6.6, 4.4);
  planeGeometry.rotateX(-Math.PI / 2);
  const edgeGeometry = new THREE.EdgesGeometry(planeGeometry);
  const nodeGeometry = new THREE.SphereGeometry(0.115, 14, 14);
  const planeColor = new THREE.Color(0xf6efe6);
  const disposables: { dispose: () => void }[] = [planeGeometry, edgeGeometry, nodeGeometry];

  const planes = LAYERS.map((layer, layerIndex) => {
    const accent = new THREE.Color(GROUND_COLOR[layer.group]);
    const plane = new THREE.Group();
    plane.position.y = (layerIndex - 1.5) * 0.86;

    const surfaceMaterial = new THREE.MeshBasicMaterial({
      color: planeColor,
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.65,
    });
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: accent });
    disposables.push(surfaceMaterial, edgeMaterial, nodeMaterial);

    plane.add(new THREE.Mesh(planeGeometry, surfaceMaterial));
    plane.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));

    const columns = 3;
    layer.systems.forEach((system, index) => {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.set(
        ((index % columns) - (columns - 1) / 2) * 1.8,
        0.07,
        Math.floor(index / columns) * 1.3 - 0.65,
      );
      node.name = system.id;
      plane.add(node);
    });

    stack.add(plane);
    return plane;
  });

  const pointer = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  let scrollProgress = 0;
  let spin = -0.6;
  let frame = 0;

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;

    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    /* The stack is roughly twice as wide as it is tall, so a narrow canvas needs
       the camera further back or the outer planes are cropped. */
    const tangent = Math.tan((FOV * Math.PI) / 360);
    const distance = Math.max(BASE_DISTANCE, 4.4 / (tangent * camera.aspect));
    camera.position.copy(viewDirection).multiplyScalar(distance);
    camera.lookAt(0, 0, 0);
  };

  const measureScroll = () => {
    const rect = host.getBoundingClientRect();
    const travel = window.innerHeight + rect.height;
    scrollProgress = Math.min(Math.max((window.innerHeight - rect.top) / travel, 0), 1);
  };

  const draw = () => {
    stack.rotation.y = spin + pointer.x * 0.26;
    stack.rotation.x = -0.03 + pointer.y * 0.1;
    /* Scrolling spreads the planes apart before they settle again, which is what
       makes the stack read as layers rather than a list. */
    planes.forEach((plane, index) => {
      plane.position.y = (index - 1.5) * (0.86 + scrollProgress * 0.34);
    });
    renderer.render(scene, camera);
  };

  const tick = () => {
    pointer.x += (target.x - pointer.x) * 0.06;
    pointer.y += (target.y - pointer.y) * 0.06;
    spin += 0.0016;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const start = () => {
    if (frame) return;
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const onPointerMove = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    target.x = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
    target.y = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
  };

  const onPointerLeave = () => {
    target.x = 0;
    target.y = 0;
  };

  const resizeObserver = new ResizeObserver(() => {
    resize();
    draw();
  });

  resizeObserver.observe(host);
  window.addEventListener('scroll', measureScroll, { passive: true });
  host.addEventListener('pointermove', onPointerMove);
  host.addEventListener('pointerleave', onPointerLeave);

  resize();
  measureScroll();
  draw();

  return {
    draw,
    start,
    stop,
    dispose: () => {
      stop();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', measureScroll);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      for (const item of disposables) item.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

/**
 * The platform as an exploded stack of four planes.
 *
 * Each resume system is a point on the plane of the layer it belongs to, so the
 * diagram reads as a section through the architecture rather than a graph of
 * wiring. It sits on the same espresso ground as the hero and the contact band,
 * which is what lets the plane edges and the systems read as light rather than
 * as pastel shapes.
 *
 * Nothing is fetched or animated until the figure is within a screen of the
 * viewport, and the render loop is cancelled when it leaves again: on a phone
 * the canvas is below the fold and costs neither a byte nor a frame until it is
 * scrolled to. The scene is decorative and `aria-hidden`; the index underneath
 * is the real content, so a missing WebGL context takes nothing away.
 */
export function PlatformDimensions() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let disposed = false;
    let loading = false;
    let visible = false;
    let platform: PlatformScene | null = null;

    const show = () => {
      if (!platform) return;
      if (reducedMotion) platform.draw();
      else platform.start();
    };

    const load = () => {
      if (loading || platform) return;
      loading = true;

      void (async () => {
        const THREE = await import('three');
        if (disposed) return;

        const created = createPlatformScene(THREE, host);
        if (!created) {
          loading = false;
          return;
        }
        if (disposed) {
          created.dispose();
          return;
        }

        platform = created;
        loading = false;
        if (visible) show();
      })();
    };

    /* A margin, not the exact edge: the scene is ready before it is fully on
       screen, and the loop only stops once it is genuinely away. */
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);

        if (!visible) {
          platform?.stop();
          return;
        }
        if (!platform) {
          load();
          return;
        }
        show();
      },
      { rootMargin: '240px 0px', threshold: 0 },
    );

    observer.observe(host);

    return () => {
      disposed = true;
      observer.disconnect();
      platform?.dispose();
    };
  }, []);

  return (
    <figure className="bg-espresso border-paper/15 text-paper relative mt-10 w-full overflow-hidden rounded-xs border">
      <div className="border-paper/15 flex items-baseline justify-between gap-4 border-b px-4 pb-4 sm:px-6">
        <span className="eyebrow text-clay">Platform dimensions</span>
        <span className="meta text-clay shrink-0 tabular-nums">
          {GRAPH_NODES.length} systems · {LAYER_ORDER.length} layers
        </span>
      </div>

      <div
        ref={hostRef}
        aria-hidden="true"
        className="mx-auto h-[17rem] w-full max-w-[42rem] sm:h-[23rem]"
        style={{ touchAction: 'pan-y' }}
      />

      <figcaption className="border-paper/15 border-t px-4 py-4 sm:px-6">
        <ol className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
          {LAYERS.map((layer, index) => (
            <li key={layer.group} className="flex items-baseline gap-3">
              <span className="text-mustard font-mono text-[0.625rem] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <p className="font-display flex items-baseline gap-2 text-sm font-bold tracking-[-0.02em]">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: GROUND_COLOR[layer.group] }}
                  />
                  {layer.meta.label}
                </p>
                <p className="meta text-clay mt-1 leading-relaxed">
                  {layer.systems.map((system) => system.label).join(' · ')}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="meta text-clay mt-4">
          01 receives the request, 04 holds the data — move to tilt, scroll to separate the layers.
        </p>
      </figcaption>
    </figure>
  );
}
