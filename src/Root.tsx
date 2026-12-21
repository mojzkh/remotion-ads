import React from "react";
import { Composition } from "remotion";
import { HarmonicaAd } from "./Video";
import { NewYearStinger } from "./NewYear";
import { IranHarmonicaAd } from "./IranHarmonica";
import { CustomAd } from "./CustomAd";
import { ProfessionalAd } from "./ProfessionalAd";
const premiumProps = {headline:"نام محصول",subheadline:"تجربه‌ای فراتر از انتظار",imageFile:"",brand:"",variant:"LuxuryProduct" as const};
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="HarmonicaAd" component={HarmonicaAd} durationInFrames={450} fps={30} width={1080} height={1920} />
    <Composition id="NewYear2027" component={NewYearStinger} durationInFrames={210} fps={30} width={1920} height={1080} />
    <Composition id="IranHarmonicaAd" component={IranHarmonicaAd} durationInFrames={210} fps={30} width={1920} height={1080} />
    <Composition id="CustomAd" component={CustomAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={{headline:"نام محصول",subheadline:"پیام تبلیغاتی شما",imageFile:"",brand:""}} />
    <Composition id="LuxuryProduct" component={ProfessionalAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={premiumProps} />
    <Composition id="TechNoir" component={ProfessionalAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={{...premiumProps,variant:"TechNoir"}} />
    <Composition id="KineticPop" component={ProfessionalAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={{...premiumProps,variant:"KineticPop"}} />
    <Composition id="EditorialMinimal" component={ProfessionalAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={{...premiumProps,variant:"EditorialMinimal"}} />
    <Composition id="NeonCyber" component={ProfessionalAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={{...premiumProps,variant:"NeonCyber"}} />
    <Composition id="OrganicPremium" component={ProfessionalAd} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={{...premiumProps,variant:"OrganicPremium"}} />
  </>
);
