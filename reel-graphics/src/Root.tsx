import React from 'react';
import {Composition} from 'remotion';
import {ReelGraphics, ReelPreview} from './Graphics';
import {SunIntro} from './SunIntro';
import {Reel2} from './Reel2';
import {DURATION, FPS, H, W} from './theme';

export const Root: React.FC = () => (
  <>
    <Composition id="KeshariReelGraphics" component={ReelGraphics} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
    <Composition id="KeshariReelPreview" component={ReelPreview} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
    <Composition id="KeshariSunIntro" component={SunIntro} durationInFrames={260} fps={FPS} width={W} height={H} />
    <Composition id="KeshariReel2" component={Reel2} durationInFrames={792} fps={FPS} width={W} height={H} />
  </>
);
