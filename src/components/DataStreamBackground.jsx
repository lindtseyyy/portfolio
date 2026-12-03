import { useEffect, useRef } from "react";

const FRAME_INTERVAL = 1000 / 30;
const MAX_ELAPSED = 64;
const TRAIL_HEIGHT = 8;

function createTrailSprite() {
  const sprite = document.createElement("canvas");
  sprite.width = 320;
  sprite.height = TRAIL_HEIGHT * 2;
  const context = sprite.getContext("2d");
  if (!context) return null;

  const trail = context.createLinearGradient(0, 0, sprite.width, 0);
  trail.addColorStop(0, "rgb(55 181 165 / 0%)");
  trail.addColorStop(0.35, "rgb(55 181 165 / 15%)");
  trail.addColorStop(0.78, "rgb(66 213 187 / 46%)");
  trail.addColorStop(0.94, "rgb(125 240 210 / 90%)");
  trail.addColorStop(1, "rgb(125 240 210 / 0%)");
  context.fillStyle = trail;
  context.globalAlpha = 0.34;
  context.fillRect(0, 0, sprite.width, sprite.height);

  // Feather the halo vertically before adding the one-pixel core.
  const feather = context.createLinearGradient(0, 0, 0, sprite.height);
  feather.addColorStop(0, "transparent");
  feather.addColorStop(0.5, "white");
  feather.addColorStop(1, "transparent");
  context.globalAlpha = 1;
  context.globalCompositeOperation = "destination-in";
  context.fillStyle = feather;
  context.fillRect(0, 0, sprite.width, sprite.height);
  context.globalCompositeOperation = "source-over";
  context.fillStyle = trail;
  context.fillRect(0, TRAIL_HEIGHT - 1, sprite.width, 2);
  return sprite;
}

function createStream(width) {
  return {
    x: Math.random() * width,
    y: 0,
    trackOffset: 0.15 + Math.random() * 0.7,
    length: 58 + Math.random() * 82,
    speed: 32 + Math.random() * 34,
    opacity: 0.27 + Math.random() * 0.19,
  };
}

export default function DataStreamBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    const sprite = createTrailSprite();
    if (!sprite) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const streams = [];
    let width = 0;
    let height = 0;
    let frameId = null;
    let lastDraw = 0;

    function draw(seconds = 0) {
      context.clearRect(0, 0, width, height);
      for (const stream of streams) {
        stream.x += stream.speed * seconds;
        if (stream.x >= width) stream.x -= width + stream.length;

        context.globalAlpha = stream.opacity;
        context.drawImage(sprite, stream.x, stream.y - TRAIL_HEIGHT / 2, stream.length, TRAIL_HEIGHT);
      }
    }

    function resize() {
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      if (!nextWidth || !nextHeight) return;

      const dpr = Math.min(window.devicePixelRatio, 2);
      const bitmapWidth = Math.round(nextWidth * dpr);
      const bitmapHeight = Math.round(nextHeight * dpr);
      if (nextWidth === width && nextHeight === height &&
          canvas.width === bitmapWidth && canvas.height === bitmapHeight) return;

      const count = Math.max(12, Math.min(26, Math.round(nextWidth / 66), Math.round(nextHeight / 32)));
      if (streams.length > count) streams.length = count;
      for (const stream of streams) {
        // Keep the stream at the same fraction of its loop, including the offscreen tail.
        stream.x = (stream.x + stream.length) * (nextWidth + stream.length) /
          (width + stream.length) - stream.length;
      }
      width = nextWidth;
      height = nextHeight;
      while (streams.length < count) streams.push(createStream(width));
      for (let i = 0; i < count; i++) {
        streams[i].y = Math.round((i + streams[i].trackOffset) * height / count);
      }

      if (canvas.width !== bitmapWidth) canvas.width = bitmapWidth;
      if (canvas.height !== bitmapHeight) canvas.height = bitmapHeight;
      context.setTransform(bitmapWidth / width, 0, 0, bitmapHeight / height, 0, 0);
      draw();
    }

    function animate(now) {
      const elapsed = now - lastDraw;
      if (elapsed >= FRAME_INTERVAL - 1) {
        lastDraw = now;
        draw(Math.min(elapsed, MAX_ELAPSED) / 1000);
      }
      frameId = window.requestAnimationFrame(animate);
    }

    function stop() {
      if (frameId === null) return;
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }

    function syncAnimation() {
      if (document.hidden || reducedMotion.matches) {
        stop();
      } else if (frameId === null) {
        lastDraw = performance.now();
        frameId = window.requestAnimationFrame(animate);
      }
    }

    resize();
    syncAnimation();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", syncAnimation);
    reducedMotion.addEventListener("change", syncAnimation);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", syncAnimation);
      reducedMotion.removeEventListener("change", syncAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} className="data-stream-background" aria-hidden="true" />;
}
