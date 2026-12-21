import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig, staticFile, Easing} from "remotion";

export type CreativeAdProps = {
  headline?: string; subheadline?: string; imageFile?: string; brand?: string; preset?: string;
};
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const palettes:Record<string,{bg:string;accent:string;ink:string;muted:string}> = {
  CinematicLuxury:{bg:"#080b13",accent:"#d7b56d",ink:"#fff8e9",muted:"#c6bda9"},
  FutureTech:{bg:"#06121d",accent:"#42f5e5",ink:"#e9ffff",muted:"#9fc7d1"},
  KineticType:{bg:"#f4f0e8",accent:"#ff4d2e",ink:"#171717",muted:"#5a554e"},
  Editorial:{bg:"#eeeae2",accent:"#8b6a48",ink:"#171b1c",muted:"#69645e"},
  EnergyBurst:{bg:"#170a22",accent:"#ffcf33",ink:"#fff9e8",muted:"#e7c6f4"},
  ProductStage:{bg:"#101820",accent:"#9ee6c8",ink:"#f4fff9",muted:"#b7c8c0"},
};
export const CreativeAd:React.FC<CreativeAdProps>=({headline="محصولی فراتر از انتظار",subheadline="تجربه‌ای که تفاوت را رقم می‌زند",imageFile="",brand="",preset="CinematicLuxury"})=>{
 const f=useCurrentFrame(); const {width,height}=useVideoConfig(); const p=palettes[preset]||palettes.CinematicLuxury;
 const intro=interpolate(f,[0,24],[0,1],clamp);
 const rise=interpolate(f,[0,30],[70,0],{...clamp,easing:Easing.out(Easing.cubic)});
 const zoom=interpolate(f,[0,180,450],[.82,1.04,1.12],{...clamp,easing:Easing.out(Easing.cubic)});
 const image=imageFile?staticFile(imageFile):"";
 const isLight=preset==="KineticType"||preset==="Editorial";
 const isTech=preset==="FutureTech"; const isEnergy=preset==="EnergyBurst";
 const isEditorial=preset==="Editorial";
 const titleSize=Math.round(width*(isEditorial?.073:isLight?.09:.068));
 return <AbsoluteFill style={{background:p.bg,color:p.ink,fontFamily:"Vazirmatn,Tahoma,sans-serif",overflow:"hidden"}}>
   <AbsoluteFill style={{background:isTech?"radial-gradient(ellipse at 50% 45%,#123b4c 0%,#06121d 68%)":isEnergy?"radial-gradient(circle at 50% 45%,#552044 0%,#170a22 72%)":isLight?"linear-gradient(145deg,#fffdf8,#e8e1d5)":"radial-gradient(ellipse at 50% 40%,#29333a 0%,#101820 72%)"}}/>
   {Array.from({length:isEnergy?26:18},(_,i)=><div key={i} style={{position:"absolute",left:((i*47+13)%100)+"%",top:((i*71+9)%100)+"%",width:i%4===0?5:2,height:i%4===0?5:2,borderRadius:99,background:p.accent,opacity:.18+(i%5)*.09,boxShadow:isTech?"0 0 16px "+p.accent:"none"}}/>)}
   {isTech&&<>{Array.from({length:7},(_,i)=><div key={"grid"+i} style={{position:"absolute",left:(i*17)+"%",top:0,bottom:0,width:1,background:p.accent,opacity:.12}}/>)}<div style={{position:"absolute",inset:"12%",border:"1px solid "+p.accent,opacity:.22,borderRadius:28}}/></>}
   {isEnergy&&<div style={{position:"absolute",width:width*.95,height:width*.95,border:"2px solid "+p.accent,borderRadius:"50%",left:"2.5%",top:"31%",opacity:.35,transform:"rotate("+f*.4+"deg) scale("+(1+Math.sin(f/18)*.04)+")"}}/>}
   {isEditorial&&<div style={{position:"absolute",top:height*.1,left:width*.09,width:width*.82,height:3,background:p.ink,opacity:.7}}/>}
   <div style={{position:"absolute",top:height*(isEditorial?.07:.075),left:"8%",right:"8%",textAlign:isEditorial?"left":"center",fontSize:Math.round(width*.027),letterSpacing:isLight?3:6,color:p.accent,fontWeight:800,opacity:intro}}>{brand||"STUDIO • PRODUCT FILM"}</div>
   <div dir="rtl" style={{position:"absolute",top:height*(isEditorial?.15:.145),left:"7%",right:"7%",textAlign:"center",fontSize:titleSize,lineHeight:1.35,fontWeight:900,opacity:intro,transform:"translateY("+rise+"px)",textShadow:isLight?"none":"0 12px 35px #0008"}}>{headline}</div>
   {image?<Img src={image} style={{position:"absolute",left:"10%",top:"31%",width:"80%",height:"43%",objectFit:"contain",transform:"scale("+zoom+")",filter:isLight?"drop-shadow(0 24px 24px #0002)":"drop-shadow(0 32px 38px #0009)"}}/>:
    <div style={{position:"absolute",left:"12%",top:"34%",width:"76%",height:"36%",border:"1px dashed "+p.accent,borderRadius:28,display:"grid",placeItems:"center",fontSize:28,color:p.accent}}>تصویر محصول در این بخش قرار می‌گیرد</div>}
   {preset==="KineticType"&&<div style={{position:"absolute",top:"77%",left:"8%",right:"8%",height:8,background:p.accent,transform:"scaleX("+intro+")",transformOrigin:"right"}}/>}
   {isTech&&<div style={{position:"absolute",bottom:"17%",left:"12%",right:"12%",height:2,background:"linear-gradient(90deg,transparent,"+p.accent+",transparent)",boxShadow:"0 0 18px "+p.accent}}/>}
   {isEnergy&&<div style={{position:"absolute",bottom:"18%",left:"10%",right:"10%",height:4,background:p.accent,transform:"scaleX("+interpolate(f,[0,35],[0,1],clamp)+")"}}/>}
   <div dir="rtl" style={{position:"absolute",bottom:height*.105,left:"9%",right:"9%",textAlign:"center",fontSize:Math.round(width*.034),fontWeight:600,color:p.muted,opacity:intro,transform:"translateY("+(-rise*.45)+"px)"}}>{subheadline}</div>
   <div style={{position:"absolute",bottom:height*.055,left:0,right:0,textAlign:"center",fontSize:Math.round(width*.021),letterSpacing:4,color:p.accent,opacity:.9}}>{brand||"DISCOVER MORE"}</div>
 </AbsoluteFill>;
};
