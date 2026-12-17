import React from "react";
import { Composition } from "remotion";
import { HarmonicaAd } from "./Video";
import { NewYearStinger } from "./NewYear";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="HarmonicaAd" component={HarmonicaAd} durationInFrames={450} fps={30} width={1080} height={1920} />
    <Composition id="NewYear2027" component={NewYearStinger} durationInFrames={210} fps={30} width={1920} height={1080} />
  </>
);
