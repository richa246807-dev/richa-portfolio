import { useEffect, useRef } from "react";
import * as THREE from "three";

type Props = { imageUrl: string };

export default function ParticlePortrait({ imageUrl }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = host.current;
    if (!container) return;

    let frame = 0;
    let disposed = false;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const pointer = new THREE.Vector2(0, 0);
    const targetRotation = new THREE.Vector2(0, 0);
    let points: THREE.Points | undefined;
    let geometry: THREE.BufferGeometry | undefined;
    let material: THREE.PointsMaterial | undefined;

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(imageUrl, (texture) => {
      if (disposed) { texture.dispose(); return; }
      const image = texture.image as HTMLImageElement;
      const canvas = document.createElement("canvas");
      const width = 150;
      const height = Math.max(150, Math.round(width * image.height / image.width));
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(image, 0, 0, width, height);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      const positions: number[] = [];
      const colors: number[] = [];
      const originals: number[] = [];
      const randoms: number[] = [];
      const step = 2;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          const alpha = pixels[index + 3];
          const brightness = (pixels[index] + pixels[index + 1] + pixels[index + 2]) / 3;
          if (alpha < 100 || brightness > 248) continue;
          const px = (x / width - 0.5) * 4.7;
          const py = (0.5 - y / height) * 4.7 * height / width;
          const pz = (128 - brightness) / 128 * 0.25;
          positions.push(px, py, pz);
          originals.push(px, py, pz);
          const color = new THREE.Color();
          color.setRGB(
            Math.min(1, pixels[index] / 255 * 0.35 + 0.12),
            Math.min(1, pixels[index + 1] / 255 * 0.55 + 0.35),
            Math.min(1, pixels[index + 2] / 255 * 0.8 + 0.2)
          );
          colors.push(color.r, color.g, color.b);
          randoms.push(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1);
        }
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute("aOriginal", new THREE.Float32BufferAttribute(originals, 3));
      geometry.setAttribute("aRandom", new THREE.Float32BufferAttribute(randoms, 3));
      material = new THREE.PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.96, sizeAttenuation: true });
      points = new THREE.Points(geometry, material);
      group.add(points);

      // Scatter particles outward, then gently reform into the portrait.
      const position = geometry.attributes.position as THREE.BufferAttribute;
      const original = geometry.attributes.aOriginal as THREE.BufferAttribute;
      const random = geometry.attributes.aRandom as THREE.BufferAttribute;
      const scatter = new Float32Array(position.count * 3);
      for (let i = 0; i < position.count; i++) {
        scatter[i * 3] = original.getX(i) + random.getX(i) * 2.5;
        scatter[i * 3 + 1] = original.getY(i) + random.getY(i) * 2.5;
        scatter[i * 3 + 2] = original.getZ(i) + random.getZ(i) * 2.5;
      }
      let reveal = 0;
      const animateReveal = () => {
        if (disposed) return;
        reveal = Math.min(1, reveal + 0.012);
        const eased = 1 - Math.pow(1 - reveal, 3);
        for (let i = 0; i < position.count; i++) {
          position.setXYZ(
            i,
            scatter[i * 3] * (1 - eased) + original.getX(i) * eased,
            scatter[i * 3 + 1] * (1 - eased) + original.getY(i) * eased,
            scatter[i * 3 + 2] * (1 - eased) + original.getZ(i) * eased
          );
        }
        position.needsUpdate = true;
        if (reveal < 1) requestAnimationFrame(animateReveal);
      };
      animateReveal();
    });

    const onMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotation.set(pointer.y * 0.12, pointer.x * 0.18);
    };
    const onLeave = () => targetRotation.set(0, 0);
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const t = clock.getElapsedTime();
      group.rotation.y += (targetRotation.y - group.rotation.y) * 0.035;
      group.rotation.x += (targetRotation.x - group.rotation.x) * 0.035;
      group.position.y = Math.sin(t * 0.7) * 0.045;
      if (points) {
        const p = points.geometry.attributes.position as THREE.BufferAttribute;
        const orig = points.geometry.attributes.aOriginal as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) {
          const ox = orig.getX(i), oy = orig.getY(i), oz = orig.getZ(i);
          const dx = ox - pointer.x * 2.3;
          const dy = oy - pointer.y * 2.3;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.max(0, 1 - distance / 1.35) * 0.32;
          const wave = Math.sin(t * 1.7 + i * 0.035) * 0.012;
          p.setXYZ(i, ox + dx * influence, oy + dy * influence, oz + wave + influence * 0.35);
        }
        p.needsUpdate = true;
      }
      renderer.render(scene, camera);
    };
    render();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      geometry?.dispose();
      material?.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, [imageUrl]);

  return <div className="particle-stage" ref={host} aria-label="Interactive particle portrait of Richa" />;
}
