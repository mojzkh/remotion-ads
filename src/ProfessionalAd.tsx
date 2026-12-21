import React from "react";
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig, staticFile} from "remotion";
export type ProfessionalAdProps = {headline?:string;subheadline?:string;imageFile?:string;brand?:string;variant?:"LuxuryProduct"|"TechNoir"|"KineticPop"|"EditorialMinimal"|"NeonCyber"|"OrganicPremium"};
const looks = {
LuxuryProduct:{bg:"radial-gradient(ellipse at 50% 42%,#4a3522 0%,#17120e 58%,#080807 100%)",accent:"#e7c78c",secondary:"#fff1d2",label:"ATELIER / SIGNATURE",font:"Georgia,serif",shape:"luxury"},
TechNoir:{bg:"radial-gradient(ellipse at 70% 35%,#153d57 0%,#071522 54%,#03070d 100%)",accent:"#66e5ff",secondary:"#e9faff",label:"FUTURE / ENGINEERED",font:"Arial,sans-serif",shape:"tech"},
KineticPop:{bg:"linear-gradient(145deg,#ffdf35 0%,#ff7b35 48%,#ed3d72 100%)",accent:"#17121c",secondary:"#fffdf4",label:"MAKE SOME NOISE",font:"Arial Black,Arial,sans-serif",shape:"pop"},
EditorialMinimal:{bg:"linear-gradient(160deg,#f3eee5 0%,#e6ded1 100%)",accent:"#a34f36",secondary:"#24201d",label:"OBJECTS / STORIES",font:"Georgia,serif",shape:"editorial"},
NeonCyber:{bg:"radial-gradient(ellipse at 50% 40%,#32115d 0%,#100b26 55%,#05040e 100%)",accent:"#ff48d7",secondary:"#f7eaff",label:"N E O N  /  L A B",font:"Arial,sans-serif",shape:"neon"},
OrganicPremium:{bg:"radial-gradient(ellipse at 50% 38%,#536b4b 0%,#1d332a 58%,#0b1713 100%)",accent:"#d5e6a8",secondary:"#f2f4df",label:"NATURAL / PURE",font:"Georgia,serif",shape:"organic"}
};
export const ProfessionalAd:React.FC<ProfessionalAdProps>=({headline="نام محصول",subheadline="تجربه‌ای فراتر از انتظار",imageFile="",brand="",variant="LuxuryProduct"})=>{
const frame=useCurrentFrame();const {fps,width,height}=useVideoConfig();const look=looks[variant]||looks.LuxuryProduct;
const intro=spring({frame:frame-8,fps,config:{damping:18,stiffness:90}});const titleY=interpolate(intro,[0,1],[90,0]);
const imageScale=interpolate(spring({frame:frame-24,fps,config:{damping:16,stiffness:70}}),[0,1],[.82,1]);
const fade=interpolate(frame,[0,18,390,450],[0,1,1,0],{extrapolateRight:"clamp",extrapolateLeft:"clamp"});
const src=imageFile?staticFile(imageFile):"";const dark=look.shape!=="editorial";const text=dark?"#f8f6ef":"#24201d";
return <AbsoluteFill style={{background:look.bg,color:text,fontFamily:look.font,overflow:"hidden"}}>
<AbsoluteFill style={{opacity:.14,backgroundImage:"linear-gradient(90deg,transparent 49.8%,"+look.accent+" 50%,transparent 50.2%),linear-gradient(0deg,transparent 49.8%,"+look.accent+" 50%,transparent 50.2%)",backgroundSize:"120px 120px"}}/>
{look.shape==="luxury"&&<><div style={{position:"absolute",inset:width*.055,border:"1px solid "+look.accent+"88",borderRadius:4}}/><div style={{position:"absolute",top:height*.12,left:width*.16,right:width*.16,height:2,background:look.accent}}/></>}
{look.shape==="tech"&&<><div style={{position:"absolute",width:width*.9,height:width*.9,border:"1px solid "+look.accent+"55",borderRadius:"50%",top:height*.22,left:"5%"}}/><div style={{position:"absolute",width:width*.7,height:width*.7,border:"1px solid "+look.accent+"33",borderRadius:"50%",top:height*.27,left:"15%"}}/></>}
{look.shape==="pop"&&<><div style={{position:"absolute",width:width*.9,height:width*.9,borderRadius:"50%",background:"#fff4a8",top:height*.24,left:"-20%",opacity:.45}}/><div style={{position:"absolute",right:-width*.18,top:height*.08,width:width*.62,height:height*.18,background:"#17121c",transform:"rotate(14deg)"}}/></>}
{look.shape==="editorial"&&<><div style={{position:"absolute",top:height*.08,left:width*.08,width:width*.18,height:height*.82,background:"#a34f36",opacity:.08}}/><div style={{position:"absolute",bottom:height*.08,left:width*.08,right:width*.08,height:1,background:"#a34f36"}}/></>}
{look.shape==="neon"&&<><div style={{position:"absolute",inset:width*.14,border:"2px solid "+look.accent+"55",boxShadow:"0 0 45px "+look.accent+"33",transform:"rotate(8deg)"}}/><div style={{position:"absolute",inset:width*.22,border:"1px solid #7d68ff66",transform:"rotate(-8deg)"}}/></>}
{look.shape==="organic"&&<><div style={{position:"absolute",width:width*.95,height:width*.95,borderRadius:"48% 52% 62% 38%",border:"1px solid "+look.accent+"55",top:height*.26,left:"2%",transform:"rotate(-24deg)"}}/><div style={{position:"absolute",width:width*.76,height:width*.76,borderRadius:"55% 45% 35% 65%",border:"1px solid "+look.accent+"33",top:height*.31,left:"12%",transform:"rotate(28deg)"}}/></>}
<div style={{position:"absolute",top:height*.075,left:width*.09,right:width*.09,display:"flex",justifyContent:"space-between",fontSize:Math.round(width*.022),letterSpacing:3,color:look.accent,opacity:fade}}><span>{look.label}</span><span>{brand}</span></div>
<div dir="rtl" style={{position:"absolute",top:height*.15,left:width*.09,right:width*.09,textAlign:"center",fontSize:Math.round(width*(look.shape==="pop"?.075:.061)),fontWeight:look.shape==="editorial"?700:900,lineHeight:1.45,opacity:fade,transform:"translateY("+titleY+"px)",textShadow:dark&&look.shape!=="pop"?"0 8px 30px #0008":"none",color:look.shape==="pop"?"#17121c":look.secondary}}>{headline}</div>
{src?<Img src={src} style={{position:"absolute",left:width*.1,top:height*.34,width:width*.8,height:height*.4,objectFit:"contain",transform:"scale("+imageScale+")",filter:dark?"drop-shadow(0 28px 34px #0009)":"drop-shadow(0 18px 22px #4c392333)"}}/>:<div style={{position:"absolute",left:width*.14,top:height*.37,width:width*.72,height:height*.32,border:"1px dashed "+look.accent+"99",borderRadius:look.shape==="editorial"?0:28,display:"grid",placeItems:"center",fontFamily:"Arial,sans-serif",fontSize:Math.round(width*.026),color:look.accent,opacity:.8}}>PRODUCT VISUAL</div>}
<div dir="rtl" style={{position:"absolute",bottom:height*.13,left:width*.1,right:width*.1,textAlign:"center",fontFamily:"Arial,sans-serif",fontSize:Math.round(width*.033),fontWeight:600,color:look.secondary,opacity:fade}}>{subheadline}</div>
<div style={{position:"absolute",bottom:height*.065,left:width*.1,right:width*.1,textAlign:"center",fontSize:Math.round(width*.019),letterSpacing:4,color:look.accent,opacity:fade}}>{brand||"DISCOVER THE DIFFERENCE"}</div>
</AbsoluteFill>;
};
