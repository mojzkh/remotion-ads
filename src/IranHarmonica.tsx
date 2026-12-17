import React from "react";
import {AbsoluteFill,Easing,interpolate,useCurrentFrame} from "remotion";
const C="#fff",K="#080808",O="#F07822";
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const Font=()=> <style>{"@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;800;900&family=Archivo+Black&display=swap');"}</style>;
const Dust=()=> <AbsoluteFill style={{pointerEvents:"none"}}>{Array.from({length:100},(_,i)=><i key={i} style={{position:"absolute",left:((i*67+11)%100)+"%",top:((i*113+7)%100)+"%",width:i%5===0?4:2,height:i%5===0?4:2,borderRadius:"50%",background:i%3===0?O:K,opacity:.08+(i%5)*.03}}/>)}</AbsoluteFill>;
const Harmonica:React.FC<{frame:number}>=({frame})=>{
 const x=interpolate(frame,[0,24,55],[950,0,0],{...clamp,easing:Easing.out(Easing.back(1.1))});
 const r=interpolate(frame,[0,55],[8,0],clamp);
 return <div style={{position:"absolute",left:"50%",top:235,width:1030,height:210,transform:"translateX(calc(-50% + "+x+"px)) rotate("+r+"deg)",filter:"drop-shadow(0 18px 22px #0003)"}}>
 <svg viewBox="0 0 1030 210" width="1030" height="210"><rect x="30" y="35" width="970" height="140" rx="40" fill="#fff" stroke={K} strokeWidth="9"/><path d="M75 48 L955 48 L985 85 L45 85 Z" fill={O} stroke={K} strokeWidth="7"/><rect x="55" y="91" width="920" height="66" rx="12" fill={K}/>{Array.from({length:12},(_,i)=><circle key={i} cx={105+i*70} cy="124" r="18" fill={O} stroke="#fff" strokeWidth="4"/>)}<path d="M90 172 Q515 198 940 172" fill="none" stroke={K} strokeWidth="8"/><path d="M20 92 L0 105 L20 120 M1010 92 L1030 105 L1010 120" fill="none" stroke={K} strokeWidth="9" strokeLinecap="round"/></svg></div>;
};
const Persian:React.FC<{frame:number}>=({frame})=>{
 const t=frame-43;
 return <div style={{position:"absolute",top:500,left:0,right:0,height:165,fontFamily:"Vazirmatn,Tahoma,sans-serif",fontSize:112,fontWeight:900,color:K,textAlign:"center"}}>
 {Array.from({length:9},(_,i)=><div key={i} style={{position:"absolute",inset:0,clipPath:"inset("+(i*11)+"% 0 "+(89-i*11)+"% 0)",transform:"translateX("+interpolate(t,[i*2,i*2+10],[i%2?-1250:1250,0],{...clamp,easing:Easing.out(Easing.cubic)})+"px)"}}>ایران هارمونیکا</div>)}</div>;
};
export const IranHarmonicaAd:React.FC=()=>{
 const f=useCurrentFrame();
 const tagline=interpolate(f,[105,130],[0,1],clamp);
 const line=interpolate(f,[85,115],[0,1],clamp);
 const scale=interpolate(f,[150,174,195],[.92,1.04,1],{...clamp,easing:Easing.out(Easing.cubic)});
 const fade=interpolate(f,[190,210],[0,1],clamp);
 return <AbsoluteFill style={{background:"#f7f4ef",color:K,overflow:"hidden"}}><Font/><AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 40%,#fff 0%,#f6f3ef 75%,#eee9e2 100%)"}}/><Dust/><Harmonica frame={f}/>
 <div style={{position:"absolute",top:470,left:0,right:0,height:4,display:"flex",justifyContent:"center",opacity:line}}><div style={{width:interpolate(f,[85,115],[0,460],clamp),background:O,height:4}}/></div>
 <Persian frame={f}/>
 <div style={{position:"absolute",top:690,left:0,right:0,textAlign:"center",fontFamily:"Archivo Black,Arial",fontSize:64,letterSpacing:16,opacity:interpolate(f,[85,112],[0,1],clamp)}}>IRAN HARMONICA</div>
 <div style={{position:"absolute",top:800,left:0,right:0,display:"flex",alignItems:"center",justifyContent:"center",gap:25,opacity:tagline,transform:"scale("+scale+")"}}><div style={{width:100,height:5,background:O}}/><div style={{fontFamily:"Archivo Black,Arial",fontSize:37,letterSpacing:8,whiteSpace:"nowrap"}}>MUSIC IN YOUR HANDS</div><div style={{width:100,height:5,background:O}}/></div>
 <div style={{position:"absolute",bottom:85,left:0,right:0,textAlign:"center",fontFamily:"Vazirmatn,sans-serif",fontSize:25,fontWeight:600,opacity:interpolate(f,[135,158],[0,.85],clamp)}}>دنیای سازدهنی، از ایران تا جهان</div>
 <AbsoluteFill style={{background:"#f7f4ef",opacity:fade,pointerEvents:"none"}}/></AbsoluteFill>;
};
