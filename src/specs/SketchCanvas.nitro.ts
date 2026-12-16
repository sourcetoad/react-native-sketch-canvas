import { Android, Apple, type HybridObject } from 'nitro-core';
import type { HybridView } from 'react-native-nitro-modules';

export * from '#nitro/SketchCanvasView';
export * from '#nitro/SketchCanvasConstants';

export interface LocalSourceImage {
  filename: string;
  directory?: string;
  mode?: string;
}

export interface SketchCanvasPoint {
  x: number;
  y: number;
}

export interface SketchCanvasText {
  text: string;
  font?: string;
  fontSize?: number;
  fontColor?: number;
  overlay?: string;
  anchor?: SketchCanvasPoint;
  position: SketchCanvasPoint;
  coordinate?: string;
  alignment?: string;
  lineHeightMultiple?: number;
}

export interface SketchCanvasInitialPath {
  pathId: number;
  color: number;
  width: number;
  points: string[];
}

export interface SketchCanvasSaveResult {
  success: boolean;
  path?: string;
}

@Apple({
  language: 'swift',
  implementation: { className: 'HybridSketchCanvasView' },
})
@Android({
  language: 'kotlin',
  implementation: { className: 'HybridSketchCanvasView' },
})
export declare class SketchCanvasView extends HybridView {
  localSourceImage?: LocalSourceImage;
  text?: SketchCanvasText[];
  onCanvasReady?: () => void;
  onPathsChange?: (count: number) => void;
  onInitialPathsLoaded?: (count: number) => void;

  newPath(pathId: number, color: number, width: number): void;
  addPoint(x: number, y: number): void;
  endPath(): void;
  addPath(pathId: number, color: number, width: number, points: string[]): void;
  addInitialPaths(paths: SketchCanvasInitialPath[]): void;
  deletePath(pathId: number): void;
  clear(): void;
  save(
    imageType: string,
    folder: string,
    filename: string,
    transparent: boolean,
    includeImage: boolean,
    includeText: boolean,
    cropToImageSize: boolean
  ): Promise<SketchCanvasSaveResult>;
  transferToBase64(
    imageType: string,
    transparent: boolean,
    includeImage: boolean,
    includeText: boolean,
    cropToImageSize: boolean
  ): Promise<string>;
  transferToArrayBuffer(
    imageType: string,
    transparent: boolean,
    includeImage: boolean,
    includeText: boolean,
    cropToImageSize: boolean
  ): Promise<ArrayBuffer>;
}

@Apple({
  language: 'swift',
  implementation: { className: 'HybridSketchCanvasConstants' },
})
@Android({
  language: 'kotlin',
  implementation: { className: 'HybridSketchCanvasConstants' },
})
export declare class SketchCanvasConstants extends HybridObject {
  public constructor();
  readonly mainBundlePath: string;
  readonly documentDirectory: string;
  readonly libraryDirectory: string;
  readonly cachesDirectory: string;
}
