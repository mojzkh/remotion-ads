import React from "react";
import { Composition } from "remotion";
import { HarmonicaAd } from "./Video";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="HarmonicaAd"
    component={HarmonicaAd}
    durationInFrames={450}
    fps={30}
    width={1080}
    height={1920}
  />
);