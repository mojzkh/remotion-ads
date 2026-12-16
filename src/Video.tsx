import React from "react";
import {
  AbsoluteFill, Easing, Img, interpolate, Sequence, useCurrentFrame,
} from "remotion";

const PRODUCT = "https://i.ebayimg.com/00/s/MTM2NlgxNTAw/z/bJcAAOSwKoNigzQG/$%2457.JPG?set_id=8800005007";
const mint = "#39e2c0";
const ivory = "#f4f1e8";

const GlobalFont: React.FC = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap');`}</style>
);

const Particles: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
    {Array.from({ length: 34 }).map((_, i) => (
      <div key={i} style={{
        position: "absolute", left: `${(i * 47 + 13) % 100}%`,
        top: `${(i * 71 + 9) % 100}%`, width: i % 4 === 0 ? 4 : 2,
        height: i % 4 === 0 ? 4 : 2, borderRadius: 99,
        background: i % 3 === 0 ? mint : "#ffffff",
        opacity: 0.18 + (i % 5) * 0.08,
        boxShadow: `0 0 12px ${mint}`,
      }} />
    ))}
  </AbsoluteFill>
);

const Backdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{
    background: "radial-gradient(ellipse at 50% 40%, #123d3a 0%, #071d20 48%, #03090d 100%)",
    color: ivory, fontFamily: "Vazirmatn, Tahoma, sans-serif",
    overflow: "hidden", alignItems: "center",
  }}>
    <GlobalFont />
    <div style={{ position: "absolute", width: 900, height: 900, borderRadius: "50%", border: "1px solid #39e2c022", top: 180, left: -500 }} />
    <div style={{ position: "absolute", width: 720, height: 720, borderRadius: "50%", border: "1px solid #39e2c018", bottom: -380, right: -300 }} />
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 500, background: "linear-gradient(180deg,#39e2c018,transparent)" }} />
    {children}
    <Particles />
    <div style={{ position: "absolute", bottom: 58, width: 160, height: 3, background: `linear-gradient(90deg,transparent,${mint},transparent)`, opacity: .8 }} />
  </AbsoluteFill>
);

const ProductPhoto: React.FC<{ width?: number; delay?: number }> = ({ width = 780, delay = 0 }) => {
  const f = useCurrentFrame() - delay;
  const scale = interpolate(f, [0, 36, 150], [0.78, 1.04, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const y = interpolate(f, [0, 150], [45, -15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width, height: 650, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${y}px) scale(${scale})`, filter: "drop-shadow(0 35px 42px #0009)" }}>
      <Img src={PRODUCT} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    </div>
  );
};

const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const textY = interpolate(f, [12, 45], [50, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const opacity = interpolate(f, [8, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Backdrop>
      <div style={{ position: "absolute", top: 170, color: mint, fontSize: 28, letterSpacing: 5, opacity, fontWeight: 600 }}>EASTTOP  •  CHROMATIC</div>
      <div style={{ position: "absolute", top: 245, fontSize: 67, fontWeight: 800, opacity, transform: `translateY(${textY}px)`, textShadow: "0 8px 28px #0008" }} dir="rtl">صدای خودت را پیدا کن</div>
      <div style={{ position: "absolute", top: 410 }}><ProductPhoto width={850} /></div>
      <div style={{ position: "absolute", bottom: 235, fontSize: 36, color: "#c5e8df", opacity }} dir="rtl">سازدهنی کروماتیک Forerunner</div>
      <div style={{ position: "absolute", bottom: 175, fontSize: 25, color: mint, letterSpacing: 4 }}>T1248NV  |  KEY C</div>
    </Backdrop>
  );
};

const Detail: React.FC = () => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [0, 35], [80, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const alpha = interpolate(f, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Backdrop>
      <div style={{ position: "absolute", top: 205, fontSize: 58, fontWeight: 800, color: ivory, opacity: alpha }} dir="rtl">جزئیات، در خدمت موسیقی</div>
      <div style={{ position: "absolute", top: 370, transform: `translateY(${slide}px)` }}><ProductPhoto width={900} /></div>
      <div dir="rtl" style={{ position: "absolute", bottom: 260, width: 900, display: "flex", justifyContent: "space-around", color: ivory, fontSize: 30, opacity: alpha }}>
        <span>۱۲ سوراخ</span><span style={{ color: mint }}>۴۸ نت</span><span>۳ اکتاو</span>
      </div>
      <div dir="rtl" style={{ position: "absolute", bottom: 185, fontSize: 25, color: "#a9c8c0", opacity: alpha }}>سازی برای کشف تمام نت‌های کروماتیک</div>
    </Backdrop>
  );
};

const Offer: React.FC = () => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [8, 28], [0.75, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.3)) });
  const fade = interpolate(f, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Backdrop>
      <div dir="rtl" style={{ position: "absolute", top: 150, fontSize: 33, color: mint, opacity: fade }}>برای لحظه‌هایی که موسیقی حرف می‌زند</div>
      <div style={{ position: "absolute", top: 265 }}><ProductPhoto width={660} /></div>
      <div dir="rtl" style={{ position: "absolute", bottom: 370, fontSize: 31, color: "#b9d8d0", opacity: fade }}>قیمت مصرف‌کننده</div>
      <div dir="rtl" style={{ position: "absolute", bottom: 275, fontSize: 61, fontWeight: 900, color: ivory, transform: `scale(${pop})`, textShadow: `0 0 32px ${mint}55` }}>۱۱۸٬۵۰۰٬۰۰۰ ریال</div>
      <div dir="rtl" style={{ position: "absolute", bottom: 185, fontSize: 34, color: mint, fontWeight: 700, opacity: fade }}>همین حالا در gh-shop.ir</div>
      <div style={{ position: "absolute", bottom: 120, fontSize: 24, color: "#b5c8c3" }}>gh-shop.ir</div>
    </Backdrop>
  );
};

export const HarmonicaAd: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#03090d" }}>
    <Sequence from={0} durationInFrames={150}><Reveal /></Sequence>
    <Sequence from={150} durationInFrames={150}><Detail /></Sequence>
    <Sequence from={300} durationInFrames={150}><Offer /></Sequence>
  </AbsoluteFill>
);
