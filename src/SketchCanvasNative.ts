import {
  SketchCanvasConstants,
  SketchCanvasViewComponent,
} from './specs/SketchCanvas.nitro';

export type { SketchCanvasViewRef } from './specs/SketchCanvas.nitro';

export const SketchCanvasHost = SketchCanvasViewComponent;

export const getSketchCanvasConstants = () => new SketchCanvasConstants();
