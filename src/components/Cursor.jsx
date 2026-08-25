import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const animate = () => {
      const dot = dotRef.current;
      const outer = ringRef.current;

      if (!dot || !outer) return;

      // Dot follows almost instantly
      dot.style.transform = `
        translate3d(
          ${mouse.current.x}px,
          ${mouse.current.y}px,
          0
        ) translate(-50%, -50%)
      `;

      // Smooth trailing ring
      ring.current.x += (mouse.current.x - ring.current.x) * 0.22;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.22;

      outer.style.transform = `
        translate3d(
          ${ring.current.x}px,
          ${ring.current.y}px,
          0
        ) translate(-50%, -50%)
      `;

      raf.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", moveCursor, {
      passive: true,
    });

    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", moveCursor);

      if (raf.current) {
        cancelAnimationFrame(raf.current);
      }
    };
  }, []);

  return (
    <>
      {/* Small cursor dot */}
      <div
        ref={dotRef}
        className="
          pointer-events-none
          fixed left-0 top-0
          z-[99999]
          hidden md:block
          h-1.5 w-1.5
          rounded-full
          bg-white
          will-change-transform
        "
      />

      {/* Smooth outer ring */}
      <div
        ref={ringRef}
        className="
          pointer-events-none
          fixed left-0 top-0
          z-[99998]
          hidden md:block
          h-8 w-8
          rounded-full
          border border-white/40
          will-change-transform
        "
      />
    </>
  );
}