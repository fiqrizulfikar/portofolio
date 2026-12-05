import React, { useState, useRef, useEffect, useCallback } from 'react';

export const LanyardBadge: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Physics & swing state
  const [angle, setAngle] = useState(0); // in degrees
  const [cardOffset, setCardOffset] = useState({ x: 0, y: 0 });
  const [tilt3D, setTilt3D] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Animation refs for 60fps spring physics
  const animFrameRef = useRef<number | null>(null);
  const physicsState = useRef({
    angle: 0,
    velocity: 0,
    targetAngle: 0,
    dragStartX: 0,
    dragStartY: 0,
    currentX: 0,
    currentY: 0,
    isDragging: false,
    lastTime: performance.now(),
    idleTime: 0,
  });

  // Spring physics constants
  const STIFFNESS = 0.08;
  const DAMPING = 0.92;
  const PIVOT_Y = 0; // top anchor point

  // Physics simulation loop
  useEffect(() => {
    let active = true;

    const updatePhysics = (time: number) => {
      if (!active) return;
      const state = physicsState.current;
      const dt = Math.min((time - state.lastTime) / 1000, 0.05);
      state.lastTime = time;

      if (state.isDragging) {
        // Dragging mode: calculate angle from top pivot
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          const pivotX = rect.left + rect.width / 2;
          const pivotY = rect.top + 20;

          const dx = state.currentX - pivotX;
          const dy = Math.max(state.currentY - pivotY, 80);
          const computedAngle = (Math.atan2(dx, dy) * 180) / Math.PI;

          // Clamp angle within realistic physical limits
          const clampedAngle = Math.max(Math.min(computedAngle, 45), -45);
          state.velocity = (clampedAngle - state.angle) * 15;
          state.angle = clampedAngle;

          setAngle(state.angle);
          setCardOffset({
            x: (state.currentX - state.dragStartX) * 0.4,
            y: Math.max((state.currentY - state.dragStartY) * 0.3, -20),
          });
        }
      } else {
        // Released / Spring mode:
        // When not dragging, apply spring force towards target (0 or gentle idle sway)
        state.idleTime += dt;
        // Idle gentle harmonic swaying
        const idleSwing = Math.sin(state.idleTime * 1.8) * 3.5 + Math.sin(state.idleTime * 0.9) * 1.2;
        const target = idleSwing;

        const force = (target - state.angle) * STIFFNESS;
        state.velocity = (state.velocity + force) * DAMPING;
        state.angle += state.velocity;

        // Smoothly settle offset back to 0
        setCardOffset((prev) => ({
          x: prev.x * 0.85,
          y: prev.y * 0.85,
        }));
        setAngle(state.angle);
      }

      animFrameRef.current = requestAnimationFrame(updatePhysics);
    };

    animFrameRef.current = requestAnimationFrame(updatePhysics);

    return () => {
      active = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Pointer drag event handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    physicsState.current.isDragging = true;
    physicsState.current.dragStartX = e.clientX;
    physicsState.current.dragStartY = e.clientY;
    physicsState.current.currentX = e.clientX;
    physicsState.current.currentY = e.clientY;
    physicsState.current.velocity = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (physicsState.current.isDragging) {
      physicsState.current.currentX = e.clientX;
      physicsState.current.currentY = e.clientY;
    } else if (cardRef.current) {
      // 3D Tilt on hover
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      setTilt3D({
        x: ((y - centerY) / centerY) * -12,
        y: ((x - centerX) / centerX) * 12,
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    physicsState.current.isDragging = false;
    setIsDragging(false);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt3D({ x: 0, y: 0 });
    if (physicsState.current.isDragging) {
      physicsState.current.isDragging = false;
      setIsDragging(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-start select-none pt-0 sm:pt-0"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: 'none' }}
    >
      {/* Hanging Pivot System rotating around top anchor */}
      <div
        className="flex flex-col items-center transition-transform duration-75 origin-top"
        style={{
          transform: `rotate(${angle * 0.75}deg) translate3d(${cardOffset.x * 0.3}px, ${cardOffset.y * 0.2}px, 0)`,
        }}
      >
        {/* Ribbon Strap hanging from ceiling / navbar */}
        <div className="w-9 sm:w-11 h-28 sm:h-36 bg-[#161824] border-x border-white/10 shadow-2xl relative flex flex-col items-center overflow-hidden">
          {/* Subtle Fabric Weave & Vertical ID text */}
          <div className="absolute inset-0 opacity-40 bg-[repeating-linear-gradient(45deg,#000_0,#000_2px,transparent_2px,transparent_4px)]" />
          <div className="absolute -top-6 bottom-0 flex flex-col items-center justify-around text-[9px] font-mono tracking-widest text-zinc-300 uppercase [writing-mode:vertical-rl] font-bold py-2 opacity-90">
            <span>FIQRI ZULFIKAR</span>
            <span className="text-cyan-400 font-extrabold my-2">UNIMUS</span>
            <span>DEVELOPER</span>
          </div>
          {/* Edge Sheen highlights */}
          <div className="absolute inset-y-0 left-0 w-[1px] bg-white/25" />
          <div className="absolute inset-y-0 right-0 w-[1px] bg-black/50" />
        </div>

        {/* Silver Metallic Buckle Ring */}
        <div className="w-10 sm:w-12 h-4 rounded-md bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-600 border border-white/40 shadow-md flex items-center justify-center -mt-0.5 z-20">
          <div className="w-6 h-1.5 rounded-full bg-zinc-800/80" />
        </div>

        {/* Metal Swivel Clasp Hook */}
        <div className="w-4 h-6 border-2 border-zinc-300 rounded-b-full bg-gradient-to-r from-zinc-400 to-zinc-300 shadow-sm -mt-0.5 z-10 flex items-end justify-center pb-0.5">
          <div className="w-2 h-2 rounded-full bg-zinc-700" />
        </div>
      </div>

      {/* 3D Interactive ID Card Container with Drag Physics & Spring */}
      <div
        className="perspective-[1000px] -mt-1.5 z-20"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={cardRef}
          onPointerDown={handlePointerDown}
          style={{
            transform: `rotate(${angle}deg) translate3d(${cardOffset.x}px, ${cardOffset.y}px, 0) rotateX(${
              isDragging ? 0 : tilt3D.x
            }deg) rotateY(${isDragging ? 0 : tilt3D.y}deg) scale(${isDragging ? 1.04 : isHovered ? 1.02 : 1})`,
            transformOrigin: 'top center',
            transition: isDragging
              ? 'transform 0.04s ease-out'
              : 'transform 0.15s ease-out, box-shadow 0.2s ease',
          }}
          className={`relative w-[280px] sm:w-[320px] md:w-[340px] rounded-2xl bg-[#0e101d] border border-white/15 p-4 sm:p-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] overflow-hidden ${
            isDragging ? 'cursor-grabbing shadow-[0_35px_80px_-15px_rgba(0,0,0,0.95)]' : 'cursor-grab hover:shadow-cyan-500/10'
          } backdrop-blur-xl group select-none`}
        >
          {/* Top Hanging Slot Hole */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2.5 rounded-full bg-zinc-950 border border-white/20 shadow-inner z-30" />

          {/* Shimmer Glass Reflection Overlay based on movement */}
          <div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-cyan-400/[0.08] pointer-events-none z-20"
            style={{
              transform: `translateX(${angle * 2}px)`,
            }}
          />

          {/* Background Technical Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

          {/* Card Header Bar */}
          <div className="flex items-center justify-between pt-3 pb-2.5 border-b border-white/10 relative z-10 pointer-events-none">
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-blue-500/20 border border-blue-400/30 text-cyan-300 text-[10px] font-mono font-bold tracking-wider uppercase">
                FULL-STACK
              </span>
              <span className="text-[10px] font-mono text-zinc-400">ID-2026</span>
            </div>

            {/* UNIMUS Badge */}
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono font-semibold text-zinc-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>UNIMUS</span>
            </div>
          </div>

          {/* Big Stylized "DEVELOPER" Header */}
          <div className="pt-2 relative z-10 pointer-events-none">
            <div className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white/95 flex items-center justify-between">
              <span>DEVELOPER</span>
              <span className="text-[10px] font-mono text-cyan-400 font-normal">v3.0</span>
            </div>
          </div>

          {/* Framed Photo with Editorial Layout */}
          <div className="relative mt-2 mb-3 rounded-xl overflow-hidden bg-gradient-to-b from-[#13172e] to-[#0a0c16] border border-white/15 aspect-[4/4.5] flex items-end justify-center z-10 group-hover:border-cyan-400/40 transition-colors pointer-events-none">
            {/* Ambient Backlight behind person */}
            <div className="absolute inset-0 bg-radial-gradient from-blue-600/30 via-cyan-400/10 to-transparent blur-xl pointer-events-none" />

            {/* Person Cutout Image */}
            <img
              src="/images/fiqri.png"
              alt="M. Fiqri Zulfikar"
              className="relative z-10 h-full w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-105 pointer-events-none"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (!target.src.includes('src/assets/images/fiqri.png')) {
                  target.src = '/src/assets/images/fiqri.png';
                }
              }}
            />

            {/* Name Banner Pill over bottom of photo */}
            <div className="absolute bottom-2 inset-x-2 z-20 py-1.5 px-3 rounded-lg bg-black/85 border border-white/20 backdrop-blur-md flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold font-display text-white tracking-wide">
                  M. FIQRI ZULFIKAR
                </div>
                <div className="text-[9px] font-mono text-cyan-300">Teknologi Informasi · UNIMUS</div>
              </div>
              <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            </div>

            {/* Vertical side label */}
            <div className="absolute right-1.5 top-2 bottom-12 [writing-mode:vertical-rl] text-[8px] font-mono font-bold tracking-widest text-zinc-500 uppercase select-none opacity-60">
              FULL-STACK &amp; GIS
            </div>
          </div>

          {/* Card Footer Barcode & Tag */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-zinc-400 relative z-10 pointer-events-none">
            <div>
              <span className="font-display text-xs font-bold text-white tracking-wider">PORTFOLIO</span>
              <div className="text-[9px] text-zinc-500">Don't repeat yourself</div>
            </div>

            {/* Faux Barcode */}
            <div className="flex items-center gap-[2px] h-5 opacity-75">
              {[2, 1, 3, 1, 2, 4, 1, 3, 2, 1, 2, 3, 1, 4, 2].map((w, i) => (
                <div
                  key={i}
                  style={{ width: `${w}px` }}
                  className="h-full bg-zinc-300 dark:bg-zinc-200"
                />
              ))}
            </div>
          </div>

          {/* Touch/Drag hint pill */}
          <div className="mt-2 text-center">
            <span className="inline-block text-[9px] font-mono text-zinc-500 group-hover:text-cyan-400/80 transition-colors">
              {isDragging ? '⚡ Mengayun...' : '👆 Klik & tarik untuk menggerakkan'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
