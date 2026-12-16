import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const gold = "#d6b36a";
const cream = "#f4ead6";

const Grain: React.FC = () => (
  <AbsoluteFill style={{
    pointerEvents: "none",
    opacity: 0.13,
    backgroundImage: "radial-gradient(#ffffff 0.7px, transparent 0.7px)",
    backgroundSize: "7px 7px",
    mixBlendMode: "soft-light"
  }} />
);

const HARMONICA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drift = Math.sin(frame / 22) * 10;
  const scale = interpolate(frame, [0, 100], [0.86, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic)
  });
  return (
    <div style={{
      width: 760,
      height: 245,
      position: "relative",
      transform: `translateY(${drift}px) scale(${scale}) rotate(-8deg)`,
      filter: "drop-shadow(0 38px 35px rgba(0,0,0,.65))"
    }}>
      <div style={{
        position: "absolute", inset: "24px 0",
        borderRadius: 30,
        background: "linear-gradient(180deg,#f7f0df 0%,#a7a29a 13%,#22252b 31%,#08090d 72%,#77716a 92%,#e6d9c2 100%)",
        border: "3px solid #c9b991",
        boxShadow: "inset 0 5px 12px #fff8, inset 0 -12px 18px #000"
      }} />
      <div style={{
        position: "absolute", left: 28, right: 28, top: 54, height: 135,
        borderRadius: 12,
        background: "linear-gradient(90deg,#181a1e,#45474b 18%,#15171a 50%,#4b4c4f 82%,#141518)",
        border: "1px solid #a68c55",
        display: "flex", alignItems: "center", justifyContent: "space-evenly",
        padding: "0 18px"
      }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{
            width: 31, height: 102, borderRadius: 5,
            background: "linear-gradient(90deg,#090a0d,#b9b4a9 20%,#2a2b2d 48%,#ded6c5 75%,#101114)",
            boxShadow: "0 0 8px #000, inset 0 0 4px #fff8"
          }} />
        ))}
      </div>
      <div style={{
        position: "absolute", left: 250, top: 88, width: 260,
        textAlign: "center", color: gold, fontSize: 24,
        letterSpacing: 8, fontWeight: 700, textShadow: "0 2px 6px #000"
      }}>FORERUNNER</div>
      <div style={{
        position: "absolute", left: 0, right: 0, bottom: 0,
        textAlign: "center", color: "#bcae91", fontSize: 17,
        letterSpacing: 7
      }}>CHROMATIC • T1248NV</div>
    </div>
  );
};

const Scene: React.FC<{
  children: React.ReactNode;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}> = ({ children, eyebrow, title, subtitle }) => (
  <AbsoluteFill style={{
    background: "radial-gradient(ellipse at 50% 42%,#34302a 0%,#171719 43%,#07080b 100%)",
    color: cream, alignItems: "center", justifyContent: "center",
    fontFamily: "Arial, Tahoma, sans-serif", overflow: "hidden"
  }}>
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, height: 520,
      background: "linear-gradient(180deg,rgba(214,179,106,.13),transparent)",
      filter: "blur(30px)"
    }} />
    {eyebrow && <div dir="rtl" style={{
      position: "absolute", top: 230, color: gold,
      fontSize: 27, letterSpacing: 5, fontWeight: 600
    }}>{eyebrow}</div>}
    {title && <div dir="rtl" style={{
      position: "absolute", top: 305, width: 900, textAlign: "center",
      fontSize: 72, fontWeight: 800, lineHeight: 1.35,
      textShadow: "0 8px 24px #000"
    }}>{title}</div>}
    {subtitle && <div dir="rtl" style={{
      position: "absolute", bottom: 300, width: 850, textAlign: "center",
      fontSize: 34, color: "#d0c4ae", lineHeight: 1.6
    }}>{subtitle}</div>}
    {children}
    <Grain />
  </AbsoluteFill>
);

const ProductScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18, 245, 270], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp"
  });
  return (
    <AbsoluteFill style={{ opacity }}>
      <Scene eyebrow="صدای اصیل بلوز" title="فراتر از یک ساز">
        <div style={{ position: "absolute", top: 760 }}>
          <HARMONICA />
        </div>
        <div style={{
          position: "absolute", top: 1120, width: 700, height: 2,
          background: `linear-gradient(90deg,transparent,${gold},transparent)`,
          opacity: 0.7
        }} />
        <div dir="rtl" style={{
          position: "absolute", bottom: 390, fontSize: 34,
          color: "#d4c6ad", letterSpacing: 1
        }}>سازدهنی کروماتیک Forerunner T1248NV</div>
      </Scene>
    </AbsoluteFill>
  );
};

const DetailScene: React.FC = () => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [0, 90], [90, 0], { extrapolateRight: "clamp" });
  const opacity = interpolate(frame, [0, 18, 90, 105], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp"
  });
  return (
    <AbsoluteFill style={{ opacity }}>
      <Scene eyebrow="۱۲ سوراخ • کروماتیک" title="ظرافت در هر نت"
        subtitle="برای نوازندگانی که جزئیات صدا برایشان اهمیت دارد">
        <div style={{ position: "absolute", top: 800, transform: `translateY(${y}px) scale(0.82)` }}>
          <HARMONICA />
        </div>
      </Scene>
    </AbsoluteFill>
  );
};

const OfferScene: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 20], [0.8, 1], {
    extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.4))
  });
  return (
    <Scene eyebrow="اکنون در gh-shop.ir" title="انتخابی برای صدای ماندگار">
      <div style={{ position: "absolute", top: 650, transform: "scale(.68)" }}>
        <HARMONICA />
      </div>
      <div dir="rtl" style={{
        position: "absolute", top: 1110, color: gold,
        fontSize: 31, fontWeight: 700
      }}>قیمت مصرف‌کننده</div>
      <div style={{
        position: "absolute", top: 1170, transform: `scale(${pop})`,
        color: cream, fontSize: 66, fontWeight: 900,
        textShadow: "0 0 28px rgba(214,179,106,.35)"
      }}>۱۱۸٬۵۰۰٬۰۰۰ ریال</div>
      <div style={{
        position: "absolute", bottom: 300, color: gold,
        fontSize: 48, fontWeight: 800, letterSpacing: 2
      }}>gh-shop.ir</div>
      <div dir="rtl" style={{
        position: "absolute", bottom: 220, color: "#b8b0a1", fontSize: 25
      }}>برای تجربه‌ای متفاوت از نوازندگی</div>
    </Scene>
  );
};

export const HarmonicaAd: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#07080b" }}>
    <Sequence from={0} durationInFrames={270}>
      <ProductScene />
    </Sequence>
    <Sequence from={225} durationInFrames={120}>
      <DetailScene />
    </Sequence>
    <Sequence from={330} durationInFrames={120}>
      <OfferScene />
    </Sequence>
  </AbsoluteFill>
);