import React from 'react';
import {Composition} from 'remotion';
import {ReelGraphics, ReelPreview} from './Graphics';
import {DURATION, FPS, H, W} from './theme';

export const Root: React.FC = () => (
  <>
    <Composition id="KeshariReelGraphics" component={ReelGraphics} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
    <Composition id="KeshariReelPreview" component={ReelPreview} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
  </>
);
