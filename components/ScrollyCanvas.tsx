"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import Overlay from "@/components/Overlay";

const MAX_FRAME_CANDIDATES = 220;
const MISS_LIMIT = 10;

const getFrameCandidates = (index: number) => {
  const index2 = index.toString().padStart(2, "0");
  const index3 = index.toString().padStart(3, "0");

  return [
    `/sequence/frame_${index3}_delay-0.066s.png`,
    `/sequence/frame_${index3}_delay-0.067s.png`,
    `/sequence/frame_${index2}_delay-0.066s.webp`,
    `/sequence/frame_${index2}_delay-0.067s.webp`,
    `/sequence/frame_${index2}_delay-0.066s.png`,
    `/sequence/frame_${index2}_delay-0.067s.png`,
    `/sequence/frame_${index3}_delay-0.066s.webp`,
    `/sequence/frame_${index3}_delay-0.067s.webp`
  ];
};

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

const drawCover = (canvas: HTMLCanvasElement, image: HTMLImageElement) => {
  const context = canvas.getContext("2d");

  if (!context) {
    return;
  }

  const viewportWidth = canvas.clientWidth;
  const viewportHeight = canvas.clientHeight;
  const dpr = window.devicePixelRatio || 1;

  canvas.width = Math.floor(viewportWidth * dpr);
  canvas.height = Math.floor(viewportHeight * dpr);
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, viewportWidth, viewportHeight);

  const imageRatio = image.width / image.height;
  const viewportRatio = viewportWidth / viewportHeight;

  let drawWidth = viewportWidth;
  let drawHeight = viewportHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (imageRatio > viewportRatio) {
    drawHeight = viewportHeight;
    drawWidth = drawHeight * imageRatio;
    offsetX = (viewportWidth - drawWidth) / 2;
  } else {
    drawWidth = viewportWidth;
    drawHeight = drawWidth / imageRatio;
    offsetY = (viewportHeight - drawHeight) / 2;
  }

  context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
};

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const [isReady, setIsReady] = useState(false);
  const [frameCount, setFrameCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    let isMounted = true;

    const discoverAndPreload = async () => {
      const discoveredFrames: HTMLImageElement[] = [];
      let missesInARow = 0;

      for (let frameIndex = 0; frameIndex < MAX_FRAME_CANDIDATES; frameIndex += 1) {
        const candidates = getFrameCandidates(frameIndex);
        let loadedImage: HTMLImageElement | null = null;

        for (const candidate of candidates) {
          try {
            loadedImage = await loadImage(candidate);
            break;
          } catch {
            continue;
          }
        }

        if (loadedImage) {
          discoveredFrames.push(loadedImage);
          missesInARow = 0;
        } else if (discoveredFrames.length > 0) {
          missesInARow += 1;
          if (missesInARow >= MISS_LIMIT) {
            break;
          }
        }
      }

      if (!isMounted || !canvasRef.current || discoveredFrames.length === 0) {
        return;
      }

      framesRef.current = discoveredFrames;
      setFrameCount(discoveredFrames.length);
      currentFrameRef.current = 0;
      drawCover(canvasRef.current, discoveredFrames[0]);
      setIsReady(true);
    };

    discoverAndPreload();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current || framesRef.current.length === 0) {
      return;
    }

    const handleResize = () => {
      const activeFrame = framesRef.current[currentFrameRef.current];
      if (activeFrame) {
        drawCover(canvasRef.current as HTMLCanvasElement, activeFrame);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [isReady]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!canvasRef.current || framesRef.current.length === 0) {
      return;
    }

    const nextFrameIndex = Math.min(
      framesRef.current.length - 1,
      Math.max(0, Math.floor(latest * (framesRef.current.length - 1)))
    );

    if (nextFrameIndex === currentFrameRef.current) {
      return;
    }

    currentFrameRef.current = nextFrameIndex;
    drawCover(canvasRef.current, framesRef.current[nextFrameIndex]);
  });

  return (
    <section ref={containerRef} className="relative h-[500vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full bg-[#121212]" aria-label="Scroll animation sequence" />

        {isReady && <Overlay scrollYProgress={scrollYProgress} />}

        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-sm uppercase tracking-[0.2em] text-white/60">Loading sequence...</p>
          </div>
        )}

        {isReady && (
          <div className="absolute bottom-6 right-6 rounded-full border border-white/15 bg-black/35 px-4 py-2 text-xs tracking-wide text-white/70 backdrop-blur">
            {frameCount} frames loaded
          </div>
        )}
      </div>
    </section>
  );
}