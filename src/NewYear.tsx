import React from "react";
import {AbsoluteFill,Easing,interpolate,useCurrentFrame} from "remotion";

const C="#F6F1E8", I="#1E1735", O="#E85025", G="#1CA653", Y="#F2B33D", P="#6B3CE0";
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const Font=()=> <style>{`@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap');`}</style>;
const Grain=({dark=false}:{dark?:boolean})=><AbsoluteFill style={{pointerEvents:"none",opacity:.2,mixBlendMode:dark?"screen":"multiply"}}>{Array.from({length:220},(_,i)=><i key={i} style={{position:"absolute",left:`${(i*73+19)%100}%`,top:`${(i*137+11)%100}%`,width:i%6===0?3:1.5,height:i%6===0?3:1.5,borderRadius:"50%",background:dark?"#fff":"#35251f",opacity:.2+(i%4)*.1}}/>)}</AbsoluteFill>;

const Star=({rotation=0}:{rotation?:number})=><div style={{width:340,height:340,transform:`rotate(${rotation}deg)`,flex:"none"}}><svg viewBox="0 0 340 340" width="340" height="340"><polygon points={Array.from({length:16},(_,i)=>{const a=-Math.PI/2+i*Math.PI/8,r=i%2===0?170:65;return `${170+Math.cos(a)*r},${170+Math.sin(a)*r}`}).join(" ")} fill={O}/><circle cx="170" cy="170" r="37" fill={C}/><g fill="none" stroke={Y} strokeWidth="5"><circle cx="170" cy="170" r="76"/><circle cx="170" cy="170" r="105"/></g></svg></div>;

const Year=({frame,final=false}:{frame:number;final?:boolean})=>{
 const rotation=interpolate(frame,[0,54],[0,540],clamp);
 const zoom=final?1:interpolate(frame,[0,48,54],[1,1.04,30],{...clamp,easing:Easing.in(Easing.exp)});
 const settle=final?interpolate(frame,[162,190,210],[1.04,.97,1],{...clamp,easing:Easing.out(Easing.cubic)}):1;
 return <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",transform:`scale(${zoom*settle})`,transformOrigin:"50% 50%"}}><div style={{display:"flex",flexDirection:"column",alignItems:"center",fontFamily:"Archivo Black",fontSize:310,lineHeight:.84,letterSpacing:-15,color:I}}><div style={{display:"flex",alignItems:"center",gap:0}}><span>2</span><Star rotation={rotation}/></div><div style={{display:"flex",alignItems:"center",gap:22}}><span style={{color:P}}>/</span><span>2</span><span style={{color:G}}>7</span></div></div></div>;
};

const SliceText=({text,top,size,frame,start}:{text:string;top:number;size:number;frame:number;start:number})=>{
 const t=frame-start;
 return <div style={{position:"absolute",top,left:0,right:0,height:size*1.2,fontFamily:"Archivo Black",fontSize:size,lineHeight:1,textAlign:"center",whiteSpace:"nowrap",color:C,letterSpacing:-5}}>
 {Array.from({length:10},(_,i)=><div key={i} style={{position:"absolute",inset:0,clipPath:`inset(${i*10}% 0 ${90-i*10}% 0)`,transform:`translateX(${interpolate(t,[i*2,i*2+10],[i%2?-1250:1250,0],{...clamp,easing:Easing.out(Easing.cubic)})}px)`}}>{text}</div>)}
 {Array.from({length:24},(_,i)=><i key={"b"+i} style={{position:"absolute",left:`${(i*41+8)%100}%`,top:`${(i*31+13)%100}%`,width:i%3===0?18:8,height:5,background:[O,G,Y,P][i%4],opacity:.85,transform:`translateY(${Math.sin(t*.4+i)*7}px)`}}/>)}
 </div>;
};

const Tunnel=({frame}:{frame:number})=>{
 const s=interpolate(frame,[126,162],[.12,3],{...clamp,easing:Easing.in(Easing.cubic)});
 const r=interpolate(frame,[126,162],[0,-220],clamp);
 return <div style={{position:"absolute",left:"50%",top:"50%",transform:`rotate(${r}deg) scale(${s})`}}>{Array.from({length:10},(_,i)=>{const d=180+i*155;return <div key={i} style={{position:"absolute",width:d,height:d,left:-d/2,top:-d/2,borderRadius:"50%",border:`${22+i*2}px solid ${[O,Y,G,P,I][i%5]}`}}/>})}</div>;
};

export const NewYearStinger:React.FC=()=>{
 const f=useCurrentFrame();
 const indigo=interpolate(f,[52,57],[0,1],clamp);
 const wipe=interpolate(f,[126,162],[0,1],clamp);
 const reveal=interpolate(f,[158,166],[0,1],clamp);
 const dot=interpolate(f,[108,114,126],[1,1,25],{...clamp,easing:Easing.in(Easing.exp)});
 return <AbsoluteFill style={{background:C,overflow:"hidden"}}><Font/><AbsoluteFill style={{background:I,opacity:indigo}}/>
 {f<54&&<><Year frame={f}/><Grain/></>}
 {f>=54&&f<126&&<><SliceText text="MAKE" top={270} size={245} frame={f} start={54}/><SliceText text="IT COUNT." top={555} size={185} frame={f} start={62}/><div style={{position:"absolute",left:"50%",top:"50%",width:22,height:22,borderRadius:"50%",background:G,transform:`translate(-50%,-50%) scale(${dot})`,boxShadow:`0 0 40px ${G}`}}/><Grain dark/></>}
 {f>=126&&f<166&&<><AbsoluteFill style={{background:C,opacity:wipe}}/><Tunnel frame={f}/><Grain/></>}
 {f>=162&&<><Year frame={f} final/><AbsoluteFill style={{background:C,opacity:1-reveal}}/><Grain/></>}
 </AbsoluteFill>;
};
