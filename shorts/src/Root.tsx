import React from "react";
import { Composition } from "remotion";
import { NekoNukeShort, nekoNukeShortConfig } from "./NekoNukeShort";
import { Neko3DTest } from "./Neko3DTest";
import { HussStory } from "./HussStory";
import { NekoHussStory } from "./NekoHussStory";
import { NekoStickmanHuss } from "./NekoStickmanHuss";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition component={NekoNukeShort} {...nekoNukeShortConfig} />
    <Composition id="Neko3DTest" component={Neko3DTest} durationInFrames={270} fps={30} width={720} height={1280} />
    <Composition id="HussStory" component={HussStory} durationInFrames={540} fps={30} width={1080} height={1920} />
    <Composition
      id="NekoHussStory"
      component={NekoHussStory}
      durationInFrames={390}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="NekoStickmanHuss"
      component={NekoStickmanHuss}
      durationInFrames={720}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
