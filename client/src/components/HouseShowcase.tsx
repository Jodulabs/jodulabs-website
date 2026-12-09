import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export default function HouseShowcase() {
  const host = useRef<HTMLDivElement>(null);
  const controls = useRef<OrbitControls | null>(null);
  const [status, setStatus] = useState("Loading the house…");

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      setStatus("3D preview is unavailable in this browser.");
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e6e8df");
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 500);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    renderer.domElement.setAttribute("aria-hidden", "true");
    element.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xc4c3af, 3));
    const sun = new THREE.DirectionalLight(0xfff5e4, 3.5);
    sun.position.set(-12, 22, 16);
    scene.add(sun);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: "#e6e8df", roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const orbit = new OrbitControls(camera, renderer.domElement);
    controls.current = orbit;
    orbit.enablePan = false;
    orbit.maxPolarAngle = Math.PI / 2.05;

    let stopped = false;
    let modelReady = false;
    const render = () => {
      if (modelReady) renderer.render(scene, camera);
    };
    const resize = () => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      render();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    orbit.addEventListener("change", render);
    resize();

    new GLTFLoader().load(
      "/company/showcase/laterite-house.glb",
      ({ scene: model }) => {
        if (stopped) {
          dispose(model);
          return;
        }
        scene.add(model);
        const bounds = new THREE.Box3().setFromObject(model);
        const center = bounds.getCenter(new THREE.Vector3());
        const size = bounds.getSize(new THREE.Vector3());
        const distance =
          Math.max(size.x, size.z, size.y * 1.5) *
          1.4 *
          Math.max(1, 1.4 / camera.aspect);
        orbit.target.copy(center);
        camera.position.set(
          center.x - distance * 0.65,
          center.y + distance * 0.28,
          center.z - distance
        );
        orbit.minDistance = distance * 0.5;
        orbit.maxDistance = distance * 2;
        orbit.update();
        modelReady = true;
        render();
        setStatus("");
      },
      undefined,
      () => {
        if (!stopped) setStatus("The 3D house model could not load.");
      }
    );

    return () => {
      stopped = true;
      observer.disconnect();
      orbit.removeEventListener("change", render);
      orbit.dispose();
      controls.current = null;
      dispose(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <>
      <div
        className={status ? "house-canvas" : "house-canvas is-ready"}
        ref={host}
      />
      {status ? (
        <p className="model-status" role="status">
          {status}
        </p>
      ) : (
        <div
          className="model-controls"
          aria-label="3D model controls"
          role="group"
        >
          <span>Drag to rotate</span>
          <button
            type="button"
            aria-label="Rotate house left"
            onClick={() => rotate(controls.current, -0.25)}
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Rotate house right"
            onClick={() => rotate(controls.current, 0.25)}
          >
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}

function rotate(orbit: OrbitControls | null, angle: number) {
  if (!orbit) return;
  orbit.object.position
    .sub(orbit.target)
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), angle)
    .add(orbit.target);
  orbit.update();
}

function dispose(object: THREE.Object3D) {
  const textures = new Set<THREE.Texture>();
  object.traverse(child => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    for (const material of Array.isArray(child.material)
      ? child.material
      : [child.material]) {
      for (const value of Object.values(material)) {
        if (value instanceof THREE.Texture) textures.add(value);
      }
      material.dispose();
    }
  });
  textures.forEach(texture => texture.dispose());
}
