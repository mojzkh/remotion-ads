import React from "react";
import { Composition } from "remotion";
import { HarmonicaAd } from "./Video";
import { NewYearStinger } from "./NewYear";
import { IranHarmonicaAd } from "./IranHarmonica";
import { CustomAd } from "./CustomAd";
import { CreativeAd } from "./CreativeAd";
const preset=(preset:string)=>({headline:"محصولی فراتر از انتظار",subheadline:"تجربه‌ای که تفاوت را رقم می‌زند",imageFile:"",brand:"",preset});
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="HarmonicaAd" component={HarmonicaAd} durationInFrames={450} fps={30} width={1080} height={1920} />
    <Composition id="NewYear2027" component={NewYearStinger} durationInFrames={210} fps={30} width={1920} height={1080} />
    <Composition id="IranHarmonicaAd" component={IranHarmonicaAd} durationInFrames={210} fps={30} width={1920} height={1080} />
    <Composition id="CustomAd" component={CustomAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={{headline:"نام محصول",subheadline:"پیام تبلیغاتی شما",imageFile:"",brand:""}} />
    <Composition id="CinematicLuxury" component={CreativeAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={preset("CinematicLuxury")} />
    <Composition id="FutureTech" component={CreativeAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={preset("FutureTech")} />
    <Composition id="KineticType" component={CreativeAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={preset("KineticType")} />
    <Composition id="Editorial" component={CreativeAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={preset("Editorial")} />
    <Composition id="EnergyBurst" component={CreativeAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={preset("EnergyBurst")} />
    <Composition id="ProductStage" component={CreativeAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={preset("ProductStage")} />
  </>
);
