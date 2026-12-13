"use client";

import Image from "next/image";

// Images live in /public/hero.
const IMG_BG = "/hero/bg.svg";
const IMG_CLOUDS = "/hero/clouds.svg";

// The cloud layer is drawn with a CSS glow by default. Set this to true only
// once public/hero/clouds.svg is a correct export of the Figma "clouds" layer.
const USE_CLOUDS_IMAGE = false;

// On desktop the hero is laid out exactly like the Figma design (1920px wide)
// and scales smoothly with the screen. u(n) = n design pixels at any width.
const u = (n: number) => `calc(var(--u) * ${n})`;

export default function Hero({
  onExploreCollection,
}: {
  onExploreCollection: () => void;
}) {
  return (
    <>
      {/* ───────── Desktop (lg and up): faithful to the Figma layout ───────── */}
      <section
        className="relative hidden overflow-clip bg-space [--u:calc(100vw/1920)] lg:block"
        style={{ height: u(820) }}
      >
        {/* starfield */}
        <div
          className="pointer-events-none absolute"
          style={{ left: u(79), top: u(-4), width: u(1773), height: u(989) }}
        >
          <Image src={IMG_BG} alt="" fill unoptimized priority className="object-fill" />
        </div>

        {/* soft nebula haze */}
        <div
          className="pointer-events-none absolute mix-blend-screen"
          style={{
            left: u(272), top: u(0), width: u(800), height: u(400),
            background: "radial-gradient(closest-side, rgba(150,70,180,0.28), transparent)",
          }}
        />
        <div
          className="pointer-events-none absolute mix-blend-screen"
          style={{
            left: u(549), top: u(164), width: u(800), height: u(400),
            background: "radial-gradient(closest-side, rgba(36,107,255,0.16), transparent)",
          }}
        />
        <div
          className="pointer-events-none absolute"
          style={{
            left: u(1154), top: u(529), width: u(650), height: u(180),
            background: "radial-gradient(closest-side, rgba(0,229,200,0.35), transparent)",
          }}
        />

        {/* cloud layer */}
        {USE_CLOUDS_IMAGE ? (
          <div
            className="pointer-events-none absolute"
            style={{ left: u(-226), top: u(515), width: u(1834), height: u(774) }}
          >
            <Image src={IMG_CLOUDS} alt="" fill unoptimized className="object-fill" />
          </div>
        ) : (
          <div
            className="pointer-events-none absolute"
            style={{
              left: u(-226), top: u(446), width: u(1834), height: u(340),
              background: "radial-gradient(ellipse at 50% 0%, rgba(30,80,150,0.30), transparent 70%)",
            }}
          />
        )}

        {/* copy */}
        <h1
          className="absolute whitespace-nowrap font-bold text-white"
          style={{ left: u(210), top: u(110), fontSize: u(82), lineHeight: 1.09, letterSpacing: u(-1.64) }}
        >
          WEAR THE
          <br />
          GRAPHIQUE
          <br />
          MERCH
        </h1>
        <p
          className="absolute font-semibold"
          style={{
            left: u(214), top: u(437), width: u(886), fontSize: u(27), lineHeight: 1.3,
            color: "rgba(143,166,200,0.86)",
          }}
        >
          A collection of original designs, brought to life by the creative minds of Graphique. More than merch — it's creativity you can wear.
        </p>

        <button
          onClick={onExploreCollection}
          className="absolute flex items-center justify-center rounded-[28px] border-2 border-cyan-accent/90 bg-space-card font-bold text-[#84f2ff] shadow-[0_0_21px_2px_rgba(0,229,255,0.7),inset_0_0_9px_2px_rgba(255,255,255,0.99)] transition-all duration-200 hover:scale-105 hover:shadow-[0_0_35px_6px_rgba(0,229,255,0.9),inset_0_0_9px_2px_rgba(255,255,255,0.99)]"
          style={{
            left: u(223), top: u(562), width: u(326), height: u(61),
            fontSize: u(24), letterSpacing: u(0.48),
          }}
        >
          EXPLORE COLLECTION
        </button>
      </section>

      {/* ───────── Mobile / tablet: stacked layout ───────── */}
      <section className="relative overflow-hidden bg-space px-6 pb-4 pt-10 sm:px-10 lg:hidden">
        <div className="pointer-events-none absolute inset-0 opacity-90">
          <Image src={IMG_BG} alt="" fill unoptimized className="object-cover" />
        </div>

        <div className="relative">
          <p className="text-[16px] font-semibold tracking-[3px] text-cyan-accent sm:text-[20px]">
            MERCHANDISE
          </p>
          <h2 className="mt-3 text-[44px] font-bold leading-[1.09] tracking-[-1px] text-white sm:text-[64px]">
            WEAR THE
            <br />
            GRAPHIQUE
            <br />
            UNIVERSE
          </h2>
          <p className="mt-5 max-w-xl text-[14px] font-semibold leading-[1.4] text-[#8fa6c8] sm:text-[18px]">
            EXPLORE THE LIMITED COSMIC-INSPIRED MERCHANDISE DESIGNED FOR CREATORS,
            DREAMERS, AND VISUAL STORYTELLERS
          </p>
          <button
            onClick={onExploreCollection}
            className="mt-7 rounded-[28px] border-2 border-cyan-accent/90 bg-space-card px-7 py-3.5 text-[16px] font-bold tracking-[0.5px] text-[#84f2ff] shadow-[0_0_21px_2px_rgba(0,229,255,0.7)] transition-all duration-200 hover:scale-105"
          >
            EXPLORE COLLECTION
          </button>

        </div>
      </section>
    </>
  );
}