import React, { useState } from "react";
import { User } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";

interface ProfileFrameProps {
  sizeClass?: string;
  aspectClass?: string;
  interactive3D?: boolean;
  caption?: string;
}

export const ProfileFrame: React.FC<ProfileFrameProps> = ({
  sizeClass = "w-full max-w-[380px]",
  aspectClass = "aspect-[4/5]",
  interactive3D = true,
  caption,
}) => {
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 8).toFixed(2)),
      rotateY: Number((x * 8).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    if (!interactive3D) return;
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      className={`relative ${sizeClass} mx-auto select-none`}
      style={{ perspective: "1000px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle architectural emerald/silver ambient rim behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/15 via-zinc-400/10 to-transparent blur-2xl"
      />

      <div
        className="relative rounded-2xl p-2 glass-surface transition-transform duration-200 ease-out"
        style={{
          transform: interactive3D
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
            : undefined,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className={`relative overflow-hidden rounded-xl bg-zinc-900 border border-zinc-300/15 ${aspectClass}`}
        >
          {!imgError ? (
            <img
              src={PERSONAL_INFO.profilePhoto}
              alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800/80 text-zinc-300">
                <User className="h-8 w-8" />
              </div>
              <p className="font-display text-lg font-semibold text-zinc-100">
                {PERSONAL_INFO.name}
              </p>
              <p className="text-xs text-zinc-400">
                Profile photo placeholder — verify asset path in{" "}
                <span className="font-mono text-emerald-400">
                  src/data/portfolio.ts
                </span>
              </p>
            </div>
          )}

          {/* Subtle bottom contrast scrim only if caption is provided */}
          {caption && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-3 pt-10">
              <p className="text-xs font-medium tracking-wide text-zinc-200">
                {caption}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
