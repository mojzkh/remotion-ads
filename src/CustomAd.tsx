import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig, staticFile} from "remotion";

export type CustomAdProps = {
  headline?: string;
  subheadline?: string;
  imageFile?: string;
  brand?: string;
};
export const CustomAd: React.FC<CustomAdProps> = ({headline="نام محصول",subheadline="تجربه‌ای متفاوت",imageFile="",brand=""} ) => {
  const f=useCurrentFrame();
  const {width,height}=useVideoConfig();
  const opacity=interpolate(f,[0,18],[0,1],{extrapolateRight:"clamp"});
  const rise=interpolate(f,[0,28],[55,0],{extrapolateRight:"clamp"});
  const src=imageFile ? staticFile(imageFile) : "";
  return <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 35%,#183b3b,#07131b 75%)",color:"#f5f4ed",fontFamily:"Vazirmatn,Tahoma,sans-serif",overflow:"hidden"}}>
    <div style={{position:"absolute",inset:0,background:"linear-gradient(145deg,#36d9b51c,transparent 55%)"}}/>
    <div style={{position:"absolute",top:height*.08,left:0,right:0,textAlign:"center",fontSize:Math.round(width*.035),letterSpacing:5,color:"#65e8c7",opacity}}>{brand}</div>
    <div dir="rtl" style={{position:"absolute",top:height*.16,left:width*.07,right:width*.07,textAlign:"center",fontSize:Math.round(width*.065),fontWeight:900,opacity,transform:`translateY(${rise}px)`}}>{headline}</div>
    {src ? <Img src={src} style={{position:"absolute",left:width*.12,top:height*.31,width:width*.76,height:height*.43,objectFit:"contain",filter:"drop-shadow(0 28px 30px #0009)"}}/> : <div style={{position:"absolute",left:width*.12,top:height*.34,width:width*.76,height:height*.36,border:"2px dashed #65e8c755",borderRadius:30,display:"grid",placeItems:"center",fontSize:32,color:"#65e8c7"}}>تصویر محصول در این قسمت</div>}
    <div dir="rtl" style={{position:"absolute",bottom:height*.12,left:width*.08,right:width*.08,textAlign:"center",fontSize:Math.round(width*.035),color:"#c8e8df",opacity,transform:`translateY(${-rise}px)`}}>{subheadline}</div>
    <div style={{position:"absolute",bottom:height*.055,left:0,right:0,textAlign:"center",fontSize:Math.round(width*.022),color:"#65e8c7"}}>{brand}</div>
  </AbsoluteFill>;
};
