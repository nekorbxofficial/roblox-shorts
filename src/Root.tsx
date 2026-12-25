import React from 'react';
import {Composition} from 'remotion';
import {NekoHussShort} from './compositions/NekoHussShort';
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './helpers/theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NekoHussShort"
        component={NekoHussShort}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
