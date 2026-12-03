/** Types for the explicit SDK module at process.env.AUTOJS6_HOST_CLIENT_MODULE. */
export declare const SDK_VERSION: 1;
export type HostCapability = "agent.control" | "ai.control" | "flow.control" | "mail.control" | "epub.control" | "theme.control" | "gallery.control" | "camera.control" | "mediastudio.control" | "pdf.control" | "xlsx.control" | "batchrename.control" | "speech.control" | "tts.control" | "java.interop" | "android.objects" | "tasks.control" | "device.control" | "device.power" | "device.audio" | "device.identifiers" | "media.control" | "media.library" | "dialogs.control" | "events.observe" | "events.notification" | "events.toast" | "events.key" | "events.touch" | "events.key.intercept" | "notifications.post" | "notifications.settings" | "database.control" | "shell.control" | "shell.root" | "shell.shizuku" | "sensors.control" | "files.control" | "storage.control" | "mediainfo.control" | "app.control" | "accessibility.control" | "accessibility.gesture" | "accessibility.service" | "clipboard.control" | "ui.layout" | "ui.compose" | "screen.record.microphone" | "screen.record.playback" | "ui.toast" | "device.info" | "text.pinyin" | "text.pinyin4j" | "text.opencc" | "image.process" | "image.files" | "screen.capture" | "screen.record" | "screen.metrics" | "console.control" | "ocr.control" | "barcode.control" | "yolo.control"
  | "autojs.control" | "autojs.manage" | "settings.control" | "settings.write" | "sysprops.control" | "memory.control" | "memory.dump"
  | "installer.control" | "installer.mutate" | "engines.control" | "engines.exec" | "plugintools.control"
  | "terminal.control" | "floaty.control" | "floaty.raw" | "floaty.touch"
  /** Not a grant: offered with every host bridge, a Worker's exit / stop ends the execution through it (host 6.8.0). */
  | "execution.control";
export type JsonValue = null | boolean | number | string | readonly JsonValue[] | { readonly [key: string]: JsonValue };
export declare class HostCallError extends Error {
  readonly code: string;
  readonly capability: string | null;
  readonly status: number;
  constructor(code: string, message: string, capability?: string | null, status?: number);
}
export declare const HOST_API_METHODS: Readonly<Record<"agent.control" | "ai.control" | "flow.control" | "mail.control" | "epub.control" | "theme.control" | "gallery.control" | "camera.control" | "mediastudio.control" | "pdf.control" | "xlsx.control" | "batchrename.control" | "speech.control" | "tts.control" | "java.interop" | "android.objects" | "tasks.control" | "device.control" | "device.audio" | "dialogs.control" | "events.observe" | "notifications.post" | "database.control" | "shell.control" | "sensors.control" | "files.control" | "storage.control" | "mediainfo.control" | "app.control" | "accessibility.control" | "clipboard.control" | "text.pinyin" | "text.pinyin4j" | "text.opencc" | "image.process" | "image.files" | "screen.capture" | "screen.record" | "screen.metrics" | "console.control" | "ocr.control" | "barcode.control" | "yolo.control"
  | "autojs.control" | "settings.control" | "sysprops.control" | "memory.control" | "installer.control" | "engines.control" | "plugintools.control", readonly string[]>>;
export declare const OPENCC_CONVERSION_TYPES: readonly [
  "hk2s", "hk2t", "jp2t", "s2hk", "s2t", "s2tw", "s2twp", "t2hk", "t2s", "t2tw", "t2jp", "tw2s", "tw2t", "tw2sp",
  "s2twi", "twi2s", "s2jp", "t2twi", "hk2tw", "hk2twi", "hk2jp", "tw2hk", "tw2twi", "tw2jp",
  "twi2t", "twi2hk", "twi2tw", "twi2jp", "jp2s", "jp2hk", "jp2tw", "jp2twi",
];
export type OpenccConversionType = typeof OPENCC_CONVERSION_TYPES[number];
export type OpenccText = NonNullable<unknown>;
/** Uses the enabled 3-Hanzi CC provider, including the host's composite conversion plans. */
export type OpenccApi = {
  (text: OpenccText, type: OpenccConversionType | Uppercase<OpenccConversionType>): Promise<string>;
  convert(text: OpenccText, type: OpenccConversionType | Uppercase<OpenccConversionType>): Promise<string>;
} & { readonly [T in OpenccConversionType]: (text: OpenccText) => Promise<string> };
/** A frozen value referring to a host-owned bitmap, valid only within its execution. */
export interface ImageHandle {
  readonly id: string;
  readonly __autojs6ImageHandle: string;
  readonly width: number;
  readonly height: number;
}
export type ImageHandleLike = (
  | { readonly id: string; readonly __autojs6ImageHandle?: string }
  | { readonly id?: string; readonly __autojs6ImageHandle: string }
) & { readonly __autojs6MatHandle?: never; readonly __autojs6ImageFeaturesHandle?: never };
export type ImageFormat = "png" | "jpg" | "jpeg" | "webp";
export interface ImageEncodingOptions { readonly format?: ImageFormat; readonly quality?: number }
export type ImageRegion = readonly [x: number, y: number, width: number, height: number];
export interface ImagePoint { readonly x: number; readonly y: number }
export interface ImageMatch extends ImagePoint { readonly score: number }
/** Row-major signed ARGB32 colors; these are not RGBA byte arrays. */
export interface ImagePixels { readonly data: readonly number[]; readonly width: number; readonly height: number }
export interface ImagePixelOptions { readonly region?: ImageRegion }
export interface ImageColorOptions extends ImagePixelOptions { readonly threshold?: number }
export interface ImageMatchOptions extends ImageColorOptions { readonly limit?: number; readonly max?: number }
export type ImageInterpolationName = "nearest" | "linear" | "cubic" | "area" | "lanczos4" | "linear_exact" | "nearest_exact";
export type ImageInterpolation = ImageInterpolationName | Uppercase<ImageInterpolationName> | `INTER_${Uppercase<ImageInterpolationName>}` | 0 | 1 | 2 | 3 | 4 | 5 | 6;
export interface ImageDetectOptions { readonly threshold?: number; readonly algorithm?: "diff" | "rgb" | "rgb+" | "hs" | "h" | "equal" | "oklab" }
export interface ImageScaleOptions { readonly interpolation?: ImageInterpolation }
export interface ImageRotateOptions { readonly centerX?: number; readonly centerY?: number; readonly filter?: boolean }
export interface ImageThresholdOptions {
  readonly threshold?: number; readonly maxValue?: number;
  readonly type?: "binary" | "binary_inv" | "trunc" | "tozero" | "tozero_inv";
}
export type ImageBlurSize = number | readonly [width: number, height: number];
export type ImageColor = number | string;
export type ImageMultiColorPoint = readonly [x: number, y: number, color: ImageColor] | (ImagePoint & { readonly color: ImageColor });
export interface ScreenCaptureOptions {
  /** Consent wait budget in 1..120000 ms. Default 120000; each transport call still has its normal limit. */
  readonly timeoutMs?: number;
  readonly width?: number;
  readonly height?: number;
  readonly orientation?: "auto" | "portrait" | "landscape";
  /** Fail without opening a dialog when this execution has no active authorization. */
  readonly requireExistingPermission?: boolean;
}
export type ScreenRecordingAudioSource = "none" | "microphone" | "playback" | "mixed";
export interface ScreenRecordingOptions {
  /** Specify both even dimensions, 2..8192. Omitted dimensions use the capture size. The encoder must support them. */
  readonly width?: number;
  readonly height?: number;
  /** Integer 1..120, default 30, subject to the Android encoder. */
  readonly frameRate?: number;
  /** Positive integer bits per second, default 8000000, subject to the Android encoder. */
  readonly bitRate?: number;
  /** Default none. Audio uses AAC-LC, 48 kHz mono, 128 kbit/s. Requires the separate audio grant(s) and Android RECORD_AUDIO permission. */
  readonly audio?: ScreenRecordingAudioSource | false;
}
export interface ScreenRecordingActive {
  readonly state: "recording" | "failed";
  readonly id: string;
  readonly path: string;
  readonly width: number;
  readonly height: number;
  readonly frameRate: number;
  readonly bitRate: number;
  readonly elapsedMs: number;
  readonly audio: boolean;
  readonly audioSource: ScreenRecordingAudioSource;
  readonly error: string | null;
}
export type ScreenRecordingStatus = { readonly state: "idle" } | ScreenRecordingActive;
export interface ScreenRecordingResult {
  readonly id: string;
  readonly path: string;
  readonly size: number;
  readonly durationMs: number;
  readonly width: number;
  readonly height: number;
  readonly mimeType: "video/mp4";
  readonly videoCodec: "h264";
  /** Whether the MP4 has an audio track; Android capture policy or privacy controls can still silence its contents. */
  readonly audio: boolean;
  readonly audioSource: ScreenRecordingAudioSource;
  readonly audioCodec: "aac" | null;
  readonly audioSampleRate: 48000 | null;
  readonly audioChannels: 1 | null;
}
/** Requires screen.capture, screen.record and existing Android capture consent. Screenshots remain available during recording. */
export interface ScreenRecorderApi {
  /** Host path, relative to the script working directory. Existing output files are never replaced. */
  start(path: string, options?: ScreenRecordingOptions): Promise<ScreenRecordingActive>;
  /** Finalize a playable MP4 and return its metadata, or null when idle. */
  stop(): Promise<ScreenRecordingResult | null>;
  /** Discard an unfinished recording, retaining the screenshot session; false when idle. */
  cancel(): Promise<boolean>;
  getStatus(): Promise<ScreenRecordingStatus>;
}
/** JSON transport remains limited to 64 KiB requests / 256 KiB results. Large images use host file paths. */
export type ImageInput = ImageHandleLike | string;

export interface MatHandle {
  readonly id: string; readonly __autojs6MatHandle: string;
  readonly width: number; readonly height: number; readonly channels: number; readonly depth: number;
}
export interface ImageRegionBounds { readonly x: number; readonly y: number; readonly width: number; readonly height: number }
export interface ImageFeaturesHandle {
  readonly id: string; readonly __autojs6ImageFeaturesHandle: string;
  readonly count: number; readonly method: "SIFT" | "ORB"; readonly scale: number; readonly region: ImageRegionBounds;
}
export type ImageResourceHandle = ImageHandleLike | MatHandle | ImageFeaturesHandle;
export interface ObjectFrame {
  readonly topLeft: ImagePoint; readonly topRight: ImagePoint; readonly bottomLeft: ImagePoint; readonly bottomRight: ImagePoint;
  readonly center: ImagePoint; readonly centerX: number; readonly centerY: number;
  readonly width: number; readonly height: number; readonly angle: number;
  readonly bounds: ImageRegionBounds; readonly matches: number; readonly inliers: number; readonly points: readonly ImagePoint[];
  summary(): string; toString(): string;
}
export interface FeatureOptions  {
  region?: ImageRegion; method?: "SIFT" | "ORB" | "sift" | "orb"; scale?: number; maxFeatures?: number;
  /** Accepted for compatibility. SIFT and ORB always detect intensity features. */
  grayscale?: boolean;
}
export interface FeatureMatchOptions extends FeatureOptions {
  matcher?: string | number; threshold?: number; ransacThreshold?: number; minInliers?: number;
  /** Output JPEG path; Bun additionally requires image.files. */
  drawMatches?: string;
}
export interface QuantizationOptions  {
  quality?: number; maxColors?: number; speed?: number; minQuality?: number; maxQuality?: number;
  ditheringLevel?: number; posterizeBits?: number; preserveAlpha?: boolean;
  maxPixels?: number; maxMemoryBytes?: number;
}
export interface QuantizationResult {
  readonly bytes: Uint8Array; readonly size: number; readonly quality: number;
  readonly quantizationError: number; readonly peakWorkingMemoryBytes: number;
}
export interface QuantizationFileResult extends Omit<QuantizationResult, "bytes"> { readonly path: string }
export interface ImageCompressionOptions  {
  format?: ImageFormat; quality?: number; quantization?: QuantizationOptions;
}
export interface AdaptiveThresholdOptions  {
  maxValue?: number; adaptiveMethod?: "MEAN_C" | "GAUSSIAN_C" | "mean_c" | "gaussian_c" | number;
  type?: "BINARY" | "BINARY_INV" | "binary" | "binary_inv" | number; blockSize?: number; C?: number;
}
export interface BilateralFilterOptions  { d?: number; sigmaColor?: number; sigmaSpace?: number; borderType?: string | number }
export interface FindCirclesOptions  {
  region?: ImageRegion; dp?: number; minDst?: number; param1?: number; param2?: number; minRadius?: number; maxRadius?: number;
}
export interface ImageCircle extends ImagePoint { readonly radius: number }
export interface ImageSimilarityOptions  { metric?: "psnr" | "pnsr" | "ssim" | "mssim" | "hist" | "mse" | "ncc"; type?: "psnr" | "pnsr" | "ssim" | "mssim" | "hist" | "mse" | "ncc" }

export interface ImagesApi {
  getSize(mat: MatHandle): { width: number; height: number };
  getWidth(mat: MatHandle): number;
  getHeight(mat: MatHandle): number;

  readonly ObjectFrame: { new(topLeft: ImagePoint, topRight: ImagePoint, bottomLeft: ImagePoint, bottomRight: ImagePoint, matches?: number, inliers?: number, points?: readonly ImagePoint[]): ObjectFrame };
  initOpenCvIfNeeded(): Promise<void>;
  /** HTTP(S) or file URL. Node requires image + network; Bun requires image.files. Invalid image data resolves to null. */
  load(url: string): Promise<ImageHandle | null>;
  loadAsync(url: string): Promise<ImageHandle | null>;
  /** Opaque native BGR Mat, released through recycle. matToImage makes an independent RGB image. */
  imread(path: string): Promise<MatHandle>;
  matToImage(mat: MatHandle): Promise<ImageHandle>;
  /**
   * Frame size and orientation of the screen capture session, with its sharing state at the time of the call: shared is true
   * while other scripts, executions or web pages use the session too, and participants counts every participant of the session
   * (this execution included); both are absent before AutoJs6 6.8.1. Null when this execution holds no screen capture authorization.
   */
  getScreenCaptureOptions(): Promise<{ readonly width: number; readonly height: number; readonly orientation: "auto" | "portrait" | "landscape"; readonly shared?: boolean; readonly participants?: number } | null>;
  requestScreenCaptureAsync(options?: ScreenCaptureOptions): Promise<boolean>;
  isGrayscale(image: ImageInput): Promise<boolean>;
  inRange(image: ImageInput, lower: ImageColor, upper: ImageColor): Promise<ImageHandle>;
  interval(image: ImageInput, color: ImageColor, threshold: number): Promise<ImageHandle>;
  adaptiveThreshold(image: ImageInput, options?: AdaptiveThresholdOptions): Promise<ImageHandle>;
  adaptiveThreshold(image: ImageInput, maxValue: number, adaptiveMethod: string | number, type: string | number, blockSize: number, C: number): Promise<ImageHandle>;
  bilateralFilter(image: ImageInput, options?: BilateralFilterOptions): Promise<ImageHandle>;
  bilateralFilter(image: ImageInput, d?: number, sigmaColor?: number, sigmaSpace?: number, borderType?: string | number): Promise<ImageHandle>;
  cvtColor(image: ImageInput, code: string | number, dstCn?: number): Promise<ImageHandle>;
  findCircles(image: ImageInput, options?: FindCirclesOptions): Promise<readonly ImageCircle[]>;
  concat(image: ImageInput, other: ImageInput, direction?: "left" | "right" | "start" | "end" | "top" | "bottom"): Promise<ImageHandle>;
  detectMultiColors(image: ImageInput, color: ImageColor, points: readonly ImageMultiColorPoint[], x: number, y: number, options?: ImageDetectOptions): Promise<boolean>;
  detectsMultiColors(image: ImageInput, color: ImageColor, points: readonly ImageMultiColorPoint[], x: number, y: number, options?: ImageDetectOptions): Promise<boolean>;
  findPointsByColors(image: ImageInput, color: ImageColor, points: readonly ImageMultiColorPoint[], options?: ImageColorOptions): Promise<readonly ImagePoint[]>;
  findPointByColorExactly(image: ImageInput, color: ImageColor, options?: Omit<ImageColorOptions, "threshold">): Promise<ImagePoint | null>;
  findColorInRegion(image: ImageInput, color: ImageColor, x?: number, y?: number, width?: number, height?: number, threshold?: number): Promise<ImagePoint | null>;
  findPointByImage(image: ImageHandleLike, template: ImageHandleLike, options?: ImageMatchOptions): Promise<ImagePoint | null>;
  findImageInRegion(image: ImageInput, template: ImageInput, x?: number, y?: number, width?: number, height?: number, threshold?: number): Promise<ImagePoint | null>;
  countPointsByColor(image: ImageInput, color: ImageColor, options?: ImageColorOptions): Promise<number>;
  getMeanColor(image: ImageInput, options?: ImagePixelOptions): Promise<number>;
  detectAndComputeFeatures(image: ImageInput, options?: FeatureOptions): Promise<ImageFeaturesHandle>;
  matchFeatures(scene: ImageInput | ImageFeaturesHandle, object: ImageInput | ImageFeaturesHandle, options?: FeatureMatchOptions): Promise<ObjectFrame | null>;
  quantize(image: ImageInput, options?: QuantizationOptions): Promise<QuantizationResult>;
  quantizeToFile(image: ImageInput, path: string, options?: QuantizationOptions): Promise<QuantizationFileResult>;
  compress(image: ImageInput, options?: ImageCompressionOptions): Promise<ImageHandle>;
  compress(image: ImageInput, format: ImageFormat, quality?: number | QuantizationOptions): Promise<ImageHandle>;
  compressToBytes(image: ImageInput, options?: ImageCompressionOptions): Promise<Uint8Array>;
  compressToBytes(image: ImageInput, format: ImageFormat, quality?: number | QuantizationOptions): Promise<Uint8Array>;
  downsample(source: ImageInput | ArrayBuffer | ArrayBufferView | readonly number[], width: number, height: number, withAlpha?: boolean): Promise<ImageHandle>;
  buildRegion(image: ImageHandleLike | MatHandle, region?: readonly (number | null | undefined)[] | ImageRegionBounds): ImageRegionBounds;
  __buildRegion(region?: readonly (number | null | undefined)[] | ImageRegionBounds | null, width?: number, height?: number): ImageRegionBounds | null;
  psnr(a: ImageInput, b: ImageInput): Promise<number>;
  ssim(a: ImageInput, b: ImageInput): Promise<number>;
  mssim(a: ImageInput, b: ImageInput): Promise<number>;
  hist(a: ImageInput, b: ImageInput): Promise<number>;
  mse(a: ImageInput, b: ImageInput): Promise<number>;
  ncc(a: ImageInput, b: ImageInput): Promise<number>;
  isEqual(a: ImageInput, b: ImageInput): Promise<boolean>;
  getSimilarity(a: ImageInput, b: ImageInput, options?: ImageSimilarityOptions): Promise<number>;
  isRecycled(...images: (ImageResourceHandle | readonly ImageResourceHandle[])[]): boolean;
  recycle(...images: (ImageResourceHandle | readonly ImageResourceHandle[])[]): Promise<void>;
  read(path: string): Promise<ImageHandle>;
  save(image: ImageHandleLike, path: string, formatOrOptions?: ImageFormat | ImageEncodingOptions, quality?: number): Promise<boolean>;
  getWidth(image: ImageHandle): number;
  getHeight(image: ImageHandle): number;
  findPointByColor(image: ImageHandleLike, color: ImageColor, options?: ImageColorOptions): Promise<ImagePoint | null>;
  findPointByColors(image: ImageHandleLike, color: ImageColor, points: readonly ImageMultiColorPoint[], options?: ImageColorOptions): Promise<ImagePoint | null>;
  findColorEquals(image: ImageInput, color: ImageColor, options?: Omit<ImageColorOptions, "threshold">): Promise<ImagePoint | null>;

  /** Requires the opt-in screen.capture grant and Android consent. Denial rejects the Promise. */
  requestScreenCapture(options?: ScreenCaptureOptions): Promise<boolean>;
  /** Captures the authorized display into an execution-owned image handle. */
  captureScreen(): Promise<ImageHandle>;
  /** Stops capture or cancels pending consent. False means no request/session was owned. */
  stopScreenCapture(): Promise<boolean>;
  fromBase64(base64: string): Promise<ImageHandle>;
  /** Encoded PNG/JPEG/WebP bytes, sent as base64; no PFD upload or raw RGBA input. */
  fromBytes(bytes: ArrayBuffer | ArrayBufferView | readonly number[]): Promise<ImageHandle>;
  /** Requires image.files; paths resolve in the host's working directory and Android UID. */
  readImage(path: string): Promise<ImageHandle>;
  saveImage(image: ImageHandleLike, path: string, formatOrOptions?: ImageFormat | ImageEncodingOptions, quality?: number): Promise<void>;
  toBase64(image: ImageHandleLike, formatOrOptions?: ImageFormat | ImageEncodingOptions, quality?: number): Promise<string>;
  /** Encoded image bytes copied from base64, valid after recycle. Bun does not support the Node rgba/PFD overload. */
  toBytes(image: ImageHandleLike, formatOrOptions?: ImageFormat | ImageEncodingOptions, quality?: number): Promise<Uint8Array>;
  pixel(image: ImageHandleLike, x: number, y: number): Promise<number>;
  readPixels(image: ImageHandleLike, options?: ImagePixelOptions): Promise<ImagePixels>;
  getSize(image: ImageHandle): { width: number; height: number };
  copy(image: ImageHandleLike): Promise<ImageHandle>;
  clip(image: ImageHandleLike, x: number, y: number, width: number, height: number): Promise<ImageHandle>;
  resize(image: ImageHandleLike, width: number, height: number, options?: ImageScaleOptions): Promise<ImageHandle>;
  scale(image: ImageHandleLike, fx: number, fy?: number, options?: ImageScaleOptions): Promise<ImageHandle>;
  scale(image: ImageHandleLike, fx: number, options: ImageScaleOptions): Promise<ImageHandle>;
  rotate(image: ImageHandleLike, degrees: number, options?: ImageRotateOptions): Promise<ImageHandle>;
  rotate(image: ImageHandleLike, degrees: number, centerX: number, centerY?: number): Promise<ImageHandle>;
  flip(image: ImageHandleLike, direction?: "horizontal" | "vertical" | "both" | "none" | { readonly direction?: "horizontal" | "vertical" | "both" | "none" }): Promise<ImageHandle>;
  flip(image: ImageHandleLike, horizontal: boolean, vertical?: boolean): Promise<ImageHandle>;
  grayscale(image: ImageHandleLike): Promise<ImageHandle>;
  threshold(image: ImageHandleLike, options?: ImageThresholdOptions): Promise<ImageHandle>;
  blur(image: ImageHandleLike, size: ImageBlurSize): Promise<ImageHandle>;
  gaussianBlur(image: ImageHandleLike, size: ImageBlurSize, sigmaX?: number, sigmaY?: number): Promise<ImageHandle>;
  gaussianBlur(image: ImageHandleLike, size: ImageBlurSize, options: { readonly sigmaX?: number; readonly sigmaY?: number }): Promise<ImageHandle>;
  medianBlur(image: ImageHandleLike, size: number): Promise<ImageHandle>;
  invert(image: ImageHandleLike): Promise<ImageHandle>;
  findImage(image: ImageHandleLike, template: ImageHandleLike, options?: ImageColorOptions): Promise<ImagePoint | null>;
  matchTemplate(image: ImageHandleLike, template: ImageHandleLike, options?: ImageMatchOptions): Promise<readonly ImageMatch[]>;
  findColor(image: ImageHandleLike, color: ImageColor, options?: ImageColorOptions): Promise<ImagePoint | null>;
  findMultiColors(image: ImageHandleLike, color: ImageColor, points: readonly ImageMultiColorPoint[], options?: ImageColorOptions): Promise<ImagePoint | null>;
  detectsColor(image: ImageHandleLike, color: ImageColor, x: number, y: number, thresholdOrOptions?: number | ImageDetectOptions): Promise<boolean>;
  detectColor(image: ImageHandleLike, color: ImageColor, x: number, y: number, thresholdOrOptions?: number | ImageDetectOptions): Promise<boolean>;
  findAllPointsForColor(image: ImageHandleLike, color: ImageColor, options?: ImageColorOptions): Promise<readonly ImagePoint[]>;
  findPointsByColor(image: ImageHandleLike, color: ImageColor, options?: ImageColorOptions): Promise<readonly ImagePoint[]>;
  /** Releases the underlying bitmap; every handle from this execution is also released when the run ends. */
  recycle(image: ImageHandleLike): Promise<void>;
}
export interface PinyinOptions {
  readonly style?: number | "NORMAL" | "TONE" | "TONE2" | "TO3NE" | "INITIALS" | "FIRST_LETTER";
  readonly mode?: number | "NORMAL" | "SURNAME" | "PLACE_NAME" | "PLACENAME";
  readonly heteronym?: boolean;
  readonly group?: boolean;
  readonly segment?: boolean;
  readonly customDictionary?: Readonly<Record<string, readonly (readonly string[])[]>>;
}
/** Rhino's keys module: the android.view.KeyEvent codes of the keys events.observeKey / onKeyDown report (local values). */
export interface KeysApi {
  readonly home: 3;
  readonly HOME: 3;
  readonly menu: 82;
  readonly MENU: 82;
  readonly back: 4;
  readonly BACK: 4;
  readonly volumeUp: 24;
  readonly volume_up: 24;
  readonly VOLUME_UP: 24;
  readonly volumeDown: 25;
  readonly volume_down: 25;
  readonly VOLUME_DOWN: 25;
}
/**
 * Rhino's automation family globals (api-coverage P4.4, Q184 (a)): the automator actions, sync, keepAlive / loop and the
 * selector functions, as host.automator / threads / timers / selector have them; sleep / wait are the system family's.
 */
export interface AutomationGlobals {
  readonly click: RuntimeAutomator.ClickLike;
  readonly longClick: RuntimeAutomator.ClickLike;
  readonly press: RuntimeAutomator.AutomatorModule["press"];
  readonly swipe: RuntimeAutomator.AutomatorModule["swipe"];
  readonly gesture: RuntimeAutomator.AutomatorModule["gesture"];
  readonly gestureAsync: RuntimeAutomator.AutomatorModule["gestureAsync"];
  readonly gestures: RuntimeAutomator.AutomatorModule["gestures"];
  readonly gesturesAsync: RuntimeAutomator.AutomatorModule["gesturesAsync"];
  readonly scrollUp: RuntimeAutomator.Scroll;
  readonly scrollDown: RuntimeAutomator.Scroll;
  readonly input: RuntimeAutomator.EditText;
  readonly setText: RuntimeAutomator.EditText;
  readonly back: RuntimeAutomator.GlobalAction;
  readonly home: RuntimeAutomator.GlobalAction;
  readonly recents: RuntimeAutomator.GlobalAction;
  readonly notifications: RuntimeAutomator.GlobalAction;
  readonly quickSettings: RuntimeAutomator.GlobalAction;
  readonly powerDialog: RuntimeAutomator.GlobalAction;
  readonly splitScreen: RuntimeAutomator.GlobalAction;
  readonly retry: RuntimeAutomator.AutomatorModule["retry"];
  readonly sync: RuntimeThreads.ThreadsModule["sync"];
  readonly keepAlive: RuntimeTimers.RhinoTimersModule["keepAlive"];
  readonly loop: RuntimeTimers.RhinoTimersModule["loop"];
  readonly pickup: RuntimeSelector.SelectorModule["pickup"];
  readonly detect: RuntimeSelector.SelectorModule["detect"];
  readonly existsOne: RuntimeSelector.SelectorModule["existsOne"];
  readonly existsAll: RuntimeSelector.SelectorModule["existsAll"];
}
export interface PinyinApi {
  readonly STYLE_NORMAL: 0;
  readonly STYLE_TONE: 1;
  readonly STYLE_TONE2: 2;
  readonly STYLE_INITIALS: 3;
  readonly STYLE_FIRST_LETTER: 4;
  readonly STYLE_TO3NE: 5;
  readonly MODE_NORMAL: 0;
  readonly MODE_SURNAME: 1;
  readonly MODE_PLACENAME: 2;
  readonly MODE_PLACE_NAME: 2;
  convert(text: string, options?: PinyinOptions | null): Promise<string[][]>;
  simple(text: string, enableNumericTone?: boolean, enableSegment?: boolean): Promise<string>;
  compare(left: string, right: string): Promise<number>;
  compact(rows: readonly (readonly string[])[]): Promise<string[][]>;
  fromCodePoint(codePoint: number): Promise<string | null>;
  fromPhrase(phrase: string): Promise<string[][]>;
}
export interface Pinyin4jOptions {
  readonly separator?: string;
  readonly sep?: string;
  readonly case?: string | number | boolean;
  readonly caseType?: string | number | boolean;
  readonly tone?: string | number | boolean;
  readonly toneType?: string | number | boolean;
  readonly v?: string | number | boolean;
  readonly vChar?: string | number | boolean;
  readonly vCharType?: string | number | boolean;
}
export interface Pinyin4jReadingsOptions extends Pinyin4jOptions {
  readonly romanization?: string;
  readonly system?: string;
}
export interface Pinyin4jApi {
  of(text: string, options?: Pinyin4jOptions | string | null): Promise<string>;
  as(text: string): Promise<string>;
  readings(text: string, options?: Pinyin4jReadingsOptions | null): Promise<string[][]>;
}
export interface ScreenInfo {
  readonly width: number;
  readonly height: number;
  readonly rotation: number;
  readonly baseX: number;
  readonly baseY: number;
}
export interface CoordinateApi {
  /** Uses current display dimensions; fraction / pixel / base overloads follow AutoJs6 Scale. */
  cX(): Promise<number>;
  cX(value: number | string, base?: number | null, ratio?: boolean | "auto"): Promise<number>;
  cX(value: number | string, ratio: boolean | "auto"): Promise<number>;
  cY(): Promise<number>;
  cY(value: number | string, base?: number | null, ratio?: boolean | "auto"): Promise<number>;
  cY(value: number | string, ratio: boolean | "auto"): Promise<number>;
  cXy(value: number | string, baseOrAspectRatio?: number | `${number}:${number}` | null, ratio?: boolean | "auto"): Promise<number>;
  cXy(value: number | string, ratio: boolean | "auto"): Promise<number>;
  cYx(value: number | string, baseOrAspectRatio?: number | `${number}:${number}` | null, ratio?: boolean | "auto"): Promise<number>;
  cYx(value: number | string, ratio: boolean | "auto"): Promise<number>;
  getInfo(): Promise<ScreenInfo>;
  getScaleBaseX(): Promise<number>;
  getScaleBaseY(): Promise<number>;
  getScaleBases(): Promise<{ x: number; y: number }>;
  /** A custom base may be assigned once per axis, within this execution. */
  setScaleBaseX(base: number): Promise<void>;
  setScaleBaseY(base: number): Promise<void>;
  setScaleBases(x: number, y: number): Promise<void>;
}
export type ConsoleColor = string | number;
export type ConsoleColorMap = Partial<Record<"verbose" | "log" | "info" | "warn" | "error" | "assert", ConsoleColor | null>>;
export type ConsoleColorArgs = [
  ConsoleColor | null, ConsoleColor | null, (ConsoleColor | null)?,
  (ConsoleColor | null)?, (ConsoleColor | null)?, (ConsoleColor | null)?,
];
export type ConsoleColorList = readonly [
  (ConsoleColor | null)?, (ConsoleColor | null)?, (ConsoleColor | null)?,
  (ConsoleColor | null)?, (ConsoleColor | null)?, (ConsoleColor | null)?,
];
/** Explicit asynchronous window controls; ordinary Bun console output remains native. */
export interface ConsoleApi {
  show(reset?: boolean): Promise<void>;
  hide(): Promise<void>;
  reset(): Promise<void>;
  expand(): Promise<void>;
  collapse(): Promise<void>;
  launch(): Promise<void>;
  clear(): Promise<void>;
  setSize(width: number, height: number): Promise<void>;
  setPosition(x: number, y: number): Promise<void>;
  setTitle(title?: string): Promise<void>;
  setTitleTextSize(size: number): Promise<void>;
  setTitleTextColor(color: ConsoleColor): Promise<void>;
  setTitleBackgroundColor(color: ConsoleColor): Promise<void>;
  setTitleBackgroundTint(color?: ConsoleColor | null): Promise<void>;
  setTitleBackgroundAlpha(alpha: number): Promise<void>;
  setTitleIconsTint(color?: ConsoleColor | null): Promise<void>;
  setContentTextSize(size: number): Promise<void>;
  setContentTextColor(): Promise<void>;
  setContentTextColor(color: ConsoleColor | ConsoleColorList | ConsoleColorMap): Promise<void>;
  setContentTextColor(...colors: ConsoleColorArgs): Promise<void>;
  setContentTextColors(): Promise<void>;
  setContentTextColors(color: ConsoleColor | ConsoleColorList | ConsoleColorMap): Promise<void>;
  setContentTextColors(...colors: ConsoleColorArgs): Promise<void>;
  setContentBackgroundColor(color: ConsoleColor): Promise<void>;
  setContentBackgroundTint(color?: ConsoleColor | null): Promise<void>;
  setContentBackgroundAlpha(alpha: number): Promise<void>;
  setTextSize(size: number): Promise<void>;
  setTextColor(color: ConsoleColor): Promise<void>;
  setBackgroundColor(color: ConsoleColor): Promise<void>;
  setBackgroundTint(color?: ConsoleColor | null): Promise<void>;
  setBackgroundAlpha(alpha: number): Promise<void>;
  setExitOnClose(enabledOrTimeout?: boolean | number): Promise<void>;
  setTouchable(touchable?: boolean): Promise<void>;
  setGlobalLogConfig(config: { readonly [key: string]: JsonValue }): Promise<void>;
  resetGlobalLogConfig(): Promise<void>;
  /** Rhino's other window controls (AutoJs6 api-coverage P4.3): enabled defaults to true, as in Rhino. */
  isShowing(): Promise<boolean>;
  resetBackgroundAlpha(): Promise<void>;
  resetContentBackgroundAlpha(): Promise<void>;
  resetTitleBackgroundAlpha(): Promise<void>;
  setAvoidStatusBar(enabled?: boolean): Promise<void>;
  setColorful(enabled?: boolean): Promise<void>;
  setInputVisible(visible?: boolean): Promise<void>;
  setTimeVisible(visible?: boolean): Promise<void>;
  setTouchThrough(enabled?: boolean): Promise<void>;
  /** An android.view.Gravity value or a gravity name. */
  setGravity(gravity: number | string): Promise<void>;
  /** A java.text.SimpleDateFormat pattern; omitted, Rhino's default. */
  setTimeFormat(format?: string | null): Promise<void>;
  /**
   * Rhino's console.build(options).show() as one call: applies the configurator fields that options names (size, position,
   * gravity, title and its text / background / icons, content and the whole window's text and background, exitOnClose,
   * touchable, touchThrough, timeVisible, timeFormat, colorful, avoidStatusBar, inputVisible) and shows the window.
   */
  configure(options?: ConsoleConfigureOptions): Promise<void>;
}
/** Rhino's console.build options: the configurator fields, an array value spread as the setter's arguments. */
export type ConsoleConfigureOptions = { readonly [field: string]: JsonValue };
/**
 * Rhino's console output and global console names (AutoJs6 api-coverage P4.3, D-10). With console.control the host prints
 * each line at Rhino's level (log and print at debug); without it the text goes to Bun's stdout, or stderr for warn / error /
 * assert, which the host shows at info / error (Q171 (a)). The lines leave in call order after the current event loop turn,
 * separately from Bun's own console; process.exit right after a call can drop them.
 */
export interface ConsoleOutputApi {
  log(...data: unknown[]): void;
  print(...data: unknown[]): void;
  verbose(...data: unknown[]): void;
  info(...data: unknown[]): void;
  warn(...data: unknown[]): void;
  error(...data: unknown[]): void;
  /** Rhino's global err. */
  err(...data: unknown[]): void;
  /** Prints message (default "java.lang.AssertionError") at assert level and throws an AssertionError when value, or what the function value returns, is falsy. */
  assert(value: unknown, message?: string | null): HostConsole;
  time(label?: string | null): void;
  /** Prints "label: <ms>ms" (NaN for a label without time) at debug level. */
  timeEnd(label?: string | null): void;
  /** Prints the message and the caller's stack at level ("debug" by default; "verbose" / "debug" / "info" / "warn" / "error" or 2 to 6). */
  trace(message?: unknown, level?: "verbose" | "debug" | "info" | "warn" | "error" | (string & {}) | number | null): void;
  /** Prints the stack of an Error, or a message, at error level. */
  printAllStackTrace(error: unknown): void;
  /** Rhino's global names of show / clear / launch. */
  openConsole(reset?: boolean): Promise<void>;
  showConsole(reset?: boolean): Promise<void>;
  clearConsole(): Promise<void>;
  launchConsole(): Promise<void>;
}
/**
 * Rhino's console input (AutoJs6 api-coverage P4.3, D-7, Q165 (a)), with console.control: the prompt (data, when given) is
 * printed as log prints it, the console window shows its input bar, and the next line submitted there (or to stdin, first come
 * first served with other scripts) resolves the Promise. The end of the execution or a console reset rejects it with
 * ERR_AUTOJS6_BRIDGE_CANCELLED; without the overlay permission a hidden console window rejects NOT_GRANTED at once.
 */
export interface ConsoleInputApi {
  rawInput(...data: unknown[]): Promise<string>;
  /** The line read as rawInput reads it, evaluated as JavaScript in the global scope (Rhino's console.input). */
  input(...data: unknown[]): Promise<unknown>;
}
/**
 * console.build (AutoJs6 api-coverage P4.3, Q166 (a)): the setters record and return the configurator, the getters read the
 * record; show() applies it with configure (console.control) in one call.
 */
export interface ConsoleBuildApi {
  build(options?: Record<string, unknown>): RuntimeConsole.ConsoleConfigurator;
}
export interface HostConsole extends ConsoleApi, ConsoleOutputApi, ConsoleInputApi, ConsoleBuildApi {}
/** Rhino's isLong / isForcible forms: booleans, numbers (truthy) and "long" / "short" / "forcible" or their initials, in any case. */
export type ToastFlag = boolean | number | "long" | "short" | "forcible" | "l" | "s" | "f" | (string & {});
/**
 * host.toast (ui.toast, on by default): toast(text, isLong?, isForcible?) as Rhino's (the "short" / "long" duration strings are
 * its badges); text is converted with String, 1 to 1024 UTF-8 bytes after trimming. A forcible toast first dismisses this
 * execution's earlier toasts. No per-run limit (AutoJs6 api-coverage Q172 (a)); Android's toast queue bounds what one app shows.
 */
export interface HostToast {
  (text: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  /** Rhino's toast.dismissAll: dismisses the toasts this execution has shown. */
  dismissAll(): Promise<void>;
}
/**
 * Rhino's toast globals on host.global (api-coverage P4.3): the toast, then the first argument at that host.console level
 * (Rhino's toastLog / toastVerbose / toastInfo / toastWarn / toastError, with their lower-case aliases); isUiThread is false.
 */
export interface ToastGlobals {
  toastLog(text?: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  toastlog(text?: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  toastVerbose(text: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  toastverbose(text: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  toastInfo(text: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  toastinfo(text: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  toastWarn(text: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  toastwarn(text: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  toastError(text: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  toasterror(text: unknown, isLong?: ToastFlag | null, isForcible?: ToastFlag | null): Promise<{ shown: boolean }>;
  /** A Bun thread is never Android's UI thread. */
  isUiThread(): false;
}
/** Rhino's web globals and ComposeError on host.global (AutoJs6 api-coverage P4.3): host.web's functions and compose's constructor. */
export interface UiFamilyGlobals {
  newWebSocket: RuntimeWeb.WebModule["newWebSocket"];
  newInjectableWebView: RuntimeWeb.WebModule["newInjectableWebView"];
  newInjectableWebClient: RuntimeWeb.WebModule["newInjectableWebClient"];
  readonly ComposeError: RuntimeCompose.ComposeErrorConstructor;
}
export interface DeviceInfo {
  readonly brand: string;
  readonly manufacturer: string;
  readonly model: string;
  readonly device: string;
  readonly product: string;
  readonly sdkInt: number;
  readonly release: string;
  readonly supportedAbis: readonly string[];
}
/**
 * Rhino's synchronous device members from the startup snapshot (api-coverage P4.1c, Q151 (a) / Q154 (a)): the Build fields
 * (buildId is Build.DISPLAY, as in Rhino), width / height, density, pageSize, digest, getMarketName, isManufacturer and the
 * manufacturers / brands / roms checks. They come with the device.info grant (on by default) like the info() snapshot and are
 * absent without it; roms then keeps only isBackgroundStartGranted, a device.control route.
 */
export type DeviceSnapshotMember = "sdkInt" | "width" | "height" | "density" | "densityDpi" | "release" | "model" | "brand" | "product"
  | "board" | "bootloader" | "hardware" | "fingerprint" | "buildId" | "buildDisplay" | "manufacturer" | "device" | "incremental"
  | "baseOS" | "securityPatch" | "codename" | "pageSize" | "digest" | "getMarketName" | "isManufacturer" | "manufacturers" | "brands";
export type DeviceSnapshotFields = Partial<Pick<RuntimeDevice.DeviceModule, DeviceSnapshotMember>> & {
  readonly roms: Partial<RuntimeDevice.DeviceRoms> & Pick<RuntimeDevice.DeviceRoms, "isBackgroundStartGranted">;
};
/**
 * Rhino's media module with Node's playback sessions (autojs6:media; api-coverage P4.1c, Q149 (a) / Q152 (a)). Playback needs
 * media.control, scanFile media.library; the host stops the playback when the execution ends.
 */
export interface PlaybackOptions extends AutomationCallOptions {
  /** A playback session, its id or a status object; the active session when absent. */
  readonly session?: string | { readonly id: string };
  readonly id?: string;
}
export interface PlaybackStatus {
  readonly id: string | null;
  readonly active: boolean;
  readonly playing?: boolean;
  readonly path?: string | null;
  readonly positionMs?: number;
  readonly durationMs?: number;
  readonly looping?: boolean;
  readonly volume?: number;
  readonly [key: string]: JsonValue | undefined;
}
export interface PlaybackSession {
  readonly id: string;
  readonly path: string | null;
  readonly looping: boolean;
  readonly volume: number | null;
  status(options?: AutomationCallOptions): Promise<PlaybackStatus>;
  pause(options?: AutomationCallOptions): Promise<PlaybackStatus>;
  resume(options?: AutomationCallOptions): Promise<PlaybackStatus>;
  stop(options?: AutomationCallOptions): Promise<PlaybackStatus>;
  seekTo(positionMs: number, options?: AutomationCallOptions): Promise<PlaybackStatus>;
}
export interface MediaModule {
  /** volume 0..1. */
  play(path: string, options?: AutomationCallOptions & { readonly volume?: number; readonly looping?: boolean }): Promise<PlaybackSession>;
  pause(options?: PlaybackOptions): Promise<PlaybackStatus>;
  resume(options?: PlaybackOptions): Promise<PlaybackStatus>;
  stop(options?: PlaybackOptions): Promise<PlaybackStatus>;
  seekTo(positionMs: number, options?: PlaybackOptions): Promise<PlaybackStatus>;
  getPlaybackStatus(options?: PlaybackOptions): Promise<PlaybackStatus>;
  /** Rhino's media.playMusic; resolves the playback session. */
  playMusic(path: string, volume?: number, looping?: boolean, options?: AutomationCallOptions): Promise<PlaybackSession>;
  pauseMusic(options?: PlaybackOptions): Promise<void>;
  resumeMusic(options?: PlaybackOptions): Promise<void>;
  stopMusic(options?: PlaybackOptions): Promise<void>;
  musicSeekTo(positionMs: number, options?: PlaybackOptions): Promise<void>;
  /** false without an active session. */
  isMusicPlaying(options?: PlaybackOptions): Promise<boolean>;
  /** 0 without an active session. */
  getMusicDuration(options?: PlaybackOptions): Promise<number>;
  /** -1 without an active session. */
  getMusicCurrentPosition(options?: PlaybackOptions): Promise<number>;
  /** Asks the media scanner to index the file; resolves whether the host scanned it. */
  scanFile(path: string, options?: AutomationCallOptions & { readonly mimeType?: string }): Promise<boolean>;
}
// BEGIN GENERATED AUTOMATION TYPES
export interface AutomationCallOptions { readonly timeoutMs?: number; readonly signal?: AbortSignal }
export interface AutomationBounds { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number }
export namespace RuntimeApp {
    export type IntentExtraValue =
      | null | boolean | number | string
      | readonly string[]
      | readonly number[]
      | readonly boolean[];

    export interface IntentExtras {
      readonly [key: string]: IntentExtraValue;
    }

    export interface IntentRequest {
      action?: string;
      data?: string;
      url?: string;
      type?: string;
      packageName?: string;
      package?: string;
      className?: string;
      component?: string;
      category?: string | readonly string[];
      categories?: string | readonly string[];
      flags?: number | readonly number[];
      extras?: IntentExtras;
      /**
       * Rhino intent options of startActivity, startService and sendBroadcast: run "am" through Shizuku or root when
       * requested, declared (shell.shizuku / shell.root) and usable, else the ordinary call; dual starts the activity
       * for the other users as startDualActivity. startDualActivity reads root / shizuku as the route order.
       */
      root?: boolean;
      shizuku?: boolean;
      dual?: boolean;
    }

    export interface IntentDescriptor {
      readonly action?: string;
      readonly data?: string;
      readonly type?: string;
      readonly packageName?: string;
      readonly className?: string;
      readonly component?: string;
      readonly categories?: readonly string[];
      readonly flags?: number;
      readonly extras?: IntentExtras;
    }

    export interface UriDescriptor {
      readonly schema: "autojs6-node-app-uri-descriptor-v1";
      readonly value: string;
      readonly scheme?: string;
      readonly authority?: string;
      readonly userInfo?: string;
      readonly host?: string;
      readonly port?: number;
      readonly path?: string;
      readonly query?: string;
      readonly fragment?: string;
    }

    export type StartActivityRequest = IntentRequest | string;

    export type EmailAddressList = string | readonly string[];

    export interface PackageInfo {
      readonly packageName: string;
      readonly appName: string;
      readonly versionName: string;
      readonly versionCode: number;
      readonly system: boolean;
      readonly enabled: boolean;
      readonly firstInstallTime: number;
      readonly lastUpdateTime: number;
    }

    /** PackageManager flag names: `{get: ["activities"]}` is GET_ACTIVITIES; GET_META_DATA is always set. */
    export interface PackageQueryOptions {
      readonly get?: readonly string[];
      readonly match?: readonly string[];
    }

    /** JSON snapshot of android.content.pm.PackageInfo; component lists are null unless requested with get. */
    export interface PackageSnapshot extends PackageInfo {
      readonly uid: number;
      readonly targetSdkVersion: number;
      readonly minSdkVersion: number;
      readonly sourceDir: string | null;
      readonly requestedPermissions: readonly string[] | null;
      readonly activities: readonly string[] | null;
      readonly services: readonly string[] | null;
      readonly receivers: readonly string[] | null;
      readonly providers: readonly string[] | null;
    }

    /** A preset application of AutoJs6 (app.getAppByAlias), e.g. alias "QQ". */
    export interface PresetApp {
      readonly alias: string;
      readonly packageName: string;
      readonly appName: string;
      readonly appNameZh: string;
      readonly appNameEn: string;
    }

    export interface SendEmailRequest {
      readonly to?: EmailAddressList;
      readonly email?: EmailAddressList;
      readonly address?: EmailAddressList;
      readonly cc?: EmailAddressList;
      readonly bcc?: EmailAddressList;
      readonly subject?: string;
      readonly text?: string;
      readonly body?: string;
    }

    export interface AppModule {
      readonly packageName: string;
      readonly versionName: string;
      readonly versionCode: number;
      intent(request: IntentRequest): IntentDescriptor;
      parseUri(uri: string | null | undefined): UriDescriptor | null;
      getUriForFile(path: string, options?: AutomationCallOptions): Promise<RuntimeAndroid.UriSnapshot>;
      intentToShell(request: IntentRequest | IntentDescriptor): string;
      openUrl(url: string, options?: AutomationCallOptions): Promise<void>;
      /**
       * Dual-user helpers (D-4): "am" / "cmd package" for each other user through Shizuku, root or the plain shell,
       * whichever is declared and usable first; they also need app.query and shell. Without other users they do
       * nothing (launch / kill helpers resolve true, isDualInstalled false).
       */
      openDualUrl(url: string, options?: AutomationCallOptions): Promise<void>;
      sendEmail(request: SendEmailRequest | EmailAddressList, options?: AutomationCallOptions & Partial<SendEmailRequest>): Promise<void>;
      uninstall(packageName: string, options?: AutomationCallOptions): Promise<void>;
      uninstallDual(packageName: string, options?: AutomationCallOptions): Promise<void>;
      getPackageName(appName: string, options?: AutomationCallOptions): Promise<string | null>;
      getAppName(packageName: string, options?: AutomationCallOptions): Promise<string | null>;
      isInstalled(packageName: string, options?: AutomationCallOptions): Promise<boolean>;
      isDualInstalled(packageName: string, options?: AutomationCallOptions): Promise<boolean>;
      viewFile(path: string, options?: AutomationCallOptions): Promise<boolean>;
      editFile(path: string, options?: AutomationCallOptions): Promise<boolean>;
      launch(packageName: string, options?: AutomationCallOptions): Promise<boolean>;
      launchDual(packageName: string, options?: AutomationCallOptions): Promise<boolean>;
      launchPackage(packageName: string, options?: AutomationCallOptions): Promise<boolean>;
      launchDualPackage(packageName: string, options?: AutomationCallOptions): Promise<boolean>;
      launchApp(appName: string, options?: AutomationCallOptions): Promise<boolean>;
      launchDualApp(appName: string, options?: AutomationCallOptions): Promise<boolean>;
      openAppSetting(options?: AutomationCallOptions): Promise<void>;
      openAppSetting(packageName?: string, options?: AutomationCallOptions): Promise<void>;
      openAppSettings(options?: AutomationCallOptions): Promise<void>;
      openAppSettings(packageName?: string, options?: AutomationCallOptions): Promise<void>;
      openDualAppSetting(options?: AutomationCallOptions): Promise<boolean>;
      openDualAppSetting(packageName?: string, options?: AutomationCallOptions): Promise<boolean>;
      openDualAppSettings(options?: AutomationCallOptions): Promise<boolean>;
      openDualAppSettings(packageName?: string, options?: AutomationCallOptions): Promise<boolean>;
      launchSettings(options?: AutomationCallOptions): Promise<void>;
      launchSettings(packageName?: string, options?: AutomationCallOptions): Promise<void>;
      launchDualSettings(options?: AutomationCallOptions): Promise<boolean>;
      launchDualSettings(packageName?: string, options?: AutomationCallOptions): Promise<boolean>;
      launchAppDetailsSettings(options?: AutomationCallOptions): Promise<void>;
      launchAppDetailsSettings(packageName?: string, options?: AutomationCallOptions): Promise<void>;
      launchDualAppDetailsSettings(options?: AutomationCallOptions): Promise<boolean>;
      launchDualAppDetailsSettings(packageName?: string, options?: AutomationCallOptions): Promise<boolean>;
      startActivity(request: IntentRequest, options?: AutomationCallOptions): Promise<void>;
      startActivity(url: string, options?: AutomationCallOptions): Promise<void>;
      startDualActivity(request: IntentRequest | string, options?: AutomationCallOptions): Promise<void>;
      /** Sends through Android as the host app; a string is an action name. */
      sendBroadcast(request: IntentRequest | string, options?: AutomationCallOptions): Promise<void>;
      /** Starts a regular Android service, subject to Android background-start restrictions. */
      startService(request: IntentRequest, options?: AutomationCallOptions): Promise<string | null>;
      /** Returns packages visible to Android's package manager. */
      getInstalledApps(filter?: { readonly includeSystem?: boolean } | null, options?: AutomationCallOptions): Promise<readonly PackageInfo[]>;
      getPackageInfo(packageName: string, options?: AutomationCallOptions): Promise<PackageInfo | null>;
      getInstalledPackages(query?: PackageQueryOptions | null, options?: AutomationCallOptions): Promise<readonly PackageSnapshot[]>;
      /** Reads an APK file in the script's file scope; null when it is not a readable package. */
      getApkInfo(path: string, query?: PackageQueryOptions | null, options?: AutomationCallOptions): Promise<PackageSnapshot | null>;
      getAppByAlias(alias: string, options?: AutomationCallOptions): Promise<PresetApp | null>;
      /** Delivers to the host app's local receivers before resolving; a string is an action name. */
      sendLocalBroadcastSync(request: IntentRequest | string, options?: AutomationCallOptions): Promise<void>;
      /** "am force-stop" through Shizuku, root or the plain shell; true when the command succeeds. */
      kill(packageName: string, options?: AutomationCallOptions): Promise<boolean>;
      killDual(packageName: string, options?: AutomationCallOptions): Promise<boolean>;
      /** Rhino's app.autojs: the autojs6:autojs module of this thread. */
      readonly autojs: RuntimeAutojs.AutojsModule;
    }
  }
export namespace RuntimeAccessibility {
    export type SelectorField =
      | "text"
      | "desc"
      | "id"
      | "className"
      | "textContains"
      | "descContains"
      | "textMatches"
      | "descMatches"
      | "idMatches"
      | "classNameMatches"
      | "clickable"
      | "enabled"
      | "scrollable"
      | "depth"
      | "boundsInside"
      | "boundsContains";

    export type SelectorPatternInput = string | RegExp | SelectorPattern;

    export interface SelectorPattern {
      readonly pattern: string;
      readonly flags?: string;
    }

    export interface SelectorDescriptor {
      readonly type: "autojs6.accessibility.selector";
      readonly version: 1;
      readonly text?: string;
      readonly desc?: string;
      readonly id?: string;
      readonly className?: string;
      readonly textContains?: string;
      readonly descContains?: string;
      readonly textMatches?: SelectorPattern;
      readonly descMatches?: SelectorPattern;
      readonly idMatches?: SelectorPattern;
      readonly classNameMatches?: SelectorPattern;
      readonly clickable?: boolean;
      readonly enabled?: boolean;
      readonly scrollable?: boolean;
      readonly depth?: number;
      readonly boundsInside?: AutomationBounds;
      readonly boundsContains?: AutomationBounds;
    }

    export interface UiNodeSnapshot {
      readonly text?: string;
      readonly desc?: string;
      readonly id?: string;
      readonly className?: string;
      readonly bounds: AutomationBounds;
      readonly clickable?: boolean;
      readonly enabled?: boolean;
    }

    export interface EnsureEnabledOptions extends AutomationCallOptions {
      prompt?: boolean;
    }

    export interface AccessibilityModule {
      isEnabled(options?: AutomationCallOptions): Promise<boolean>;
      ensureEnabled(options?: EnsureEnabledOptions): Promise<boolean>;
      click(x: number, y: number, options?: AutomationCallOptions): Promise<boolean>;
      click(selector: SelectorDescriptor, options?: AutomationCallOptions): Promise<boolean>;
      swipe(x1: number, y1: number, x2: number, y2: number, durationMs?: number, options?: AutomationCallOptions): Promise<boolean>;
      gesture(durationMs: number, points: readonly (readonly [number, number])[], options?: AutomationCallOptions): Promise<boolean>;
      back(options?: AutomationCallOptions): Promise<boolean>;
      home(options?: AutomationCallOptions): Promise<boolean>;
      recentApps(options?: AutomationCallOptions): Promise<boolean>;
      findByText(text: string, options?: AutomationCallOptions): Promise<UiNodeSnapshot | null>;
      clickText(text: string, options?: AutomationCallOptions): Promise<boolean>;
      findOne(selector: SelectorDescriptor, options?: AutomationCallOptions): Promise<UiNodeSnapshot | null>;
      findAll(selector: SelectorDescriptor, options?: AutomationCallOptions): Promise<readonly UiNodeSnapshot[]>;
      longClick(selector: SelectorDescriptor, options?: AutomationCallOptions): Promise<boolean>;
      setText(selector: SelectorDescriptor, text: string, options?: AutomationCallOptions): Promise<boolean>;
      scrollForward(selector: SelectorDescriptor, options?: AutomationCallOptions): Promise<boolean>;
      scrollBackward(selector: SelectorDescriptor, options?: AutomationCallOptions): Promise<boolean>;
      text(value: string): SelectorDescriptor;
      desc(value: string): SelectorDescriptor;
      id(value: string): SelectorDescriptor;
      className(value: string): SelectorDescriptor;
      textContains(value: string): SelectorDescriptor;
      descContains(value: string): SelectorDescriptor;
      textMatches(value: SelectorPatternInput): SelectorDescriptor;
      descMatches(value: SelectorPatternInput): SelectorDescriptor;
      idMatches(value: SelectorPatternInput): SelectorDescriptor;
      classNameMatches(value: SelectorPatternInput): SelectorDescriptor;
      clickable(value?: boolean): SelectorDescriptor;
      enabled(value?: boolean): SelectorDescriptor;
      scrollable(value?: boolean): SelectorDescriptor;
      depth(value: number): SelectorDescriptor;
      boundsInside(bounds: AutomationBounds): SelectorDescriptor;
      boundsInside(left: number, top: number, right: number, bottom: number): SelectorDescriptor;
      boundsContains(bounds: AutomationBounds): SelectorDescriptor;
      boundsContains(left: number, top: number, right: number, bottom: number): SelectorDescriptor;
    }
  }
export namespace RuntimeClipboard {
    export interface ClipboardModule {
      getText(options?: AutomationCallOptions): Promise<string>;
      setText(text: string, options?: AutomationCallOptions): Promise<void>;
      hasText(options?: AutomationCallOptions): Promise<boolean>;
    }
  }
// END GENERATED AUTOMATION TYPES

// BEGIN GENERATED STORAGE TYPES
export type StorageJsonValue = null | boolean | number | string | StorageJsonValue[] | { [key: string]: StorageJsonValue };
export namespace RuntimeStorage {
    export type StorageValue = StorageJsonValue;

    export interface StorageStore {
      readonly name: string;
      /** The number of keys (a read-only property in Rhino). */
      size(options?: AutomationCallOptions): Promise<number>;
      get<T extends StorageValue = StorageValue>(key: string, defaultValue: T, options?: AutomationCallOptions): Promise<StorageValue | T>;
      get<T extends StorageValue = StorageValue>(key: string, defaultValue?: T, options?: AutomationCallOptions): Promise<StorageValue | T | undefined>;
      put(key: string, value: StorageValue, options?: AutomationCallOptions): Promise<void>;
      putSync(key: string, value: StorageValue, options?: AutomationCallOptions): Promise<void>;
      remove(key: string, options?: AutomationCallOptions): Promise<void>;
      removeSync(key: string, options?: AutomationCallOptions): Promise<void>;
      clear(options?: AutomationCallOptions): Promise<void>;
      clearSync(options?: AutomationCallOptions): Promise<void>;
      keys(options?: AutomationCallOptions): Promise<readonly string[]>;
      contains(key: string, options?: AutomationCallOptions): Promise<boolean>;
      selfRemove(options?: AutomationCallOptions): Promise<void>;
      selfRemoveSync(options?: AutomationCallOptions): Promise<void>;
    }

    export interface StorageModule {
      create(name: string): StorageStore;
      open(name: string): StorageStore;
      remove(name: string, options?: AutomationCallOptions): Promise<void>;
      removeSync(name: string, options?: AutomationCallOptions): Promise<void>;
      /** The non-empty stores of this package and working directory that Node scripts have put values in (the runtime keeps their names), sorted. */
      names(options?: AutomationCallOptions): Promise<readonly string[]>;
      all(options?: AutomationCallOptions): Promise<readonly StorageStore[]>;
    }
  }
// END GENERATED STORAGE TYPES

// BEGIN GENERATED FILE TYPES
export namespace RuntimeFiles {
    /** A Java charset name; UTF-8, UTF-16 (BE / LE), ISO-8859-1 and US-ASCII are built in, other names are read only. */
    export type TextEncoding = string;
    export type ListDirFilter = (name: string) => unknown;
    export type JavaHandle = RuntimeJava.ObjectHandle;
    export type Bytes = readonly number[] | Uint8Array | Int8Array | Uint8ClampedArray;

    /**
     * files.batchRename (capability batch_rename), through the external Batch Rename plugin: Rhino's members with the same
     * argument rules and error codes, each returning a Promise. A plan belongs to the execution, so a Worker can apply a plan of
     * the main thread. onProgress runs on the calling JS thread; a throwing onProgress does not interrupt the batch, the call
     * rejects with its error afterwards.
     */
    export interface FilesBatchRename {
      (paths: string | string[], options: FilesBatchRename.Options, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.Result>;
      readonly BatchRenameError: FilesBatchRename.BatchRenameErrorConstructor;
      plan(paths: string | string[], options: FilesBatchRename.Options, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.Plan>;
      planAsync(paths: string | string[], options: FilesBatchRename.Options, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.Plan>;
      preview(item: string | FilesBatchRename.PreviewItem, options: FilesBatchRename.Options, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.PreviewResult>;
      preview(items: (string | FilesBatchRename.PreviewItem)[], options: FilesBatchRename.Options, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.PreviewResult[]>;
      previewAsync(item: string | FilesBatchRename.PreviewItem, options: FilesBatchRename.Options, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.PreviewResult>;
      previewAsync(items: (string | FilesBatchRename.PreviewItem)[], options: FilesBatchRename.Options, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.PreviewResult[]>;
      apply(plan: FilesBatchRename.Plan, options?: FilesBatchRename.ApplyOptions | null, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.Result>;
      applyAsync(plan: FilesBatchRename.Plan, options?: FilesBatchRename.ApplyOptions | null, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.Result>;
      undo(target: FilesBatchRename.Result | string, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.UndoResult>;
      undoAsync(target: FilesBatchRename.Result | string, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.UndoResult>;
      history(limit?: number | null, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.HistoryEntry[]>;
      deleteHistory(target: FilesBatchRename.Result | FilesBatchRename.HistoryEntry | string, callOptions?: FilesBatchRename.CallOptions): Promise<boolean>;
      clearHistory(options?: FilesBatchRename.ClearHistoryOptions | null, callOptions?: FilesBatchRename.CallOptions): Promise<number>;
      presets(callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.Preset[]>;
      presetsAsync(callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.Preset[]>;
      importPresets(json: string | FilesBatchRename.PresetDocument, options?: FilesBatchRename.ImportPresetsOptions | null, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.ImportPresetsResult>;
      importPresetsAsync(json: string | FilesBatchRename.PresetDocument, options?: FilesBatchRename.ImportPresetsOptions | null, callOptions?: FilesBatchRename.CallOptions): Promise<FilesBatchRename.ImportPresetsResult>;
      /**
       * False in a packaged application (AutoJs6 6.8.1 or later): the call itself, plan, preview, apply, presets and
       * importPresets reject with PACKAGED_APP_UNAVAILABLE there; nothing is journaled, so history answers [], deleteHistory
       * false, clearHistory 0 and undo rejects with UNDO_UNAVAILABLE, after the same argument checks.
       */
      isAvailable(callOptions?: FilesBatchRename.CallOptions): Promise<boolean>;
    }

    export namespace FilesBatchRename {
        /** No deadline by default; a signal cancels the wait, journaled renames stay. */
        type CallOptions = Pick<AutomationCallOptions, "signal" | "timeoutMs">;


        type ErrorCode =
            | 'PLUGIN_UNAVAILABLE'
            | 'PLUGIN_DISABLED'
            | 'PLUGIN_INCOMPATIBLE'
            | 'INVALID_OPTIONS'
            | 'INVALID_PATHS'
            | 'LIMIT_EXCEEDED'
            | 'PLAN_REJECTED'
            | 'PLAN_STALE'
            | 'IO_FAILED'
            | 'UNDO_UNAVAILABLE'
            /** A packaged application (AutoJs6 6.8.1 or later): the Batch Rename plugin is only used by AutoJs6. */
            | 'PACKAGED_APP_UNAVAILABLE'
            | 'INTERNAL';

        /** `name` is `'BatchRenameError'`; `toString()` yields `BatchRenameError [CODE]: message`; `message` is not enumerable. */
        interface BatchRenameError extends Error {
            readonly name: 'BatchRenameError';
            readonly code: ErrorCode | string;
        }

        interface BatchRenameErrorConstructor {
            (message?: string, code?: ErrorCode | string): BatchRenameError;
            new(message?: string, code?: ErrorCode | string): BatchRenameError;
            (message: string, code?: ErrorCode | string): BatchRenameError;
            readonly prototype: BatchRenameError;
        }

        type Target = 'all' | 'name' | 'extension';

        type TextFormat = 'none' | 'lower' | 'upper' | 'title' | 'capitalize';

        type ConflictPolicy = 'fail' | 'skip' | 'number' | 'overwrite';

        type ProgressCallback = (done: number, total: number, item: ResultItem) => void;

        type PinyinTone = 'none' | 'mark' | 'number';

        type PinyinSeparator = 'none' | 'space' | 'underscore' | 'hyphen';

        type PinyinCase = 'lower' | 'capitalize';

        /**
         * Options of `files.batchRename(paths, options)`, `plan` and `preview`; null and undefined
         * values take the default. `search` is required unless `preset` names a preset that gives it.
         */
        type Options = SearchOptions | PresetOptions;

        interface SearchOptions extends CommonOptions {
            /**
             * Plain text, or regular expression source with `regex`. A `RegExp` is always a regular
             * expression whose `g` / `i` flags replace `matchAll` / `caseSensitive` (`m`, `s`, `u`, `y`
             * apply as well). An empty string matches every item and replaces nothing.
             */
            search: string | RegExp;
            /** A preset of the plugin: the defaults, then the preset, then the other options given here. An unknown name throws `INVALID_OPTIONS`. */
            preset?: string;
        }

        interface PresetOptions extends CommonOptions {
            /** Overrides the search of the preset. */
            search?: string | RegExp;
            /** A preset of the plugin: the defaults, then the preset, then the other options given here. An unknown name throws `INVALID_OPTIONS`. */
            preset: string;
        }

        /** The options besides `search` and `preset`. */
        interface CommonOptions {
            /**
             * Replacement with variables: counters `${start=X;increment=X;padding=X}` (with `enumerate`),
             * date and time `$YYYY` ... `$f` (unless `dateTime` is false), random values
             * `${rstringalnum=N}`, `${rstringalpha=N}`, `${rstringdigit=N}`, `${ruuidv4}` (with `random`),
             * `${pinyin}` (the pinyin of the original target part, always on) and the photo metadata
             * variables `$CAMERA_MAKE`, `$CAMERA_MODEL`, `$LENS`, `$ISO`, `$APERTURE`, `$SHUTTER`,
             * `$FOCAL`, `$FLASH`, `$WIDTH`, `$HEIGHT`, `$AUTHOR`, `$COPYRIGHT`, `$LATITUDE`, `$LONGITUDE`,
             * `$ALTITUDE`, `$DATE_TAKEN_YYYY`, `$DATE_TAKEN_YY`, `$DATE_TAKEN_MM`, `$DATE_TAKEN_DD`,
             * `$DATE_TAKEN_HH`, `$DATE_TAKEN_mm`, `$DATE_TAKEN_SS`, `$EXPOSURE_BIAS`, `$ORIENTATION`,
             * `$COLOR_SPACE` (with `metadata`); `$$` is a literal `$`. Regular expressions also take `$1`,
             * `$<name>` and `$&`. Default `''`.
             */
            replace?: string;
            /** Default false. */
            regex?: boolean;
            /** Replace every match instead of the first; default false. */
            matchAll?: boolean;
            /** Default false. */
            caseSensitive?: boolean;
            /** The part searched and replaced; default `'all'`. Folders and names like `.nomedia` have no extension. */
            target?: Target;
            /** Default true. */
            includeFiles?: boolean;
            /** Default true; also covers named folders. */
            includeFolders?: boolean;
            /** Add everything below the named folders; default true. */
            includeSubfolders?: boolean;
            /** Default `'none'`; case mapping follows the current language. */
            format?: TextFormat;
            /** Expand `${...}` counters; default false (literal text). */
            enumerate?: boolean;
            /** Expand random values; default false (literal text). */
            random?: boolean;
            /** Time of the date variables: modification time or the time of `plan`; false (or `'none'`) keeps them literal. Default `'modified'`. */
            dateTime?: 'modified' | 'now' | 'none' | false;
            /** Unicode normalization; default false. */
            normalize?: 'nfc' | 'nfd' | 'none' | false;
            /** Full-width forms and the ideographic space to half-width; default false. */
            halfWidth?: boolean;
            /** Replace characters FAT32 / exFAT reject and suffix reserved Windows names; default false. */
            sanitize?: boolean;
            /** Default `'_'`. */
            sanitizeReplacement?: string;
            /** Remove leading white space and trailing white space and dots; default false. */
            trim?: boolean;
            /** Continue counters after the largest number already present in the folders; default false. */
            continueNumbering?: boolean;
            /** Default `'fail'`. */
            onConflict?: ConflictPolicy;
            /** Suffix of the `'number'` policy, must contain `{n}`; default `' ({n})'`. */
            conflictNumberPattern?: string;
            /** Convert the Chinese characters of the new name to pinyin after the replacement, before `format`; default false. */
            pinyin?: boolean;
            /** Tones of `pinyin` and `${pinyin}`: none (`zhang`), marks (`zhāng`) or numbers (`zhang1`); default `'none'`. */
            pinyinTone?: PinyinTone;
            /** Separator between adjacent syllables; default `'none'`. */
            pinyinSeparator?: PinyinSeparator;
            /** `'lower'` (`zhangsan`) or `'capitalize'` (`ZhangSan`); default `'lower'`. */
            pinyinCase?: PinyinCase;
            /** Keep only the first letter of every syllable; default false. */
            pinyinInitials?: boolean;
            /**
             * Expand the photo metadata variables from the EXIF (and XMP) of image files; missing values
             * expand to nothing and mark `metadataMissing`, `$DATE_TAKEN_*` fall back to the modification
             * time. Default false; `preview` rejects it.
             */
            metadata?: boolean;
            /** Progress of the one-step call; `plan` ignores it. */
            onProgress?: ProgressCallback;
        }

        interface ApplyOptions {
            /** Overrides the policy of the plan. */
            onConflict?: ConflictPolicy;
            /** Called once per handled rename; `total` counts the items to rename. */
            onProgress?: ProgressCallback;
        }

        /** The options of a plan with every default filled in; a `RegExp` search appears as its source. */
        interface NormalizedOptions {
            search: string;
            replace: string;
            regex: boolean;
            /** Flags among `m`, `s`, `u` and `y`. */
            regexFlags: string;
            matchAll: boolean;
            caseSensitive: boolean;
            target: Target;
            includeFiles: boolean;
            includeFolders: boolean;
            includeSubfolders: boolean;
            format: TextFormat;
            enumerate: boolean;
            random: boolean;
            dateTime: 'modified' | 'now' | 'none';
            normalize: 'nfc' | 'nfd' | 'none';
            halfWidth: boolean;
            sanitize: boolean;
            sanitizeReplacement: string;
            trim: boolean;
            continueNumbering: boolean;
            onConflict: ConflictPolicy;
            conflictNumberPattern: string;
            pinyin: boolean;
            pinyinTone: PinyinTone;
            pinyinSeparator: PinyinSeparator;
            pinyinCase: PinyinCase;
            pinyinInitials: boolean;
            metadata: boolean;
        }

        interface PreviewItem {
            /** One file name of 1 to 1024 characters. */
            name: string;
            /** Default false. */
            isDirectory?: boolean;
            /** Epoch milliseconds or a `Date`; the time of the call when missing. */
            lastModified?: number | Date;
        }

        interface PreviewResult {
            readonly newName: string;
            readonly status: PlanStatus;
            readonly reason: PlanReason | null;
        }

        interface ClearHistoryOptions {
            /** Every source when missing. */
            source?: 'script' | 'explorer';
        }

        interface Preset {
            readonly name: string;
            /** The complete options of the preset. */
            readonly options: NormalizedOptions;
        }

        /** The format of the files the plugin exports; missing options take their defaults. */
        interface PresetDocument {
            format: 'autojs6-batch-rename-presets';
            version: 1;
            presets: { name: string; options: Partial<NormalizedOptions> }[];
        }

        interface ImportPresetsOptions {
            /** Default `'skip'`. */
            onConflict?: 'skip' | 'overwrite' | 'rename';
        }

        interface ImportPresetsResult {
            /** The names stored, `'rename'` names included. */
            readonly imported: string[];
            readonly skipped: string[];
            /** `index` is the position in `presets`; `reason` is in English. */
            readonly rejected: { readonly index: number; readonly name: string | null; readonly reason: string }[];
        }

        type PlanStatus = 'rename' | 'unchanged' | 'conflict' | 'invalid' | 'excluded';

        type PlanReason =
            | 'noMatch'
            | 'sameName'
            | 'excludedByCaller'
            | 'notIncluded'
            | 'duplicateInBatch'
            | 'existingEntry'
            | 'numbersExhausted'
            | 'numbered'
            | 'overwrite'
            | 'empty'
            | 'dotName'
            | 'separator'
            | 'tooLong'
            | 'restrictedCharacter';

        interface Plan {
            readonly id: string;
            /** With `preset`, the options the plugin merged (defaults, preset, given options); `apply` keeps using them. */
            readonly options: NormalizedOptions;
            /** In enumeration order: named paths first in their order, each folder depth first, sorted by name. */
            readonly items: PlanItem[];
            readonly counts: { readonly [status in PlanStatus]: number };
            /** True with an `invalid` item, or with a `conflict` item under `'fail'`. */
            readonly rejected: boolean;
        }

        interface PlanItem {
            /** Absolute path. */
            readonly path: string;
            readonly name: string;
            readonly kind: 'file' | 'dir';
            /** 0 for a named path, one more per folder level below it. */
            readonly depth: number;
            /** The current name for items that keep it; the unusable name for `conflict` and `invalid`. */
            readonly newName: string;
            readonly status: PlanStatus;
            readonly reason: PlanReason | null;
            /** Set to true before `apply` to keep the name (reason `excludedByCaller`). */
            excluded: boolean;
            /** The `'overwrite'` policy replaces an existing entry of that name. */
            readonly overwrites: boolean;
            /** A photo metadata variable of the new name had no value; false without `metadata`. */
            readonly metadataMissing: boolean;
        }

        type ResultStatus = 'renamed' | 'skipped' | 'failed' | 'stale' | 'excluded';

        interface ResultItem {
            /** Path before the batch. */
            readonly path: string;
            /** Path after the batch, renamed parent folders included. */
            readonly newPath: string;
            readonly status: ResultStatus;
            /** The plan's reason for `skipped` and `excluded`; `missing`, `kindChanged`, `changed`, `occupied`, `trashFailed` or `ioFailed` otherwise. */
            readonly reason: string | null;
        }

        interface Result {
            /** Batch of the undo journal; null when nothing was to be renamed. */
            readonly batchId: string | null;
            readonly counts: { readonly [status in ResultStatus]: number };
            /** One per plan item, in the same order. */
            readonly items: ResultItem[];
            readonly undoable: boolean;
        }

        interface UndoItem {
            /** Path before the undo. */
            readonly path: string;
            /** Path after the undo. */
            readonly newPath: string;
            readonly status: 'restored' | 'stale' | 'failed';
            readonly reason: string | null;
        }

        interface UndoResult {
            readonly batchId: string;
            readonly state: 'restored' | 'recoveryRequired';
            readonly counts: { readonly restored: number; readonly stale: number; readonly failed: number };
            readonly items: UndoItem[];
            /** True while some items can still be undone (failed ones, for instance). */
            readonly undoable: boolean;
        }

        interface HistoryEntry {
            readonly batchId: string;
            readonly source: 'script' | 'explorer';
            readonly state: 'committed' | 'partial' | 'rejected' | 'restored' | 'recoveryRequired';
            /** Milliseconds since the epoch. */
            readonly createdAt: number;
            /** Milliseconds since the epoch. */
            readonly updatedAt: number;
            readonly counts: { readonly renamed: number; readonly notRenamed: number; readonly restored: number };
            readonly undoable: boolean;
        }
    }

    /**
     * Rhino's files module (FilesModule and its prototype, the host's Files object): same argument counts, path
     * resolution (java.io.File, relative to cwd()), conversions and errors (a Java exception is an Error named after
     * its class). The file operations run synchronously in this process with node:fs, so the plugin's Android file
     * access applies; open, toFile and readAssets go through the Java facade (java_interop) and return Promises of
     * handles the caller releases, and the relative paths of open and toFile resolve against the script's source directory
     * (engines.myEngine().hostCwd), which the host can reach, not against cwd(). files.batchRename goes through the Batch Rename plugin and returns Promises.
     */
    export interface FilesModule {
      /** Batch renaming through the Batch Rename plugin (capability batch_rename). */
      readonly batchRename: FilesBatchRename;
      /** Environment.getExternalStorageDirectory() of this Android user. */
      readonly sdcardPath: string;
      getSdcardPath(): string;
      /** The working directory of the execution (process.cwd()). */
      cwd(): Promise<string>;
      /** The absolute path, or null without a path (or above /). */
      path(relativePath?: string | null): Promise<string | null>;
      nonNullPath(relativePath: string): Promise<string>;
      join(base: string, ...paths: string[]): string;
      /** PFiles.open: a PReadableTextFile / PWritableTextFile handle (call("read"), call("write", [text]), call("close")). */
      open(path: string, mode?: "r" | "w" | "a" | string | null, encoding?: TextEncoding | null, bufferSize?: number | null): Promise<JavaHandle>;
      /** A java.io.File handle of the resolved path. */
      toFile(path: string): Promise<JavaHandle>;
      create(path: string): Promise<boolean>;
      createIfNotExists(path: string): Promise<boolean>;
      createWithDirs(path: string): Promise<boolean>;
      exists(path: string): Promise<boolean>;
      ensureDir(path: string): Promise<boolean>;
      read(path: string, encoding?: TextEncoding): Promise<string>;
      /** A file of the host app's assets. */
      readAssets(fileName: string, encoding?: TextEncoding): Promise<string>;
      /** Unsigned bytes (Rhino: a signed Java byte[]). */
      readBytes(path: string): Promise<Uint8Array>;
      write(path: string, text: unknown, encoding?: TextEncoding): Promise<void>;
      append(path: string, text: unknown, encoding?: TextEncoding): Promise<void>;
      writeBytes(path: string, bytes: Bytes): Promise<void>;
      appendBytes(path: string, bytes: Bytes): Promise<void>;
      copy(pathFrom: string, pathTo: string): Promise<boolean>;
      rename(path: string, newName: string): Promise<boolean>;
      renameWithoutExtension(path: string, newName: string): Promise<boolean>;
      move(path: string, newPath: string): Promise<boolean>;
      getExtension(fileName: string): string;
      getName(filePath: string): string;
      getNameWithoutExtension(filePath: string): string;
      remove(path: string): Promise<boolean>;
      removeDir(path: string): Promise<boolean>;
      listDir(path: string, filter?: ListDirFilter): Promise<string[]>;
      isFile(path: string): Promise<boolean>;
      isDir(path: string): Promise<boolean>;
      isEmptyDir(path: string): Promise<boolean>;
      getHumanReadableSize(bytes: number, useIecIdentifier?: boolean): string;
      formatSizeWithUnit(bytes: number): string;
      getSimplifiedPath(path: string): Promise<string>;
    }
  }
// END GENERATED FILE TYPES

// BEGIN GENERATED DATABASE TYPES
export namespace RuntimeDatabase {
    export type SqlParam = string | number | boolean | null;

    export interface OpenOptions extends AutomationCallOptions {
      readonly name: string;
    }

    export interface RunResult {
      readonly rowsAffected: number | null;
      readonly insertId: number | null;
    }

    export type Row = Readonly<Record<string, JsonValue>>;

    export interface TransactionOperation {
      readonly type: "exec" | "run" | "get" | "all";
      readonly sql: string;
      readonly params?: readonly SqlParam[];
    }

    export type TransactionResult = undefined | RunResult | Row | readonly Row[] | null;

    export interface DatabaseHandle {
      readonly id: string;
      readonly name: string;
      exec(sql: string, params?: readonly SqlParam[], options?: AutomationCallOptions): Promise<void>;
      run(sql: string, params?: readonly SqlParam[], options?: AutomationCallOptions): Promise<RunResult>;
      get(sql: string, params?: readonly SqlParam[], options?: AutomationCallOptions): Promise<Row | null>;
      all(sql: string, params?: readonly SqlParam[], options?: AutomationCallOptions): Promise<readonly Row[]>;
      transaction(operations: readonly TransactionOperation[], options?: AutomationCallOptions): Promise<readonly TransactionResult[]>;
      close(options?: AutomationCallOptions): Promise<boolean>;
    }

    export interface DatabaseModule {
      open(name: string, options?: AutomationCallOptions): Promise<DatabaseHandle>;
      open(options: OpenOptions): Promise<DatabaseHandle>;
    }
  }
export namespace RuntimeSqlite {
    export interface SQLiteModule {
      (name: string, options?: AutomationCallOptions): Promise<RuntimeDatabase.DatabaseHandle>;
      (options: RuntimeDatabase.OpenOptions): Promise<RuntimeDatabase.DatabaseHandle>;
      open(name: string, options?: AutomationCallOptions): Promise<RuntimeDatabase.DatabaseHandle>;
      open(options: RuntimeDatabase.OpenOptions): Promise<RuntimeDatabase.DatabaseHandle>;
    }
  }
// END GENERATED DATABASE TYPES

// BEGIN GENERATED SENSORS TYPES
export namespace RuntimeSensors {
    /** Rhino's sensor names (RuntimeDatabase.register / getSensor also take any lower-case Sensor.TYPE_ name, e.g. "step_counter"). */
    export type SensorType = "accelerometer" | "gyroscope" | "light" | "ambient_temperature" | "gravity" | "linear_acceleration"
      | "magnetic_field" | "orientation" | "pressure" | "proximity" | "relative_humidity" | "temperature";

    export interface SensorInfo {
      readonly type: SensorType;
      readonly name: string;
      readonly vendor?: string;
      readonly version?: number;
      readonly resolution?: number;
      readonly power?: number;
      readonly minDelayUs?: number;
      readonly maxDelayUs?: number;
    }

    export interface SensorEvent {
      readonly type: SensorType;
      readonly timestamp: number;
      readonly accuracy: number;
      readonly values: readonly number[];
    }

    export interface SensorOptions extends AutomationCallOptions {
      /** Rhino's RuntimeDatabase.delay (0..3); replaces samplingIntervalMs. */
      delay?: number;
      samplingIntervalMs?: number;
      intervalMs?: number;
      maxQueueSize?: number;
      drainIntervalMs?: number;
    }

    export interface SensorSubscription {
      /** Present when the host negotiated pushed events. */
      readonly subscriptionId?: string;
      on(event: "event", listener: (event: SensorEvent) => void): this;
      once(event: "event", listener: (event: SensorEvent) => void): this;
      off(event: "event", listener: (event: SensorEvent) => void): this;
      on(event: "close" | "accuracy" | "error", listener: (event: unknown) => void): this;
      once(event: "close" | "accuracy" | "error", listener: (event: unknown) => void): this;
      off(event: "close" | "accuracy" | "error", listener: (event: unknown) => void): this;
      readonly id: string;
      readonly type: SensorType;
      readonly closed: boolean;
      /** Resolves after native registration. AbortSignal remains active until close. */
      readonly ready: Promise<void>;
      close(options?: AutomationCallOptions): Promise<void>;
    }

    /** The default sensor of a name in the startup snapshot (the bean properties of android.hardware.Sensor). */
    export interface RhinoSensorInfo {
      readonly name: string;
      readonly vendor: string;
      readonly version: number;
      readonly type: number;
      readonly stringType: string;
      readonly maximumRange: number;
      readonly resolution: number;
      readonly power: number;
      readonly minDelay: number;
      readonly maxDelay: number;
      readonly reportingMode: number;
      readonly wakeUpSensor: boolean;
      readonly fifoMaxEventCount: number;
      readonly fifoReservedEventCount: number;
    }

    /** The first argument of "change": the sample with its sensor. */
    export interface RhinoSensorEvent extends SensorEvent {
      readonly sensor: RhinoSensorInfo;
    }

    /** Rhino's Timer surface over this thread's timers (numeric ids). */
    export interface RhinoTimer {
      setTimeout(callback: (...args: any[]) => void, delay?: number, ...args: any[]): number;
      clearTimeout(id: number): boolean;
      setInterval(callback: (...args: any[]) => void, interval?: number, ...args: any[]): number;
      clearInterval(id: number): boolean;
      setImmediate(callback: (...args: any[]) => void, ...args: any[]): number;
      clearImmediate(id: number): boolean;
      hasPendingCallbacks(): boolean;
      removeAllCallbacks(): void;
    }

    /**
     * Rhino's EventEmitter (org.autojs.autojs.core.eventloop.EventEmitter): listeners run in order when emitted, a sticky
     * event reaches listeners added later, at most getMaxListeners() listeners per event (0: no limit), and newListener /
     * removeListener events are emitted.
     */
    export interface RhinoEventEmitter {
      on(eventName: string, listener: (...args: any[]) => void): this;
      addListener(eventName: string, listener: (...args: any[]) => void): this;
      prependListener(eventName: string, listener: (...args: any[]) => void): this;
      prependOnceListener(eventName: string, listener: (...args: any[]) => void): this;
      removeListener(eventName: string, listener: (...args: any[]) => void): this;
      removeAllListeners(eventName?: string): this;
      emit(eventName: string, ...args: any[]): boolean;
      emitSticky(eventName: string, ...args: any[]): boolean;
      eventNames(): string[];
      listenerCount(eventName: string): number;
      listeners(eventName: string): Array<(...args: any[]) => void>;
      getMaxListeners(): number;
      setMaxListeners(maxListeners: number): this;
      getTimer(): RhinoTimer;
    }

    /** Returned by RuntimeDatabase.register: "change" (event, ...values), "accuracy_change" (accuracy), "error" (host failures). */
    export interface SensorEventEmitter extends RhinoEventEmitter {
      once(eventName: string, listener: (...args: any[]) => void): this;
      on(eventName: "change", listener: (event: RhinoSensorEvent, ...values: number[]) => void): this;
      on(eventName: "accuracy_change", listener: (accuracy: number) => void): this;
      on(eventName: string, listener: (...args: any[]) => void): this;
      unregister(): void;
    }

    export interface SensorsModule extends RhinoEventEmitter {
      readonly policy: {
        readonly maxSubscriptions: number;
        readonly minSamplingIntervalMs: number;
        readonly defaultSamplingIntervalMs: number;
        readonly maxSamplingIntervalMs: number;
        readonly defaultTimeoutMs: number;
        readonly drainIntervalMs: number;
        readonly defaultMaxQueueSize: number;
        readonly hardMaxQueueSize: number;
      };

      getAvailableSensors(options?: AutomationCallOptions): Promise<readonly SensorInfo[]>;
      /** Uses a temporary subscription; releases it on sample, timeout or abort. */
      once(type: SensorType, options?: SensorOptions): Promise<SensorEvent>;
      /** Rhino's EventEmitter once when the second argument is a function. */
      once(eventName: string, listener: (...args: any[]) => void): this;
      /** Rhino's delay constants: normal 3, ui 2, game 1, fastest 0 (sampled at the game rate). */
      readonly delay: { readonly normal: 3; readonly ui: 2; readonly game: 1; readonly fastest: 0 };
      /** When true, register of a missing sensor emits "unsupported_sensor" and returns an emitter that never fires. */
      ignoresUnsupportedSensor: boolean;
      /**
       * Rhino's RuntimeDatabase.register (requires sensors): null when the device has no such sensor. delay is one of RuntimeDatabase.delay
       * (default normal) or a sampling period in microseconds. Host failures reach the emitter's "error" listeners, else a
       * console warning; at most policy.maxSubscriptions sensors are active at once.
       */
      register(sensorName: string, delay?: number): SensorEventEmitter | null;
      unregister(emitter: SensorEventEmitter | null | undefined): void;
      unregisterAll(): void;
      getSensor(sensorName: string): RhinoSensorInfo | null;
      subscribe(type: SensorType, callback?: (event: SensorEvent) => void, options?: SensorOptions): SensorSubscription;
    }
  }
// END GENERATED SENSORS TYPES

// BEGIN GENERATED SHELL TYPES
export namespace RuntimeShell {
    interface ShellExecOptions extends AutomationCallOptions {
      root?: boolean;
      shizuku?: boolean;
      /** Alias of shizuku. */
      adb?: boolean;
      pty?: boolean;
      /** Host-app path; relative paths use the host script working directory. */
      cwd?: string;
      env?: Readonly<Record<string, string>>;
      /** Client-side capture bound for exec; further bytes are drained and marked truncated. */
      maxOutputBytes?: number;
    }
    interface ShellSpawnOptions extends ShellExecOptions {
      /** Process lifetime; 0 or omitted means until exit, explicit close or execution shutdown. */
      timeoutMs?: number;
      drainIntervalMs?: number;
    }
    interface ShellOpenOptions extends ShellSpawnOptions { cmd?: string; }
    interface ShellAccessOptions { root?: boolean; shizuku?: boolean; adb?: boolean; }
    interface ShellAccessReport {
      readonly shell: boolean; readonly root: boolean; readonly shizuku: boolean;
      readonly missingCapabilities: readonly string[];
    }
    interface ShellAccessState {
      readonly shell: boolean; readonly rootAvailable: boolean;
      readonly shizukuRunning: boolean; readonly shizukuGranted: boolean; readonly shizuku: boolean;
      /** Rhino shizuku.isInstalled / hasService / isOperational; absent before AutoJs6 6.8.0. */
      readonly shizukuInstalled?: boolean; readonly shizukuHasService?: boolean; readonly shizukuOperational?: boolean;
      readonly uid: number; readonly missingCapabilities: readonly string[];
    }
    interface ShellResult {
      readonly code: number; readonly stdout: string; readonly stderr: string;
      readonly timedOut: boolean; readonly truncated: boolean;
    }
    /** Rhino command: an array runs its lines in one RuntimeShell. */
    type ShellCommand = string | readonly string[];
    /**
     * Rhino command arguments: `{l: true, maxDepth: 2}` or `"l|max-depth=2"` become `-l --max-depth 2`;
     * the keys root, adb and exit set the route and append "exit" as in Rhino.
     */
    type ShellCommandArguments = string | Readonly<Record<string, string | number | boolean | null | undefined>>;
    /** Rhino AbstractShell.Result: each line ends with "\n"; output on stderr turns exit code 0 into 1. */
    interface ShellCommandResult {
      readonly code: number; readonly result: string; readonly error: string;
      readonly timedOut: boolean; readonly truncated: boolean;
    }
    /** Defaults of execCommand, spawn and the global key / input functions; null clears one. */
    interface ShellDefaultOptions { root?: boolean | null; adb?: boolean | null; }
    interface ShizukuState {
      readonly isInstalled: boolean; readonly hasService: boolean; readonly isRunning: boolean;
      readonly hasPermission: boolean; readonly isOperational: boolean;
    }
    interface OutputChunk extends Uint8Array { toString(encoding?: string, start?: number, end?: number): string; }
    /** Real node:stream objects; this portable declaration covers their common streaming operations. */
    interface OutputStream<T = OutputChunk> extends AsyncIterable<T> {
      on(event: 'data', listener: (data: T) => void): this;
      on(event: 'end' | 'close' | 'readable', listener: () => void): this;
      on(event: 'error', listener: (error: Error) => void): this;
      once(event: 'data', listener: (data: T) => void): this;
      once(event: 'end' | 'close' | 'readable', listener: () => void): this;
      once(event: 'error', listener: (error: Error) => void): this;
      setEncoding(encoding: string): OutputStream<string>;
      read(size?: number): T | null;
      pause(): this; resume(): this;
      pipe<U extends InputStream>(destination: U): U;
      destroy(error?: Error): this;
      readonly readableEnded: boolean; readonly readableLength: number; readonly readableHighWaterMark: number;
    }
    interface InputStream {
      write(data: string | Uint8Array, callback?: (error?: Error | null) => void): boolean;
      end(callback?: (error?: Error | null) => void): this;
      end(data: string | Uint8Array, callback?: (error?: Error | null) => void): this;
      on(event: 'drain' | 'finish' | 'close', listener: () => void): this;
      on(event: 'error', listener: (error: Error) => void): this;
      destroy(error?: Error): this;
      readonly writableFinished: boolean;
    }
    interface ShellProcess {
      readonly id: string; readonly pid: number; readonly command: string;
      readonly mode: 'sh' | 'root' | 'adb' | 'adb+root';
      readonly closed: boolean; readonly killed: boolean; readonly exitCode: number | null;
      readonly timedOut: boolean;
      readonly ready: Promise<void>; readonly exited: Promise<number>;
      readonly stdin: InputStream; readonly stdout: OutputStream; readonly stderr: OutputStream;
      readLine(): Promise<string | null>; readErrorLine(): Promise<string | null>;
      write(data: string | Uint8Array): Promise<ShellProcess>;
      writeLine(text: string): Promise<ShellProcess>; closeInput(): Promise<ShellProcess>;
      waitFor(): Promise<number>; waitFor(timeoutMs: number): Promise<number | null>;
      /** Terminates the process tree; consume output to receive remaining data and exit. */
      kill(): Promise<boolean>;
      /** Releases the process and discards undrained host output; safe to repeat. */
      close(): Promise<boolean>;
      on(event: 'output' | 'errorOutput', listener: (line: string) => void): this;
      on(event: 'exit' | 'close', listener: (code: number | null) => void): this;
      on(event: 'error', listener: (error: Error) => void): this;
      once(event: 'output' | 'errorOutput', listener: (line: string) => void): this;
      once(event: 'exit' | 'close', listener: (code: number | null) => void): this;
      once(event: 'error', listener: (error: Error) => void): this;
      off(event: string, listener: (...args: any[]) => void): this;
      removeAllListeners(event?: string): this;
      addListener(event: string, listener: (...args: any[]) => void): this;
      removeListener(event: string, listener: (...args: any[]) => void): this;
      prependListener(event: string, listener: (...args: any[]) => void): this;
      prependOnceListener(event: string, listener: (...args: any[]) => void): this;
      listenerCount(event: string): number;
      isAlive(): boolean;
      /** Rhino names: stdout, stderr and stdin; reading a stream directly excludes readLine / readErrorLine on it. */
      getInputStream(): OutputStream;
      getErrorStream(): OutputStream;
      getOutputStream(): InputStream;
      toString(): string;
    }
    interface ShellModule {
      exec(command: string, options?: ShellExecOptions): Promise<ShellResult>;
      execRoot(command: string, options?: ShellExecOptions): Promise<ShellResult>;
      execShizuku(command: string, options?: ShellExecOptions): Promise<ShellResult>;
      execFile(path: string, args?: readonly string[], options?: ShellExecOptions): Promise<ShellResult>;
      /** Synchronous project grant report; use getAccess for Android service/permission state. */
      checkAccess(options?: ShellAccessOptions): ShellAccessReport;
      getAccess(options?: AutomationCallOptions): Promise<ShellAccessState>;
      requestShizukuPermission(options?: AutomationCallOptions): Promise<boolean>;
      setDefaultTimeout(ms: number): number;
      /** A boolean is Rhino's root flag; absent root / adb follow setDefaultOptions. */
      spawn(command: ShellCommand, options?: ShellSpawnOptions | boolean): ShellProcess;
      open(options?: ShellOpenOptions): ShellProcess;
      /**
       * Rhino shell(command, arguments?, withRoot?): root through su, adb through Shizuku ("su -c" when both);
       * a leading "adb shell" is dropped. A command that cannot start resolves with its error.
       */
      execCommand(command: ShellCommand, argumentsOrRoot?: ShellCommandArguments | boolean | number, withRoot?: boolean | number): Promise<ShellCommandResult>;
      /** The text execCommand runs; root adds a leading "su" line. */
      getCommand(command: ShellCommand, argumentsOrRoot?: ShellCommandArguments | boolean | number, withRoot?: boolean | number): string;
      /** The "am" arguments of a JSON intent, as app.intentToShell. */
      fromIntent(request: RuntimeApp.IntentRequest | RuntimeApp.IntentDescriptor): string;
      /** "am force-stop" through root for an alias, package name or application label; false without root. */
      kill(target: string): Promise<boolean>;
      setDefaultOptions(options?: ShellDefaultOptions | null): void;
      isRootAvailable(): Promise<boolean>;
      /** The resumed activity read with root from "dumpsys activity activities"; "" without root. */
      currentPackage(): Promise<string>;
      currentActivity(): Promise<string>;
      currentComponent(): Promise<string>;
      /** Rhino global key functions: "input keyevent" through a usable Shizuku, else root. */
      Menu(): Promise<void>;
      Home(): Promise<void>;
      Back(): Promise<void>;
      Up(): Promise<void>;
      Down(): Promise<void>;
      Left(): Promise<void>;
      Right(): Promise<void>;
      OK(): Promise<void>;
      VolumeUp(): Promise<void>;
      VolumeDown(): Promise<void>;
      Power(): Promise<void>;
      Camera(): Promise<void>;
      /** A key code, a KeyEvent name with or without "KEYCODE_", or "0x" hexadecimal; unknown names reject. */
      KeyCode(keyCode: number | string): Promise<void>;
      /** Rhino global input functions: root, or Shizuku after setDefaultOptions({adb: true}); results are not reported. */
      Text(text: string): Promise<void>;
      Input(text: string): Promise<void>;
      /** Coordinates scale from SetScreenMetrics to the device size. */
      Tap(x: number, y: number): Promise<void>;
      Swipe(x1: number, y1: number, x2: number, y2: number, duration?: number): Promise<void>;
      Screencap(path: string): Promise<void>;
      SetScreenMetrics(width: number, height: number): void;
    }
    interface ShizukuModule {
      (command: string, options?: ShellExecOptions): Promise<ShellResult>;
      exec(command: string, options?: ShellExecOptions): Promise<ShellResult>;
      spawn(command: ShellCommand, options?: ShellSpawnOptions | boolean): ShellProcess;
      open(options?: ShellOpenOptions): ShellProcess;
      checkAccess(options?: ShellAccessOptions): ShellAccessReport;
      getAccess(options?: AutomationCallOptions): Promise<ShellAccessState>;
      requestPermission(options?: AutomationCallOptions): Promise<boolean>;
      /** Rhino shizuku(command, arguments?): always through Shizuku; root is ignored. */
      execCommand(command: ShellCommand, argumentsOrRoot?: ShellCommandArguments | boolean | number, withRoot?: boolean | number): Promise<ShellCommandResult>;
      getCommand(command: ShellCommand, argumentsOrRoot?: ShellCommandArguments | boolean | number, withRoot?: boolean | number): string;
      kill(target: string): Promise<boolean>;
      /** Read through Shizuku from "dumpsys activity activities"; the activity is a full class name. */
      currentPackage(): Promise<string>;
      currentActivity(): Promise<string>;
      currentComponent(): Promise<string>;
      isInstalled(): Promise<boolean>;
      hasService(): Promise<boolean>;
      isRunning(): Promise<boolean>;
      hasPermission(): Promise<boolean>;
      isOperational(): Promise<boolean>;
      /** Read on every access. */
      readonly state: Promise<ShizukuState>;
    }
  }
// END GENERATED SHELL TYPES

// BEGIN GENERATED EVENT TYPES
export namespace RuntimeEvents {
    export interface EventBase { readonly type: string; readonly time: number; readonly source: string; }
    export interface NotificationEvent extends EventBase {
      readonly type: "notification";
      readonly id: number;
      readonly key: string;
      readonly packageName: string;
      readonly tag: string | null;
      readonly title: string;
      readonly text: string;
      readonly postTime: number;
    }
    export interface ToastEvent extends EventBase {
      readonly type: "toast";
      readonly packageName: string;
      readonly text: string;
    }
    export interface KeyEvent extends EventBase {
      readonly type: "key";
      readonly key: string;
      readonly keyCode: number;
      readonly action: "up" | "down";
      readonly repeatCount: number;
      readonly eventTime: number;
    }
    export interface BatteryEvent extends EventBase {
      readonly type: "battery_changed";
      readonly level: number;
      readonly scale: number;
      readonly percent: number;
      readonly isCharging: boolean;
    }
    export interface ObserveOptions extends AutomationCallOptions {
      /** Polling interval for Bun/Workers, default 100 ms, in 25..60000. */
      drainIntervalMs?: number;
    }
    export interface OverflowEvent extends EventBase { readonly type: "overflow"; readonly dropped: number; }
    export interface CloseEvent extends EventBase { readonly type: "close"; readonly reason: string; }
    export type Event = NotificationEvent | ToastEvent | KeyEvent | BatteryEvent | OverflowEvent | CloseEvent | EventBase;
    export interface EventMap {
      notification: NotificationEvent;
      toast: ToastEvent;
      key: KeyEvent;
      battery_changed: BatteryEvent;
      screen_on: EventBase;
      screen_off: EventBase;
      close: CloseEvent;
      overflow: OverflowEvent;
      error: Error;
      event: Event;
    }
    export interface Listeners {
      on<K extends keyof EventMap>(event: K, listener: (event: EventMap[K]) => void): this;
      once<K extends keyof EventMap>(event: K, listener: (event: EventMap[K]) => void): this;
      off<K extends keyof EventMap>(event: K, listener: (event: EventMap[K]) => void): this;
    }
    export interface Subscription extends Listeners {
      readonly id: string;
      readonly source: "notification" | "toast" | "key" | "broadcast";
      readonly closed: boolean;
      drainEvents(options?: AutomationCallOptions): Promise<readonly Event[]>;
      close(options?: AutomationCallOptions): Promise<boolean>;
    }
    export interface TouchEvent extends EventBase { readonly type: "touch"; readonly x: number; readonly y: number; }
    /** Rhino's EventEmitter on a Node EventEmitter: emitSticky reaches later listeners at once. */
    export interface RhinoEmitter {
      on(event: string | symbol, listener: (...args: any[]) => void): this;
      once(event: string | symbol, listener: (...args: any[]) => void): this;
      addListener(event: string | symbol, listener: (...args: any[]) => void): this;
      prependListener(event: string | symbol, listener: (...args: any[]) => void): this;
      prependOnceListener(event: string | symbol, listener: (...args: any[]) => void): this;
      off(event: string | symbol, listener: (...args: any[]) => void): this;
      removeListener(event: string | symbol, listener: (...args: any[]) => void): this;
      removeAllListeners(event?: string | symbol): this;
      emit(event: string | symbol, ...args: unknown[]): boolean;
      emitSticky(event: string | symbol, ...args: unknown[]): boolean;
      eventNames(): (string | symbol)[];
      listenerCount(event: string | symbol): number;
      getTimer(): unknown;
    }
    /** Rhino's events.broadcast: emit reaches the broadcast listeners of every script (this one's too). */
    export interface Broadcast {
      emit(event: string, ...args: unknown[]): Promise<boolean>;
      on(event: string, listener: (...args: any[]) => void): this;
      addListener(event: string, listener: (...args: any[]) => void): this;
      once(event: string, listener: (...args: any[]) => void): this;
      off(event: string, listener: (...args: any[]) => void): this;
      removeListener(event: string, listener: (...args: any[]) => void): this;
      removeAllListeners(event?: string): this;
      listenerCount(event: string): number;
      eventNames(): (string | symbol)[];
    }
    export interface EventsModule extends Listeners {
      /** Requires events + events.notification and Android notification-listener access. */
      observeNotification(options?: ObserveOptions): Promise<Subscription>;
      /** Requires events + events.toast and accessibility. Observes external apps' Toast messages. */
      observeToast(options?: ObserveOptions): Promise<Subscription>;
      /** Requires events + events.key and accessibility. Never intercepts hardware keys. */
      observeKey(options?: ObserveOptions): Promise<Subscription>;
      /** Requires events. on/once for screen or battery also starts this subscription. */
      observeBroadcasts(options?: ObserveOptions): Promise<Subscription>;
      /** Closes this client's sources and removes module listeners. Script termination also releases sources. */
      close(options?: AutomationCallOptions): Promise<void>;
      /**
       * Rhino's events module (api-coverage P3.4). Key events also reach the key name, __key_down__#name / __key_up__#name
       * and key_down / key_up (keyCode, event); sticky events reach later listeners at once; an error event without
       * listeners is not thrown.
       */
      on(event: string | symbol, listener: (...args: any[]) => void): this;
      once(event: string | symbol, listener: (...args: any[]) => void): this;
      off(event: string | symbol, listener: (...args: any[]) => void): this;
      addListener(event: string | symbol, listener: (...args: any[]) => void): this;
      prependListener(event: string | symbol, listener: (...args: any[]) => void): this;
      prependOnceListener(event: string | symbol, listener: (...args: any[]) => void): this;
      removeListener(event: string | symbol, listener: (...args: any[]) => void): this;
      removeAllListeners(event?: string | symbol): this;
      emit(event: string | symbol, ...args: unknown[]): boolean;
      emitSticky(event: string | symbol, ...args: unknown[]): boolean;
      eventNames(): (string | symbol)[];
      getMaxListeners(): number;
      setMaxListeners(count: number): this;
      listenerCount(event: string | symbol): number;
      listeners(event: string | symbol): Function[];
      emitter(): RhinoEmitter;
      getTimer(): unknown;
      readonly broadcast: Broadcast;
      /** Needs observeKey for the events; key is a key name such as volume_up. */
      onKeyDown(key: string, listener: (event: KeyEvent) => void): this;
      onceKeyDown(key: string, listener: (event: KeyEvent) => void): this;
      removeAllKeyDownListeners(key: string): this;
      onKeyUp(key: string, listener: (event: KeyEvent) => void): this;
      onceKeyUp(key: string, listener: (event: KeyEvent) => void): this;
      removeAllKeyUpListeners(key: string): this;
      /** Consumes the keys while enabled: all (enabled) or one key name (key, enabled). Requires events.key.intercept (never implied) and accessibility. */
      setKeyInterceptionEnabled(enabled: boolean): Promise<void>;
      setKeyInterceptionEnabled(key: string, enabled: boolean): Promise<void>;
      /** Requires events + events.touch (never implied) and Root or Shizuku. One event per position change, at most one per touch event timeout. */
      observeTouch(options?: ObserveOptions): Promise<Subscription>;
      onTouch(listener: (event: TouchEvent) => void): this;
      removeAllTouchListeners(): this;
      /** 10 ms by default. */
      getTouchEventTimeout(): number;
      setTouchEventTimeout(millis: number): void;
      onNotification(listener: (event: NotificationEvent) => void): this;
      onToast(listener: (event: ToastEvent) => void): this;
      removeNotificationObserver(): Promise<void>;
      removeToastObserver(): Promise<void>;
    }
  }
export namespace RuntimeNotifications {
    export type NotificationId = number;
    export type NotificationPriority = "min" | "low" | "default" | "high" | "max" | -2 | -1 | 0 | 1 | 2;

    export interface NotifyOptions {
      id?: NotificationId;
      title?: string;
      text?: string;
      channel?: string;
      channelName?: string;
      ongoing?: boolean;
      priority?: NotificationPriority;
    }

    export interface NotificationSettingsOptions extends AutomationCallOptions {
      dryRun?: boolean;
    }

    export interface NotificationPermissionStatus {
      readonly schema: "autojs6-node-notification-permission-status-v1";
      readonly sdkInt: number;
      readonly notificationsEnabled: boolean;
      readonly postNotificationsPermissionRequired: boolean;
      readonly postNotificationsPermissionGranted: boolean;
      readonly canOpenSettings: boolean;
    }

    export interface NotificationSettingsResult extends NotificationPermissionStatus {
      readonly opened: boolean;
      readonly dryRun: boolean;
      readonly action: string;
      readonly reason: string;
    }

    /** Rhino notice.config presets: defaults of this thread (title, text, channel and channelName feed notify). */
    export interface NoticePreset {
      useScriptNameAsDefaultChannelId?: boolean | null;
      useDynamicDefaultNotificationId?: boolean | null;
      enableChannelInvalidModificationWarnings?: boolean | null;
      defaultTitle?: string | null;
      defaultContent?: string | null;
      defaultBigContent?: string | null;
      defaultAppendScriptName?: unknown;
      defaultAutoCancel?: boolean | null;
      defaultIsSilent?: boolean | null;
      defaultPriority?: unknown;
      defaultChannelId?: string | null;
      defaultChannelName?: string | null;
      defaultChannelDescription?: string | null;
      defaultImportanceForChannel?: unknown;
      defaultEnableVibrationForChannel?: boolean | null;
      defaultVibrationPatternForChannel?: unknown;
      defaultEnableLightsForChannel?: boolean | null;
      defaultLightColorForChannel?: unknown;
      defaultLockscreenVisibilityForChannel?: unknown;
    }

    export interface ChannelOptions {
      id?: string | number;
      channelId?: string | number;
      name?: string;
      description?: string;
      importance?: number;
      enableVibration?: boolean;
      vibrationPattern?: readonly number[];
      enableLights?: boolean;
      lightColor?: number;
      lockscreenVisibility?: number;
    }

    export interface Channel {
      readonly id: string;
      readonly name: string | null;
      readonly description: string | null;
      readonly importance: number;
      readonly [key: string]: JsonValue;
    }

    /**
     * Rhino notice.channel (Android 8+). An omitted id defaults as in Rhino: config defaultChannelId, else the script's
     * file name (such as "main.js"), or "script_channel" when useScriptNameAsDefaultChannelId is false.
     */
    export interface ChannelModule {
      create(channelId: string | number | ChannelOptions, options?: ChannelOptions | null, callOptions?: AutomationCallOptions): Promise<string>;
      createIfNeeded(channelId: string | number | ChannelOptions, options?: ChannelOptions | null, callOptions?: AutomationCallOptions): Promise<void>;
      contains(channelId: string | number, options?: AutomationCallOptions): Promise<boolean>;
      get(channelId: string | number, options?: AutomationCallOptions): Promise<Channel | null>;
      getAll(options?: AutomationCallOptions): Promise<readonly Channel[]>;
      remove(channelId: string | number, options?: AutomationCallOptions): Promise<boolean>;
    }

    export interface NotificationsModule {
      notify(options: NotifyOptions, callOptions?: AutomationCallOptions): Promise<NotificationId>;
      /** Posts a NotificationCompat.Builder handle of the Java facade (java_interop). */
      notify(builder: RuntimeJava.ObjectHandle, callOptions?: { id?: NotificationId }): Promise<NotificationId>;
      cancel(id: NotificationId, options?: AutomationCallOptions): Promise<void>;
      cancelAll(options?: AutomationCallOptions): Promise<void>;
      getPermissionStatus(options?: AutomationCallOptions): Promise<NotificationPermissionStatus>;
      openSettings(options?: NotificationSettingsOptions): Promise<NotificationSettingsResult>;
      openNotificationSettings(options?: NotificationSettingsOptions): Promise<NotificationSettingsResult>;
      isEnabled(options?: AutomationCallOptions): Promise<boolean>;
      /** Opens the notification settings and rejects when notifications are disabled (needs notifications.settings). */
      ensureEnabled(options?: AutomationCallOptions): Promise<void>;
      launchSettings(options?: AutomationCallOptions): Promise<void>;
      config(preset: NoticePreset): void;
      /** A NotificationCompat.Builder handle (java_interop), as Rhino's notice.getBuilder. */
      getBuilder(): Promise<RuntimeJava.ObjectHandle>;
      readonly builder: Promise<RuntimeJava.ObjectHandle>;
      readonly channel: ChannelModule;
    }
  }
// END GENERATED EVENT TYPES

// BEGIN GENERATED DEVICE DIALOG TYPES
export namespace RuntimeDevice {
    export interface DeviceModule {
      readonly sdkInt: number;
      /** The whole display's short side in pixels (Rhino's device.width; the same in both orientations). */
      readonly width: number;
      /** The whole display's long side in pixels. */
      readonly height: number;
      /** Density in dpi, as Rhino (densityDpi); the scale factor is DisplayMetrics.density of info().screen. */
      readonly density: number;
      readonly densityDpi: number;
      readonly release: string;
      readonly model: string;
      readonly brand: string;
      readonly product: string;
      readonly board: string;
      readonly bootloader: string;
      readonly hardware: string;
      readonly fingerprint: string;
      /** Build.DISPLAY, as Rhino's device.buildId; getBuildId() resolves Build.ID. */
      readonly buildId: string;
      readonly buildDisplay: string;
      readonly manufacturer: string;
      readonly device: string;
      readonly incremental: string;
      readonly baseOS: string;
      readonly securityPatch: string;
      readonly codename: string;
      /** The native page size in bytes (4096 or 16384). */
      readonly pageSize: number;
      /** "brand (manufacturer) / device (model) / release (sdkInt)", each suffix only when it differs. */
      digest(): string;
      /** ro.product.marketname, ro.semc.product.name, ro.config.marketing_name, ro.product.model, else model. */
      getMarketName(): string;
      /** Case-insensitive comparison with Build.MANUFACTURER. */
      isManufacturer(manufacturer: string): boolean;
      readonly manufacturers: DeviceManufacturers;
      readonly brands: DeviceBrands;
      readonly roms: DeviceRoms;
      /** Each read asks the host (Display.getRotation(): 0..3). */
      readonly rotation: Promise<number>;
      /** Each read asks the host (Configuration.ORIENTATION_*: 1 portrait, 2 landscape, 0 undefined). */
      readonly orientation: Promise<number>;
      /** Requires device.identifiers; null without the phone state permission. */
      readonly imei: Promise<string | null>;
      /** Requires device.identifiers. */
      readonly serial: Promise<string | null>;
      summary(options?: AutomationCallOptions): Promise<string>;
      getOrientation(options?: AutomationCallOptions): Promise<number>;
      getRotation(options?: AutomationCallOptions): Promise<number>;
      isScreenOff(options?: AutomationCallOptions): Promise<boolean>;
      isScreenPortrait(options?: AutomationCallOptions): Promise<boolean>;
      isScreenLandscape(options?: AutomationCallOptions): Promise<boolean>;
      isPowerSourceAC(options?: AutomationCallOptions): Promise<boolean>;
      isPowerSourceUSB(options?: AutomationCallOptions): Promise<boolean>;
      isPowerSourceWireless(options?: AutomationCallOptions): Promise<boolean>;
      isPowerSourceDock(options?: AutomationCallOptions): Promise<boolean>;
      getIpAddress(useIPv4?: boolean | null, options?: AutomationCallOptions): Promise<string>;
      getIpv6Address(options?: AutomationCallOptions): Promise<string>;
      getGatewayAddress(options?: AutomationCallOptions): Promise<string>;
      isActiveNetworkMetered(options?: AutomationCallOptions): Promise<boolean>;
      isConnectedOrConnecting(options?: AutomationCallOptions): Promise<boolean>;
      isWifiAvailable(options?: AutomationCallOptions): Promise<boolean>;
      isPointerLocationEnabled(options?: AutomationCallOptions): Promise<boolean>;
      isPointerLocationDisabled(options?: AutomationCallOptions): Promise<boolean>;
      /** Requires device.power; Root or Shizuku toggles the setting. Resolves whether the state is the requested one. */
      setPointerLocation(enabled: boolean, options?: AutomationCallOptions): Promise<boolean>;
      setPointerLocationEnabled(options?: AutomationCallOptions): Promise<boolean>;
      setPointerLocationDisabled(options?: AutomationCallOptions): Promise<boolean>;
      togglePointerLocation(options?: AutomationCallOptions): Promise<boolean>;
      hasReadPhoneStatePermission(options?: AutomationCallOptions): Promise<boolean>;
      /** Rejects when AutoJs6 lacks the phone state permission. */
      ensureReadPhoneStatePermission(options?: AutomationCallOptions): Promise<void>;
      /** The hardware identifiers require device.identifiers (never implied by device). */
      getIMEI(options?: AutomationCallOptions): Promise<string | null>;
      getSerial(options?: AutomationCallOptions): Promise<string | null>;
      getAndroidId(useSystemId?: boolean, options?: AutomationCallOptions): Promise<string>;
      getMacAddress(options?: AutomationCallOptions): Promise<string | null>;
      getSharedDeviceId(options?: AutomationCallOptions): Promise<string | null>;
      /** Requires device.power. PowerManager wake lock flags; without a timeout the lock is held until cancelKeepingAwake or the end of the execution. */
      keepAwake(flags: number, timeoutMs?: number, options?: AutomationCallOptions): Promise<void>;
      keepAwake(flags: number, options?: AutomationCallOptions): Promise<void>;
      /** Requires device.power. Keeps the screen on at a dimmed level. */
      keepScreenDim(timeoutMs?: number, options?: AutomationCallOptions): Promise<void>;
      keepScreenDim(options?: AutomationCallOptions): Promise<void>;
      wakeUpIfNeeded(options?: AutomationCallOptions): Promise<void>;
      cancelVibration(options?: AutomationCallOptions): Promise<void>;
      /** Live host snapshot. Synchronous properties above describe script startup. */
      info(options?: AutomationCallOptions): Promise<DeviceInfo>;
      /** Full live snapshot, also available in Bun without changing its legacy info() format. */
      getInfo(options?: AutomationCallOptions): Promise<DeviceInfo>;
      getWidth(options?: AutomationCallOptions): Promise<number>;
      getHeight(options?: AutomationCallOptions): Promise<number>;
      getDensity(options?: AutomationCallOptions): Promise<number>;
      getDensityDpi(options?: AutomationCallOptions): Promise<number>;
      getBrightness(options?: AutomationCallOptions): Promise<number>;
      getBrightnessMode(options?: AutomationCallOptions): Promise<number>;
      getBattery(options?: AutomationCallOptions): Promise<number>;
      isCharging(options?: AutomationCallOptions): Promise<boolean>;
      getSdkInt(options?: AutomationCallOptions): Promise<number>;
      getRelease(options?: AutomationCallOptions): Promise<string>;
      getModel(options?: AutomationCallOptions): Promise<string>;
      getBrand(options?: AutomationCallOptions): Promise<string>;
      getProduct(options?: AutomationCallOptions): Promise<string>;
      getBoard(options?: AutomationCallOptions): Promise<string>;
      getBootloader(options?: AutomationCallOptions): Promise<string>;
      getHardware(options?: AutomationCallOptions): Promise<string>;
      getFingerprint(options?: AutomationCallOptions): Promise<string>;
      getBuildId(options?: AutomationCallOptions): Promise<string>;
      getTotalMem(options?: AutomationCallOptions): Promise<number>;
      getAvailMem(options?: AutomationCallOptions): Promise<number>;
      /** Requires device.power and Android's modify-system-settings permission; value 0..255. */
      setBrightness(value: number, options?: AutomationCallOptions): Promise<void>;
      setBrightnessMode(mode: 0 | 1, options?: AutomationCallOptions): Promise<void>;
      /** Requires device.power. Without a timeout the lock is held until cancelKeepingAwake; script exit also releases it. */
      keepScreenOn(timeoutMs?: number, options?: AutomationCallOptions): Promise<void>;
      keepScreenOn(options?: AutomationCallOptions): Promise<void>;
      cancelKeepingAwake(options?: AutomationCallOptions): Promise<void>;
      /** Audio helpers delegate to media and require media + media.audio. */
      getMusicVolume(options?: AutomationCallOptions): Promise<number>;
      getMusicMaxVolume(options?: AutomationCallOptions): Promise<number>;
      setMusicVolume(value: number, options?: AutomationCallOptions): Promise<void>;
      getNotificationVolume(options?: AutomationCallOptions): Promise<number>;
      getNotificationMaxVolume(options?: AutomationCallOptions): Promise<number>;
      setNotificationVolume(value: number, options?: AutomationCallOptions): Promise<void>;
      getAlarmVolume(options?: AutomationCallOptions): Promise<number>;
      getAlarmMaxVolume(options?: AutomationCallOptions): Promise<number>;
      setAlarmVolume(value: number, options?: AutomationCallOptions): Promise<void>;
      isScreenOn(options?: AutomationCallOptions): Promise<boolean>;
      wakeUp(options?: AutomationCallOptions): Promise<void>;
      /** One duration (at most 10 s), a timing array starting with the delay, or a morse code string, as Rhino. */
      vibrate(pattern: number | readonly number[] | string, options?: AutomationCallOptions): Promise<void>;
      /** (off, millis), (timingsWithoutOff, off) or (morseCode, delay). */
      vibrate(pattern: number | readonly number[] | string, second: number, options?: AutomationCallOptions): Promise<void>;
      isIgnoringBatteryOptimizations(options?: AutomationCallOptions): Promise<boolean>;
      openBatteryOptimizationSettings(options?: DevicePowerSettingsOptions): Promise<DevicePowerSettingsResult>;
    }

    /** Rhino's device.manufacturers: Build.MANUFACTURER checks of the startup snapshot. */
    export interface DeviceManufacturers {
      isHtc(): boolean;
      isLG(): boolean;
      isOnePlus(): boolean;
      isSamsung(): boolean;
      isZte(): boolean;
      isLetv(): boolean;
      /** Huawei, Nova or Honor. */
      isHuawei(): boolean;
      isNova(): boolean;
      isHonor(): boolean;
      /** Xiaomi, or brands.isRedmi() / isMiMix(). */
      isXiaomi(): boolean;
      isOppo(): boolean;
      /** Sony, or brands.isXperia(). */
      isSony(): boolean;
      isVivo(): boolean;
      isLenovo(): boolean;
      /** Manufacturer "yulong". */
      isCoolpad(): boolean;
      isSmartisan(): boolean;
      isMeizu(): boolean;
    }

    /** Rhino's device.brands (system properties of the startup snapshot). */
    export interface DeviceBrands {
      isXperia(): boolean;
      isRedmi(): boolean;
      isMiMix(): boolean;
    }

    /** Rhino's device.roms (system properties of the startup snapshot). */
    export interface DeviceRoms {
      isMiui(): boolean;
      isEmui(): boolean;
      isOppo(): boolean;
      isSmartisan(): boolean;
      isVivo(): boolean;
      isGionee(): boolean;
      isLenovo(): boolean;
      isFlyme(): boolean;
      isQiku(): boolean;
      /** Asks the host whether AutoJs6 may start activities from the background (MIUI / vivo permission, ColorOS overlay permission, else true). */
      isBackgroundStartGranted(options?: AutomationCallOptions): Promise<boolean>;
    }

    export interface DeviceInfo {
      readonly schema: "autojs6-bridge-device-info-v1";
      readonly build: {
        readonly sdkInt: number;
        readonly release: string;
        readonly model: string;
        readonly brand: string;
        readonly product: string;
        readonly board: string;
        readonly bootloader: string;
        readonly hardware: string;
        readonly fingerprint: string;
        readonly buildId: string;
        readonly [key: string]: unknown;
      };
      readonly screen: {
        readonly width: number;
        readonly height: number;
        readonly density: number;
        readonly densityDpi: number;
        /** -1 if Android does not expose the setting. */
        readonly brightness: number;
        readonly brightnessMode: number;
        readonly canWriteSettings: boolean;
        readonly orientation: "portrait" | "landscape";
        readonly rotation: number;
        readonly rotationDegrees: number;
      } | { readonly error: string };
      readonly battery: {
        readonly available: boolean;
        readonly percent?: number;
        readonly isCharging?: boolean;
        readonly status?: string;
        readonly plugged?: string;
        readonly temperatureCelsius?: number | null;
      } | { readonly error: string };
      readonly memory: { readonly totalMem: number; readonly availMem: number } | { readonly error: string };
      readonly screenOn: boolean;
      readonly locale: string;
      readonly timeZone: string;
      readonly uptimeMs: number;
      readonly now: number;
      readonly [key: string]: unknown;
    }

    export interface DevicePowerSettingsOptions extends AutomationCallOptions {
      dryRun?: boolean;
    }

    export interface DevicePowerSettingsResult {
      readonly schema: "autojs6-node-battery-optimization-settings-v1";
      readonly sdkInt: number;
      readonly ignoringBatteryOptimizations: boolean;
      readonly canOpenSettings: boolean;
      readonly opened: boolean;
      readonly dryRun: boolean;
      readonly action: string;
      readonly reason: string;
    }
  }
export namespace RuntimeDialogs {
    export interface DialogOptions extends AutomationCallOptions {
      positive?: string;
      negative?: string;
      /** A neutral button returns the same value as cancellation. */
      neutral?: string;
    }

    export type SelectItem = string | number | boolean;

    export interface ProgressOptions {
      readonly title?: string;
      readonly message?: string;
      readonly max?: number;
      readonly value?: number;
      readonly indeterminate?: boolean;
    }
    export interface ProgressState extends ProgressOptions {
      readonly id: string;
      readonly shown: boolean;
      readonly max: number;
      readonly value: number;
      readonly indeterminate: boolean;
    }
    export interface ProgressHandle extends ProgressState {
      update(patch: ProgressOptions, options?: AutomationCallOptions): Promise<ProgressState>;
      dismiss(options?: AutomationCallOptions): Promise<boolean>;
    }

    export interface BuildProperties {
      title?: string;
      content?: string;
      positive?: string;
      negative?: string;
      neutral?: string;
      items?: readonly SelectItem[];
      itemsSelectMode?: "select" | "single" | "multi";
      itemsSelectedIndex?: number | readonly number[];
      inputHint?: string;
      inputPrefill?: string;
      [key: string]: unknown;
    }

    export type BuiltDialogEvent = "show" | "positive" | "negative" | "input" | "item_select" | "single_choice" | "multi_choice" | "cancel" | "dismiss";

    export interface BuiltDialog {
      on(event: BuiltDialogEvent, listener: (...args: any[]) => void): this;
      once(event: BuiltDialogEvent, listener: (...args: any[]) => void): this;
      off(event: BuiltDialogEvent, listener: (...args: any[]) => void): this;
      addListener(event: BuiltDialogEvent, listener: (...args: any[]) => void): this;
      removeListener(event: BuiltDialogEvent, listener: (...args: any[]) => void): this;
      emit(event: BuiltDialogEvent, ...args: unknown[]): boolean;
      show(options?: DialogOptions): Promise<unknown>;
    }

    export interface DialogsModule {
      alert(title: string, message?: string, options?: DialogOptions): Promise<void>;
      alert(title: string, options?: DialogOptions): Promise<void>;
      confirm(title: string, message?: string, options?: DialogOptions): Promise<boolean>;
      confirm(title: string, options?: DialogOptions): Promise<boolean>;
      input(title: string, prefill?: string, options?: DialogOptions): Promise<string | null>;
      input(title: string, options?: DialogOptions): Promise<string | null>;
      prompt(title: string, prefill?: string, options?: DialogOptions): Promise<string | null>;
      prompt(title: string, options?: DialogOptions): Promise<string | null>;
      select(title: string, items: readonly SelectItem[], options?: DialogOptions): Promise<number>;
      /** Returns entered text, with no JavaScript evaluation; cancellation returns null. */
      rawInput(title: string, prefill?: string, options?: DialogOptions): Promise<string | null>;
      rawInput(title: string, options?: DialogOptions): Promise<string | null>;
      singleChoice(title: string, items: readonly SelectItem[], selected?: number, options?: DialogOptions): Promise<number>;
      multiChoice(title: string, items: readonly SelectItem[], selected?: readonly number[], options?: DialogOptions): Promise<readonly number[]>;
      /**
       * Rhino's dialogs.build: show() takes the route from the properties (items -> select / singleChoice / multiChoice
       * by itemsSelectMode, inputHint / inputPrefill -> input, negative -> confirm, else alert) and resolves with its result.
       */
      build(properties: BuildProperties): BuiltDialog;
      /** Activity-backed dialogs; timeout, abort and Worker/execution exit dismiss owned windows. */
      readonly progress: {
        show(descriptor?: ProgressOptions, options?: AutomationCallOptions): Promise<ProgressHandle>;
        update(id: string, patch: ProgressOptions, options?: AutomationCallOptions): Promise<ProgressState>;
        dismiss(id: string, options?: AutomationCallOptions): Promise<boolean>;
      };
    }
  }
// END GENERATED DEVICE DIALOG TYPES

// BEGIN GENERATED ANDROID TASK TYPES
export namespace RuntimeAndroid {
    export type ColorInput = RuntimeColors.ColorInput;
    export type StateName = "enabled" | "pressed" | "focused" | "checked" | "selected" | "activated" | "window_focused";
    export type State = number | StateName | `!${StateName}`;
    export interface PaintOptions { color?: ColorInput; antiAlias?: boolean; strokeWidth?: number; textSize?: number; style?: "fill" | "stroke" | "fill_and_stroke"; }
    export interface PaintInfo { readonly id: string; readonly __autojs6AndroidObject: "paint"; readonly color: number; readonly antiAlias: boolean; readonly strokeWidth: number; readonly textSize: number; readonly style: "fill" | "stroke" | "fill_and_stroke"; }
    export interface PaintHandle extends PaintInfo {
      toJSON(): PaintInfo;
      getInfo(options?: AutomationCallOptions): Promise<PaintInfo>;
      setColor(color: ColorInput, options?: AutomationCallOptions): Promise<void>;
      measureText(text: string, options?: AutomationCallOptions): Promise<number>;
      close(options?: AutomationCallOptions): Promise<boolean>;
    }
    export interface ColorStateListOptions { readonly states: readonly (readonly State[])[]; readonly colors: readonly ColorInput[]; }
    /** JSON state/color data can be passed as a native TextView textColor. Methods require a live execution. */
    export interface ColorStateListSnapshot {
      readonly id: string;
      readonly __autojs6AndroidObject: "colorStateList";
      readonly states: readonly (readonly State[])[];
      readonly colors: readonly number[];
      readonly defaultColor: number;
      readonly stateful: boolean;
    }
    export interface ColorStateListHandle extends ColorStateListSnapshot {
      toJSON(): ColorStateListSnapshot;
      getColorForState(states?: readonly State[], fallback?: ColorInput, options?: AutomationCallOptions): Promise<number>;
      close(options?: AutomationCallOptions): Promise<boolean>;
    }
    export interface ThemeColor { readonly colorPrimary: number; readonly colorPrimaryDark: number; readonly colorAccent: number; }
    export interface UriSnapshot {
      readonly schema: "autojs6-node-app-uri-descriptor-v1";
      readonly value: string; readonly scheme: string | null; readonly authority: string | null; readonly host: string | null;
      readonly port: number; readonly path: string | null; readonly query: string | null; readonly fragment: string | null;
    }
    export interface AndroidModule {
      createPaint(options?: PaintOptions, control?: AutomationCallOptions): Promise<PaintHandle>;
      createColorStateList(descriptor: ColorStateListOptions, options?: AutomationCallOptions): Promise<ColorStateListHandle>;
      setPaintColor(paint: PaintHandle, color: ColorInput, options?: AutomationCallOptions): Promise<void>;
      getThemeColor(options?: AutomationCallOptions): Promise<ThemeColor>;
      getUriForFile(path: string, options?: AutomationCallOptions): Promise<UriSnapshot>;
      parseUri(uri: string | null | undefined, options?: AutomationCallOptions): Promise<UriSnapshot | null>;
    }
  }
export namespace RuntimeTasks {
    export type RepeatMode = "disposable" | "once" | "daily" | "weekly" | "monthly" | "yearly" | "countdown" | 0 | 1 | 2 | 3 | 4 | 5;
    export type DateInput = Date | number | string;
    export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat";
    export interface TimedTaskOptions extends AutomationCallOptions {
      path?: string; scriptPath?: string; entry?: string;
      repeatMode?: RepeatMode;
      date?: DateInput;
      /** Local HH:mm[:ss[.SSS]], Date or epoch milliseconds. */
      time?: DateInput;
      delayMs?: number;
      daysOfWeek?: readonly Weekday[];
      dayOfMonth?: number; monthOfYear?: number;
      endMode?: "forever" | "count" | "until_date" | "date";
      times?: number; untilDate?: string;
      delay?: number; interval?: number; loopTimes?: number;
    }
    export interface IntentTaskOptions extends AutomationCallOptions {
      path?: string; scriptPath?: string; entry?: string;
      action: string; category?: string | null; dataType?: string | null; local?: boolean; isLocal?: boolean;
    }
    export interface TimedTask {
      readonly id: number; readonly kind: "timed"; readonly path: string;
      readonly repeatMode: Exclude<RepeatMode, number | "once">;
      readonly millis: number; readonly timeFlag: number; readonly nextTime: number; readonly scheduled: boolean;
      readonly finishedTimes: number; readonly sourceKind: string | null; readonly projectRoot: string | null;
      readonly options: Readonly<TimedTaskOptions>;
    }
    export interface TriggerIntent {
      readonly action: string | null; readonly data: string | null; readonly type: string | null;
      readonly packageName: string | null; readonly flags: number; readonly categories: readonly string[];
      readonly extras: Readonly<Record<string, JsonValue>>; readonly receivedAt: number;
    }
    export interface IntentTask {
      readonly id: number; readonly kind: "intent"; readonly path: string; readonly action: string;
      readonly category: string | null; readonly dataType: string | null; readonly local: boolean;
      readonly options: Readonly<IntentTaskOptions>; readonly lastIntent: TriggerIntent | null;
    }
    export type Task = TimedTask | IntentTask;
    export interface QueryOptions extends AutomationCallOptions { path?: string; scriptPath?: string; repeatMode?: RepeatMode; action?: string; }
    export interface LocalIntent {
      action: string; category?: string | null; categories?: readonly string[]; type?: string | null; data?: string | null;
      extras?: Readonly<Record<string, string | number | boolean | null>>;
    }
    export interface TasksModule {
      addTask(options: TimedTaskOptions | IntentTaskOptions | null): Promise<Task>;
      addTimedTask(options: TimedTaskOptions & { repeatMode: RepeatMode } | null): Promise<TimedTask>;
      addDailyTask(options: TimedTaskOptions | null): Promise<TimedTask>;
      addWeeklyTask(options: TimedTaskOptions & { daysOfWeek: readonly Weekday[] } | null): Promise<TimedTask>;
      addMonthlyTask(options: TimedTaskOptions & { dayOfMonth: number } | null): Promise<TimedTask>;
      addYearlyTask(options: TimedTaskOptions & { dayOfMonth: number; monthOfYear: number } | null): Promise<TimedTask>;
      addDisposableTask(options: TimedTaskOptions | null): Promise<TimedTask>;
      addCountdownTask(options: TimedTaskOptions & { delayMs: number } | null): Promise<TimedTask>;
      addIntentTask(options: IntentTaskOptions | null): Promise<IntentTask>;
      addBroadcastIntentTask(options: IntentTaskOptions | null): Promise<IntentTask>;
      queryTasks(options?: QueryOptions | null): Promise<readonly Task[]>;
      queryTimedTasks(options?: QueryOptions | null): Promise<readonly TimedTask[]>;
      queryIntentTasks(options?: QueryOptions | null): Promise<readonly IntentTask[]>;
      getTimedTask(id: number | string | TimedTask, options?: AutomationCallOptions): Promise<TimedTask | null>;
      getIntentTask(id: number | string | IntentTask, options?: AutomationCallOptions): Promise<IntentTask | null>;
      removeTask(task: Task | number | string, options?: AutomationCallOptions | null): Promise<boolean>;
      removeTimedTask(id: number | string | TimedTask, options?: AutomationCallOptions | null): Promise<boolean>;
      removeIntentTask(id: number | string | IntentTask, options?: AutomationCallOptions | null): Promise<boolean>;
      updateTask(task: TimedTask, patch?: TimedTaskOptions): Promise<TimedTask | null>;
      updateTask(task: IntentTask, patch?: Partial<IntentTaskOptions>): Promise<IntentTask | null>;
      updateTask(task: Task, patch?: TimedTaskOptions | Partial<IntentTaskOptions>): Promise<Task | null>;
      sendLocalBroadcastSync(action: string | LocalIntent, options?: AutomationCallOptions): Promise<boolean>;
      daysToTimeFlag(days: readonly (0 | 1 | 2 | 3 | 4 | 5 | 6)[]): number;
      timeFlagToDays(flag: number): readonly number[];
    }
  }
export namespace RuntimeColors {
    export type ColorInput =
      | number
      | bigint
      | string
      | {
          readonly color?: number;
          readonly colorPrimary?: number;
          readonly a?: number;
          readonly r?: number;
          readonly g?: number;
          readonly b?: number;
        };
    export type ColorArgument = ColorInput | Color;
    export type JavaHandle = RuntimeJava.ObjectHandle;
    export type DistanceAlgorithm = "diff" | "rgb" | "rgb+" | "hs" | "h" | "equal" | "oklab";
    export type HarmonyKind = "complementary" | "analogous" | "triadic" | "tetradic" | "split-complementary" | "square" | string;
    export type Deficiency = "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia" | string;

    export interface ComponentOptions {
      readonly max?: 1 | 255;
    }

    export interface AlphaStringOptions {
      readonly keepTrailingZeroForFullAlpha?: boolean;
    }

    /**
     * Rhino's Color (the global Color(...) / new Color(...), autojs6:global): a color with the colors functions as
     * members (the color first) and setters that change it and return the Color. Members that need a Java object
     * return Promises.
     */
    export interface Color {
      toInt(): number;
      toHex(alphaOrLength?: boolean | number | string | null): string;
      toFullHex(): string;
      toString(alphaOrLength?: boolean | number | string | null): string;
      alpha(options?: ComponentOptions | null): number;
      getAlpha(options?: ComponentOptions | null): number;
      alphaDouble(): number;
      getAlphaDouble(): number;
      red(options?: ComponentOptions | null): number;
      getRed(options?: ComponentOptions | null): number;
      redDouble(): number;
      getRedDouble(): number;
      green(options?: ComponentOptions | null): number;
      getGreen(options?: ComponentOptions | null): number;
      greenDouble(): number;
      getGreenDouble(): number;
      blue(options?: ComponentOptions | null): number;
      getBlue(options?: ComponentOptions | null): number;
      blueDouble(): number;
      getBlueDouble(): number;
      toRgb(): number[];
      toRgba(options?: ComponentOptions | null): number[];
      toArgb(options?: ComponentOptions | null): number[];
      /** With a float[] handle (java.newArray("float", n)) the result is a Promise of it. */
      toHsv(...args: unknown[]): number[] | Promise<JavaHandle>;
      toHsva(...args: unknown[]): number[] | Promise<JavaHandle>;
      toHsl(...args: unknown[]): number[] | Promise<JavaHandle>;
      toHsla(...args: unknown[]): number[];
      argb(options?: ComponentOptions | null): number[];
      rgb(): number[];
      rgba(options?: ComponentOptions | null): number[];
      hsv(...args: unknown[]): number[] | Promise<JavaHandle>;
      hsva(...args: unknown[]): number[] | Promise<JavaHandle>;
      hsl(...args: unknown[]): number[] | Promise<JavaHandle>;
      hsla(...args: unknown[]): number[];
      isSimilar(other: ColorArgument, threshold?: number | null, algorithm?: DistanceAlgorithm | null): boolean;
      isEqual(other: ColorArgument, alphaMatters?: boolean | null): boolean;
      distance(other: ColorArgument, algorithm?: DistanceAlgorithm | null): number;
      invert(): number;
      blend(other: ColorArgument, ratio?: number | null): number;
      contrast(other: ColorArgument): number;
      toColorStateList(...colors: readonly ColorArgument[]): Promise<JavaHandle>;
      luminance(): number;
      build(...components: number[]): Color;
      summary(): string;
      toOklab(): number[];
      oklab(...components: unknown[]): number;
      toOklch(): number[];
      oklch(...components: unknown[]): number;
      ensureContrast(background: ColorArgument, ratio?: number | null): number;
      harmony(kind: HarmonyKind): number[];
      tones(count?: number | null): number[];
      derive(): { readonly primary: number; readonly accent: number; readonly dark: number };
      nightVariant(): number;
      simulate(deficiency: Deficiency): number;
      /** Throws as in Rhino (the color is taken as the image). */
      extract(...args: unknown[]): never;
      toRgbString(): string;
      toRgbaString(options?: AlphaStringOptions | null): string;
      toArgbString(options?: AlphaStringOptions | null): string;
      toHsvString(): string;
      toHsvaString(): string;
      toHslString(): string;
      toHslaString(): string;
      setAlpha(alpha: number): Color;
      setAlphaRelative(percentage: number): Color;
      removeAlpha(): Color;
      setRed(red: number): Color;
      setRedRelative(percentage: number): Color;
      removeRed(): Color;
      setGreen(green: number): Color;
      setGreenRelative(percentage: number): Color;
      removeGreen(): Color;
      setBlue(blue: number): Color;
      setBlueRelative(percentage: number): Color;
      removeBlue(): Color;
      setRgb(...components: unknown[]): Color;
      setRgba(...components: unknown[]): Color;
      setArgb(...components: unknown[]): Color;
      setHsv(...components: unknown[]): Color;
      setHsva(hue: number, saturation: number, value: number, alpha: number): Color;
      setHsl(...components: unknown[]): Color;
      setHsla(hue: number, saturation: number, lightness: number, alpha: number): Color;
      /** Sets the color of a Java android.graphics.Paint handle (or an earlier Node paint object). */
      setPaintColor(paint: JavaHandle | RuntimeAndroid.PaintHandle): Promise<Color>;
      equals(other: unknown): boolean;
      toStringReadable(): string;
    }
    export interface ColorConstructor {
      (...components: unknown[]): Color;
      new (...components: unknown[]): Color;
      readonly [constant: string]: unknown;
    }

    /**
     * colors.theme (capability theme): reads and changes the AutoJs6 theme color and controls intelligent color libraries, with
     * Rhino's argument rules and errors. The theme color lives in the host, so every member returns a Promise.
     */
    export interface ColorsTheme {
      /** The primary color, or the script color still waiting in the 500 ms merge window. */
      get(): Promise<number>;
      /** Sets the theme color; `accent` and `dark` override the derived ones. Changes within 500 ms are merged. */
      set(color: ColorArgument, options?: ThemeSetOptions | null): Promise<void>;
      /** Sets the default theme color of AutoJs6. */
      reset(): Promise<void>;
      libraries(): Promise<ThemeLibrary[]>;
      /** Activates an intelligent library, optionally from `options.group`; a RangeError names an unknown library or group. */
      activate(libraryId: number, options?: { group?: number } | null): Promise<void>;
      /** Stops the active intelligent library and keeps its color; false when none is active. */
      deactivate(): Promise<boolean>;
      /** Moves the active intelligent library to its next group; false when none is active. */
      next(): Promise<boolean>;
      /** Switches the "Script" state source of the active intelligent library. */
      state(name: string): Promise<void>;
      current(): Promise<ThemeCurrent>;
    }

    export interface ThemeSetOptions {
      accent?: ColorArgument | null;
      dark?: ColorArgument | null;
    }

    export interface ThemeLibrary {
        id: number;
        /** Names of preset libraries follow the application language. */
        name: string;
        kind: 'preset' | 'created' | 'imported' | 'cloned';
        intelligent: boolean;
        /** Colors of a plain library, or groups of an intelligent library. */
        size: number;
    }

    export interface ThemeCurrent {
        libraryId: number;
        libraryName: string | null;
        /** Whether the color comes from an active intelligent library. */
        intelligent: boolean;
        /** The current group of the intelligent library, otherwise null. */
        groupId: number | null;
        /** The current group of the intelligent library, or the color name in a plain library. */
        groupName: string | null;
        /** The state name with the "Script states" source, the internal state key with other sources, null without an intelligent library. */
        state: string | null;
        color: number;
        accent: number;
        dark: number;
        /** The summary shown on the theme color page. */
        summary: string;
    }

    /**
     * Rhino's colors module (ColorsModule, the color tables, android.graphics.Color.parseColor and the HSV helpers):
     * same argument counts, conversions and errors. Java objects are facade handles; the calls that need one return
     * Promises, like colors.theme.
     */
    export interface ColorsModule {
      /** Every table constant by name (not enumerable). */
      readonly all: Readonly<Record<string, number>>;
      readonly android: Readonly<Record<string, number>>;
      readonly css: Readonly<Record<string, number>>;
      readonly web: Readonly<Record<string, number>>;
      readonly material: Readonly<Record<string, number>>;
      /** The AutoJs6 theme color (capability theme). */
      readonly theme: ColorsTheme;
      /** A Promise of the host's ThemeColor (a Java handle). */
      readonly themeColor: Promise<JavaHandle>;
      readonly [constant: string]: unknown;
      toInt(color: ColorArgument): number;
      toHex(color: ColorArgument, alphaOrLength?: boolean | number | string | null): string;
      toFullHex(color: ColorArgument): string;
      toString(color?: ColorArgument, alphaOrLength?: boolean | number | string | null): string;
      alpha(color: ColorArgument, options?: ComponentOptions | null): number;
      getAlpha(color: ColorArgument, options?: ComponentOptions | null): number;
      alphaDouble(color: ColorArgument, options?: ComponentOptions | null): number;
      getAlphaDouble(color: ColorArgument, options?: ComponentOptions | null): number;
      setAlpha(color: ColorArgument, alpha: number): number;
      setAlphaRelative(color: ColorArgument, percentage: number): number;
      removeAlpha(color: ColorArgument): number;
      red(color: ColorArgument, options?: ComponentOptions | null): number;
      getRed(color: ColorArgument, options?: ComponentOptions | null): number;
      redDouble(color: ColorArgument, options?: ComponentOptions | null): number;
      getRedDouble(color: ColorArgument, options?: ComponentOptions | null): number;
      setRed(color: ColorArgument, red: number): number;
      setRedRelative(color: ColorArgument, percentage: number): number;
      removeRed(color: ColorArgument): number;
      green(color: ColorArgument, options?: ComponentOptions | null): number;
      getGreen(color: ColorArgument, options?: ComponentOptions | null): number;
      greenDouble(color: ColorArgument, options?: ComponentOptions | null): number;
      getGreenDouble(color: ColorArgument, options?: ComponentOptions | null): number;
      setGreen(color: ColorArgument, green: number): number;
      setGreenRelative(color: ColorArgument, percentage: number): number;
      removeGreen(color: ColorArgument): number;
      blue(color: ColorArgument, options?: ComponentOptions | null): number;
      getBlue(color: ColorArgument, options?: ComponentOptions | null): number;
      blueDouble(color: ColorArgument, options?: ComponentOptions | null): number;
      getBlueDouble(color: ColorArgument, options?: ComponentOptions | null): number;
      setBlue(color: ColorArgument, blue: number): number;
      setBlueRelative(color: ColorArgument, percentage: number): number;
      removeBlue(color: ColorArgument): number;
      rgb(...components: unknown[]): number;
      argb(...components: unknown[]): number;
      rgba(...components: unknown[]): number;
      hsv(...components: unknown[]): number;
      hsva(...components: unknown[]): number;
      hsl(...components: unknown[]): number;
      hsla(...components: unknown[]): number;
      toRgb(...args: unknown[]): number[];
      toRgba(color: ColorArgument, options?: ComponentOptions | null): number[];
      toArgb(color: ColorArgument, options?: ComponentOptions | null): number[];
      /** With a float[] handle (java.newArray("float", n)) as the last argument the result is a Promise of it. */
      toHsv(...args: unknown[]): number[] | Promise<JavaHandle>;
      toHsva(...args: unknown[]): number[] | Promise<JavaHandle>;
      toHsl(...args: unknown[]): number[] | Promise<JavaHandle>;
      toHsla(...args: unknown[]): number[];
      toRgbString(...args: unknown[]): string;
      toRgbaString(color: ColorArgument, options?: AlphaStringOptions | null): string;
      toArgbString(color: ColorArgument, options?: AlphaStringOptions | null): string;
      toHsvString(...args: unknown[]): string;
      toHsvaString(color: ColorArgument, options?: AlphaStringOptions | null): string;
      toHslString(...args: unknown[]): string;
      toHslaString(color: ColorArgument, options?: AlphaStringOptions | null): string;
      isSimilar(left: ColorArgument, right: ColorArgument, threshold?: number | null, algorithm?: DistanceAlgorithm | null): boolean;
      isEqual(left: ColorArgument, right: ColorArgument, alphaMatters?: boolean | null): boolean;
      distance(left: ColorArgument, right: ColorArgument, algorithm?: DistanceAlgorithm | null): number;
      invert(color: ColorArgument): number;
      blend(left: ColorArgument, right: ColorArgument, ratio?: number | null): number;
      contrast(left: ColorArgument, right: ColorArgument): number;
      luminance(color: ColorArgument): number;
      build(...components: unknown[]): Color;
      summary(color: ColorArgument): string;
      toOklab(color: ColorArgument): number[];
      toOklch(color: ColorArgument): number[];
      oklab(...components: unknown[]): number;
      oklch(...components: unknown[]): number;
      ensureContrast(color: ColorArgument, background: ColorArgument, ratio?: number | null): number;
      harmony(color: ColorArgument, kind: HarmonyKind): number[];
      tones(color: ColorArgument, count?: number | null): number[];
      derive(color: ColorArgument): { readonly primary: number; readonly accent: number; readonly dark: number };
      nightVariant(color: ColorArgument): number;
      simulate(color: ColorArgument, deficiency: Deficiency): number;
      /**
       * The dominant colors of an image: an ImageWrapper or android.graphics.Bitmap handle, or pixels as images.readPixels
       * gives them (Node scripts have no ImageWrapper); the region is [x, y, w, h]. Needs java_interop (the host's
       * ColorQuantizer).
       */
      extract(image: JavaHandle | { readonly data: readonly number[]; readonly width: number; readonly height: number },
        options?: { readonly count?: number; readonly region?: readonly number[]; readonly step?: number } | null): Promise<number[]>;
      toColorStateList(color: ColorArgument, ...colors: readonly ColorArgument[]): Promise<JavaHandle>;
      setPaintColor(paint: JavaHandle | RuntimeAndroid.PaintHandle, color: ColorArgument): Promise<void>;
      /** android.graphics.Color.parseColor. */
      parseColor(colorString: string): number;
      RGBToHSV(red: number, green: number, blue: number, hsv: JavaHandle | readonly number[]): void | Promise<void>;
      colorToHSV(color: number, hsv: JavaHandle | readonly number[]): void | Promise<void>;
      HSVToColor(...args: unknown[]): number;
      /** Members of the earlier Node module (not enumerable). */
      createColorStateList(descriptor: RuntimeAndroid.ColorStateListOptions, options?: AutomationCallOptions): Promise<RuntimeAndroid.ColorStateListHandle>;
      createPaint(options?: RuntimeAndroid.PaintOptions, control?: AutomationCallOptions): Promise<RuntimeAndroid.PaintHandle>;
      getThemeColor(options?: AutomationCallOptions): Promise<RuntimeAndroid.ThemeColor>;
    }
  }
// END GENERATED ANDROID TASK TYPES

// BEGIN GENERATED JAVA TYPES
export namespace RuntimeJava {
    interface CallOptions extends AutomationCallOptions {
      /** Exact JVM parameter names, e.g. ["int", "java.lang.String", "byte[]"]. Varargs use an explicit array. */
      parameterTypes?: readonly string[];
      /** Use main for Android Views and other APIs requiring the main Looper. */
      thread?: "default" | "main";
    }
    type Argument = null | undefined | string | number | boolean | bigint | HandleSnapshot | TypedValue | readonly Argument[] | ArrayBufferView;
    interface TypedValue { readonly __autojs6JavaType: string; readonly value: Argument; }
    interface HandleSnapshot {
      readonly __autojs6JavaHandle: string;
      readonly className: string;
      /** Creation-time field snapshot. Read live values using getField. */
      readonly value?: Readonly<Record<string, unknown>>;
    }
    type Target = string | HandleSnapshot;
    interface ObjectHandle extends HandleSnapshot {
      /** Keep a separate reference to a borrowed callback argument beyond its invocation. */
      retain(options?: CallOptions): Promise<ObjectHandle>;
      call<T = unknown>(method: string, args?: readonly Argument[], options?: CallOptions): Promise<T>;
      callInstance<T = unknown>(method: string, args?: readonly Argument[], options?: CallOptions): Promise<T>;
      getField<T = unknown>(field: string, options?: CallOptions): Promise<T>;
      setField(field: string, value: Argument, options?: CallOptions): Promise<boolean>;
      getClassName(options?: CallOptions): Promise<string>;
      instanceOf(className: string | ClassDescriptor, options?: CallOptions): Promise<boolean>;
      arrayLength(options?: CallOptions): Promise<number>;
      getArrayItem<T = unknown>(index: number, options?: CallOptions): Promise<T>;
      setArrayItem(index: number, value: Argument, options?: CallOptions): Promise<boolean>;
      toArray<T = unknown>(options?: CallOptions): Promise<readonly T[]>;
      /** Drops this reference only; call close/recycle explicitly for native resources. */
      release(options?: CallOptions): Promise<boolean>;
      dispose(options?: CallOptions): Promise<boolean>;
      toJSON(): HandleSnapshot;
    }
    interface ClassSpec {
      readonly className: string;
      readonly explicit: boolean;
      readonly constructable: boolean;
      readonly staticMethods: readonly string[];
      readonly instanceMethods: readonly string[];
      readonly staticFields: readonly string[];
      readonly instanceFields: readonly string[];
      readonly fields: readonly string[];
      readonly constructors?: readonly string[];
      readonly methods?: readonly string[];
    }
    interface Policy {
      readonly enabled: boolean;
      readonly limitsEnforcedBy: "host_provider";
      readonly published: boolean;
      /** Current hosts use public members; old hosts can still publish an allowlist. */
      readonly access?: "public";
      readonly allowedClasses: readonly string[];
      readonly deniedClassPrefixes: readonly string[];
      readonly classes: Readonly<Record<string, ClassSpec>>;
    }
    interface ClassDescriptor {
      readonly className: string;
      readonly name: string;
      readonly loader?: string;
      callStatic<T = unknown>(method: string, args?: readonly Argument[], options?: CallOptions): Promise<T>;
      "new"(args?: readonly Argument[], options?: CallOptions): Promise<ObjectHandle>;
      create(args?: readonly Argument[], options?: CallOptions): Promise<ObjectHandle>;
      getStatic<T = unknown>(field: string, options?: CallOptions): Promise<T>;
      setStatic(field: string, value: Argument, options?: CallOptions): Promise<boolean>;
      describe(options?: CallOptions): Promise<ClassSpec>;
    }
    interface CallbackContext {
      readonly java: API;
      /** Borrowed until this callback settles. Use retain to keep it. */
      readonly receiver: ObjectHandle;
      readonly method: string;
      readonly signature: string;
      /** Call the concrete superclass implementation for the current override. */
      callSuper<T = unknown>(...args: Argument[]): Promise<T>;
    }
    type Callback = (this: CallbackContext, ...args: any[]) => Argument | void | Promise<Argument | void>;
    type Implementation = Readonly<Record<string, Callback>> & ThisType<CallbackContext>;
    interface CallbackOptions extends Omit<CallOptions, "thread" | "parameterTypes"> {
      /** Java waits for this duration; default 5000 ms, range 1..120000. */
      callbackTimeoutMs?: number;
      /** Local error notification. Synchronous bridge calls also reject on callback failure. */
      onError?: (error: unknown, invocation: unknown) => void;
    }
    interface ClassDefinition {
      /** Omit for a unique generated class name. */
      name?: string;
      extends?: string | ClassDescriptor;
      interfaces?: readonly (string | ClassDescriptor)[];
      /** Method name or exact signature such as compare(java.lang.Object,java.lang.Object). */
      methods?: Implementation;
    }
    interface GeneratedClass extends ClassDescriptor, ObjectHandle {}
    interface ClassLoaderHandle extends ObjectHandle {
      readonly paths: readonly string[];
      type(className: string): ClassDescriptor;
      findClass(className: string): ClassDescriptor;
    }
    interface API {
      readonly policy: Policy;
      /** Local descriptor; describe performs class lookup in the host. */
      type(className: string): ClassDescriptor;
      findClass(className: string): ClassDescriptor;
      cast(type: string | ClassDescriptor, value: Argument): TypedValue;
      callStatic<T = unknown>(type: string | ClassDescriptor, method: string, args?: readonly Argument[], options?: CallOptions): Promise<T>;
      "new"(type: string | ClassDescriptor, args?: readonly Argument[], options?: CallOptions): Promise<ObjectHandle>;
      create(type: string | ClassDescriptor, args?: readonly Argument[], options?: CallOptions): Promise<ObjectHandle>;
      call<T = unknown>(target: Target, method: string, args?: readonly Argument[], options?: CallOptions): Promise<T>;
      callInstance<T = unknown>(target: Target, method: string, args?: readonly Argument[], options?: CallOptions): Promise<T>;
      getField<T = unknown>(target: Target, field: string, options?: CallOptions): Promise<T>;
      setField(target: Target, field: string, value: Argument, options?: CallOptions): Promise<boolean>;
      getStatic<T = unknown>(type: string | ClassDescriptor, field: string, options?: CallOptions): Promise<T>;
      setStatic(type: string | ClassDescriptor, field: string, value: Argument, options?: CallOptions): Promise<boolean>;
      describe(type: string | ClassDescriptor, options?: CallOptions): Promise<ClassSpec>;
      /** The application Context of the host or generated app, never an Activity. Release after use. */
      getContext(options?: CallOptions): Promise<ObjectHandle>;
      newArray(componentType: string | ClassDescriptor, lengthOrValues: number | readonly Argument[] | ArrayBufferView, options?: CallOptions): Promise<ObjectHandle>;
      arrayLength(target: Target, options?: CallOptions): Promise<number>;
      getArrayItem<T = unknown>(target: Target, index: number, options?: CallOptions): Promise<T>;
      setArrayItem(target: Target, index: number, value: Argument, options?: CallOptions): Promise<boolean>;
      toArray<T = unknown>(target: Target, options?: CallOptions): Promise<readonly T[]>;
      getClassName(target: Target, options?: CallOptions): Promise<string>;
      instanceOf(target: Target, type: string | ClassDescriptor, options?: CallOptions): Promise<boolean>;
      release(target: Target, options?: CallOptions): Promise<boolean>;
      dispose(target: Target, options?: CallOptions): Promise<boolean>;
      retain(target: Target, options?: CallOptions): Promise<ObjectHandle>;
      /** Creates a generated implementation of public interfaces, including inherited default methods. */
      proxy(interfaces: string | ClassDescriptor | readonly (string | ClassDescriptor)[], implementation: Implementation | Callback, options?: CallbackOptions): Promise<ObjectHandle>;
      defineClass(definition: ClassDefinition, options?: CallbackOptions): Promise<GeneratedClass>;
      /** Host paths, relative to the execution directory. Code is copied into private read-only storage. */
      loadDex(paths: string | readonly string[], options?: CallOptions): Promise<ClassLoaderHandle>;
      /** Compiles Java class files in JARs with the host's local dexer. Default timeout 120000 ms. */
      loadJar(paths: string | readonly string[], options?: CallOptions): Promise<ClassLoaderHandle>;
      wrap(callback: Callback, interfaceName?: string, options?: CallbackOptions): Promise<ObjectHandle>;
      /** Stops this facade's callback registrations and its event pump. */
      closeCallbacks(): Promise<void>;
    }
  }
// END GENERATED JAVA TYPES

// BEGIN GENERATED TTS TYPES
export namespace RuntimeTts {
    interface API {

        (text: string, options?: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Result>;

        readonly maxInputLength: 3999;
        readonly maxSynthesisFileSize: 536870912;
        readonly QUEUE_FLUSH: 'flush';
        readonly QUEUE_ADD: 'add';

        speak(text: string, options?: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Result>;
        enqueue(text: string, options?: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Result>;

        utterance(text: string, options?: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Utterance>;
        speakTask(text: string, options?: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Utterance>;
        enqueueUtterance(text: string, options?: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Utterance>;
        enqueueTask(text: string, options?: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Utterance>;

        synthesize(text: string, path: string, options?: SynthesisOptions, callOptions?: AutomationCallOptions): Promise<Result>;
        synthesizeToFile(text: string, path: string, options?: SynthesisOptions, callOptions?: AutomationCallOptions): Promise<Result>;
        synthesis(text: string, path: string, options?: SynthesisOptions, callOptions?: AutomationCallOptions): Promise<Utterance>;
        synthesizeTask(text: string, path: string, options?: SynthesisOptions, callOptions?: AutomationCallOptions): Promise<Utterance>;
        synthesisTask(text: string, path: string, options?: SynthesisOptions, callOptions?: AutomationCallOptions): Promise<Utterance>;

        silence(duration: number, options?: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Result>;
        silenceTask(duration: number, options?: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Utterance>;

        ready(engine?: EngineQuery, callOptions?: AutomationCallOptions): Promise<ReadyInfo>;
        engines(engine?: EngineQuery, callOptions?: AutomationCallOptions): Promise<EngineInfo[]>;
        voices(filter?: EngineQuery | VoiceFilter, callOptions?: AutomationCallOptions): Promise<VoiceInfo[]>;
        languages(engine?: EngineQuery, callOptions?: AutomationCallOptions): Promise<string[]>;
        isLanguageAvailable(locale: string, engine?: EngineQuery, callOptions?: AutomationCallOptions): Promise<boolean>;
        languageAvailability(locale: string, engine?: EngineQuery, callOptions?: AutomationCallOptions): Promise<LanguageAvailability>;

        stop(callOptions?: AutomationCallOptions): Promise<number>;
        stopAll(callOptions?: AutomationCallOptions): Promise<number>;
        reset(callOptions?: AutomationCallOptions): Promise<number>;
        isSpeaking(callOptions?: AutomationCallOptions): Promise<boolean>;
        isBusy(callOptions?: AutomationCallOptions): Promise<boolean>;
        status(callOptions?: AutomationCallOptions): Promise<Status>;
        defaults(callOptions?: AutomationCallOptions): Promise<Defaults>;
        config(callOptions?: AutomationCallOptions): Promise<Defaults>;
        configure(options: SpeechOptions, callOptions?: AutomationCallOptions): Promise<Defaults>;
        getMaxInputLength(): 3999;
        openSettings(callOptions?: AutomationCallOptions): Promise<boolean>;
        installData(engine?: EngineQuery, callOptions?: AutomationCallOptions): Promise<boolean>;

        close(): Promise<boolean>;
        on<K extends keyof EventMap>(event: K, listener: (event: {id: string; value: EventMap[K]}) => void): this;
        once<K extends keyof EventMap>(event: K, listener: (event: {id: string; value: EventMap[K]}) => void): this;
        off<K extends keyof EventMap>(event: K, listener: (event: {id: string; value: EventMap[K]}) => void): this;
        removeAllListeners(event?: keyof EventMap): this;
    }
        type Operation = 'speech' | 'silence' | 'file';
        type QueueMode = 'flush' | 'replace' | 'add' | 'enqueue' | 'append' | 0 | 1;
        type Usage = 'media' | 'accessibility' | 'assistant' | 'navigation' | 'alarm'
            | 'notification' | 'voiceCommunication';
        type EngineQuery = string | null | { engine?: string | null };
        type ParameterValue = string | boolean | number;

        interface SpeechOptions {
            engine?: string | null;
            locale?: string | null;
            language?: string | null;
            lang?: string | null;
            voice?: string | null;
            rate?: number;
            speechRate?: number;
            pitch?: number;
            volume?: number;
            pan?: number;
            queue?: QueueMode;
            autoSplit?: boolean;
            split?: boolean;
            offlineOnly?: boolean;
            offline?: boolean;
            audioEvents?: boolean;
            emitAudio?: boolean;
            usage?: Usage | null;
            audioUsage?: Usage | null;
            timeout?: number | null | 'auto';
            timeoutMillis?: number | null | 'auto';
            timeoutMs?: number | null | 'auto';
            parameters?: Record<string, ParameterValue> | null;
            params?: Record<string, ParameterValue> | null;
        }

        interface SynthesisOptions extends SpeechOptions {
            overwrite?: boolean;
            createDirectories?: boolean;
            mkdirs?: boolean;
        }

        interface VoiceFilter {
            engine?: string | null;
            locale?: string | null;
            language?: string | null;
            lang?: string | null;
            offlineOnly?: boolean | null;
            offline?: boolean | null;
            installedOnly?: boolean | null;
            installed?: boolean | null;
        }

        interface Defaults {
            engine: string | null;
            locale: string | null;
            voice: string | null;
            rate: number;
            pitch: number;
            volume: number;
            pan: number;
            queue: 'flush' | 'add';
            autoSplit: boolean;
            offlineOnly: boolean;
            audioEvents: boolean;
            usage: Usage;
            timeout: number | 'auto';
            parameters: Record<string, ParameterValue>;
        }

        interface Result {
            id: string;
            operation: Operation;
            status: 'done';
            engine: string | null;
            requestedEngine: string | null;
            voice: string | null;
            locale: string | null;
            usage: Usage | null;
            chunks: number;
            characters: number;
            duration: number;
            path: string | null;
        }

        interface Status {
            state: 'idle' | 'initializing' | 'working' | 'ready' | 'failed' | 'closed';
            engine: string | null;
            requestedEngine: string | null;
            activeId: string | null;
            operation: Operation | null;
            queued: number;
            isSpeaking: boolean;
            isBusy: boolean;
        }

        interface ReadyInfo {
            state: 'ready';
            engine: string | null;
            requestedEngine: string | null;
            defaultEngine: string | null;
            voice: VoiceInfo | null;
            locale: string | null;
        }

        interface EngineInfo {
            name: string;
            label: string;
            default: boolean;
            requested: boolean;
        }

        interface VoiceInfo {
            name: string;
            locale: string;
            quality: number;
            latency: number;
            networkRequired: boolean;
            offline: boolean;
            notInstalled: boolean;
            features: string[];
        }

        interface LanguageAvailability {
            locale: string;
            available: boolean;
            support: 'language'
                | 'language_and_country'
                | 'language_country_and_variant'
                | 'missing_data'
                | 'not_supported'
                | 'unknown';
            statusCode: number;
        }

        interface QueuedInfo {
            id: string;
            operation: Operation;
            queue: 'flush' | 'add';
            chunks: number;
        }

        interface StartInfo {
            id: string;
            operation: Operation;
            voice: string | null;
            locale: string | null;
            chunks: number;
        }

        interface ChunkInfo {
            id: string;
            index: number;
            count: number;
            start: number;
            end: number;
        }

        interface RangeInfo {
            id: string;
            start: number;
            end: number;
            frame: number;
            chunk: number;
        }

        interface SynthesisInfo {
            id: string;
            sampleRate: number;
            encoding: 'pcm_8_bit' | 'pcm_16_bit' | 'pcm_float' | 'unknown';
            channels: number;
            chunk: number;
        }

        interface AudioInfo {
            id: string;
            data: Uint8Array;
            chunk: number;
        }

        interface StopInfo {
            id: string;
            operation: Operation;
            status: 'stopped';
            reason: string;
        }

        interface Failure extends Error {
            readonly code: string;
            readonly errorCode: number | null;
        }

        interface EventMap {
            queued: QueuedInfo; start: StartInfo; chunk: ChunkInfo; range: RangeInfo;
            synthesis: SynthesisInfo; audio: AudioInfo; done: Result;
            stop: StopInfo; cancelled: StopInfo; error: Failure;
        }
        interface Utterance {
            readonly id: string;
            readonly operation: Operation;
            readonly text: string | null;
            readonly result: Promise<Result>;
            readonly state: 'created' | 'queued' | 'running' | 'done' | 'stopped' | 'error' | 'cancelled';
            readonly isDone: boolean;
            on<K extends keyof EventMap>(event: K, listener: (value: EventMap[K]) => void): this;
            once<K extends keyof EventMap>(event: K, listener: (value: EventMap[K]) => void): this;
            off<K extends keyof EventMap>(event: K, listener: (value: EventMap[K]) => void): this;
            removeAllListeners(event?: keyof EventMap): this;
            stop(): Promise<this>;
            cancel(): Promise<this>;
        }
  }
// END GENERATED TTS TYPES

// BEGIN GENERATED SPEECH TYPES
export namespace RuntimeSpeech {
    /** Optional whole-operation deadline and cancellation. Ordinary calls have no added runtime deadline. */
    type CallOptions = Pick<AutomationCallOptions, "signal" | "timeoutMs">;
    interface API {
        readonly SpeechError: ErrorConstructor;
        readonly models: Models;
        readonly speaker: Speaker;
        /** Resident wake words the plugin listens for while no script runs (feature `speechResident`, AutoJs6 6.8.1 and later). */
        readonly resident: Resident;
        isAvailable(callOptions?: CallOptions): Promise<boolean>;
        capabilities(callOptions?: CallOptions): Promise<Capabilities>;
        /** Returns a pending session. Attach ready/error/end listeners before feeding audio. */
        listen(options?: ListenOptions | null, callOptions?: CallOptions): Promise<Session>;
        recognize(source: AudioSource, options?: RecognizeOptions | null, callOptions?: CallOptions): Promise<Recognition>;
        recognizeAsync(source: AudioSource, options?: RecognizeOptions | null, callOptions?: CallOptions): Promise<Recognition>;
        detectVoice(source: AudioSource, options?: VadOptions | null, callOptions?: CallOptions): Promise<VadResult>;
        /** Who spoke when in an audio file (feature `diarization`); no deadline by default. */
        diarize(file: string, options?: DiarizeOptions | null, callOptions?: CallOptions): Promise<Diarization>;
        diarizeAsync(file: string, options?: DiarizeOptions | null, callOptions?: CallOptions): Promise<Diarization>;
        /** The languages spoken in an audio file (feature `languageId`). */
        detectLanguage(file: string, options?: DetectLanguageOptions | null, callOptions?: CallOptions): Promise<LanguageDetection>;
        detectLanguageAsync(file: string, options?: DetectLanguageOptions | null, callOptions?: CallOptions): Promise<LanguageDetection>;
        /** Sound labels of an audio file (feature `audioTagging`). */
        tag(file: string, options?: TagOptions | null, callOptions?: CallOptions): Promise<Tagging>;
        tagAsync(file: string, options?: TagOptions | null, callOptions?: CallOptions): Promise<Tagging>;
        wake(keywords: KeywordInput | readonly KeywordInput[], options?: WakeOptions | null, callOptions?: CallOptions): Promise<WakeSession>;
        synthesize(text: string, path: string, options?: SynthesisOptions | null, callOptions?: CallOptions): Promise<SynthesisResult>;
        synthesizeAsync(text: string, path: string, options?: SynthesisOptions | null, callOptions?: CallOptions): Promise<SynthesisResult>;
        speak(text: string, options?: SpeakOptions | null, callOptions?: CallOptions): Promise<RuntimeTts.Result>;
        /**
         * Loads the engines of a model ahead of the first session and holds them with a lease of this client (feature
         * `speechPrepare`, AutoJs6 6.8.1 and later); the host waits at most 2 minutes for the load. The lease lasts until
         * {@link release}, {@link close} or the end of the execution.
         */
        prepare(options?: PrepareOptions | null, callOptions?: CallOptions): Promise<PrepareResult>;
        prepareAsync(options?: PrepareOptions | null, callOptions?: CallOptions): Promise<PrepareResult>;
        /**
         * Returns a lease of this client (of `prepare`, or the `leaseId` of a `keepLoaded` session's `ready` event) and
         * resolves whether the plugin still held it; false for a lease this client does not hold. Without an id it returns
         * every lease of this client and resolves how many the plugin still held (0 without asking the plugin when none is held).
         */
        release(leaseId: string, callOptions?: CallOptions): Promise<boolean>;
        release(leaseId?: null, callOptions?: CallOptions): Promise<number>;
        /** Cancels this facade's operations/sessions and releases resources. A later call opens a new client. */
        close(): Promise<boolean>;
    }


        type ErrorCode =
            | 'PLUGIN_UNAVAILABLE'
            | 'PLUGIN_DISABLED'
            | 'PLUGIN_INCOMPATIBLE'
            | 'PERMISSION_DENIED'
            | 'MODEL_MISSING'
            | 'MODEL_DOWNLOAD_FAILED'
            | 'MODEL_CHECKSUM_MISMATCH'
            | 'MODEL_LICENSE_NOT_ACCEPTED'
            | 'INVALID_OPTIONS'
            | 'UNSUPPORTED_FORMAT'
            | 'LIMIT_EXCEEDED'
            | 'SESSION_BUSY'
            | 'SESSION_CLOSED'
            | 'SESSION_CANCELLED'
            | 'ENGINE_FAILED'
            | 'IO_FAILED'
            | 'TIMEOUT'
            | 'FEATURE_UNAVAILABLE'
            | 'RESIDENT_UNAVAILABLE'
            | 'LEASE_NOT_FOUND'
            | 'MICROPHONE_BUSY'
            | 'INTERNAL';

        /**
         * What the plugin implements; a call whose feature is missing fails with `PLUGIN_INCOMPATIBLE`. 3-Macaw Speech 1.7.0
         * adds `speechTimestamps` (the `timestamps` option), `speechPause` (pausing wake sessions and the resident wake word,
         * offered by the Rhino module only) and `speechAutoYield` (the `autoYield` option).
         */
        type Feature = 'asr' | 'asrStreaming' | 'vad' | 'kws' | 'tts' | 'ttsSystemEngine' | 'models' | 'audioDecode' | 'speaker' | 'diarization' | 'languageId' | 'audioTagging'
            | 'speechPrepare' | 'speechResident' | 'speechBackgroundWake' | 'speechTimestamps' | 'speechPause' | 'speechAutoYield';

        /** Model kinds: recognition, synthesis, keyword spotting (wake words) and voice activity detection. */
        type Kind = 'asr' | 'tts' | 'kws' | 'vad' | 'speaker' | 'segment' | 'langid' | 'tagger';

        /** `pending` until `ready`, then `active`, then `ended`. */
        type State = 'pending' | 'active' | 'ended';

        /**
         * Why a session ended: `stop()`, `timeoutMillis` or `maxDurationMillis` (audio time),
         * `cancel()`, an `error` event, or `overflow` when the script did not drain the events
         * (`error` with `LIMIT_EXCEEDED` first).
         */
        type EndReason = 'stopped' | 'timeout' | 'maxDuration' | 'cancelled' | 'error' | 'overflow';

        /** `'mic'` records the plugin's microphone; `'external'` recognizes PCM given to `feed`. */
        type Source = 'mic' | 'external';

        /** Mono PCM16 LE. Buffer and offset typed array views preserve exactly their visible bytes. */
        type Pcm = ArrayBuffer | ArrayBufferView;

        /** A WAV file path or PCM. */
        type AudioSource = string | Pcm;

        /** A warning (the call or session went on) as `{ code, message }`. */
        interface Problem {
            readonly code: ErrorCode | (string & {});
            readonly message: string;
        }

        /** Speech failures preserve the plugin error code and are instances of SpeechError. */
        interface SpeechError extends Error {
            readonly name: 'SpeechError';
            code: ErrorCode | (string & {});
        }

        /** Callable with or without `new`; `message` and `code` become strings, by default `''` and `'INTERNAL'`. */
        interface ErrorConstructor {
            new(message?: unknown, code?: ErrorCode | (string & {}) | null): SpeechError;
            (message?: unknown, code?: ErrorCode | (string & {}) | null): SpeechError;
            readonly prototype: SpeechError;
        }

        interface Capabilities {
            /** Speech contract version, 1. */
            readonly contractVersion: number;
            readonly features: (Feature | (string & {}))[];
            /** Version of the plugin's model catalog. */
            readonly catalogVersion: number;
            /** The speech runtime, `'sherpa-onnx'` for 3-Macaw Speech; null when not reported. */
            readonly engineName: string | null;
            readonly engineVersion: string | null;
            /** Package of the plugin's system TTS engine (feature `ttsSystemEngine`), null without one. */
            readonly ttsEnginePackage: string | null;
            /** Whether the plugin holds the microphone permission right now; null when not reported. */
            readonly microphoneGranted: boolean | null;
            readonly packageName: string;
            readonly versionName: string | null;
            readonly versionCode: number;
        }

        interface RecognizeOptions {
            /** Recognition model id; default the default `asr` model. */
            model?: string;
            /** Language hint such as `'zh'`, `'en'`, `'ja'`, `'ko'` or `'yue'`; bilingual models ignore it. */
            language?: string;
            /** Hotwords of transducer models, at most 200 of at most 128 characters; other models answer a warning. */
            hotwords?: string[];
            /** Keep the punctuation the model emits; default true. */
            punctuation?: boolean;
            /** Voice activity segmentation (files and PCM) or gating (microphone); default true. */
            vad?: boolean;
            /** PCM only: input sample rate, 8000 to 192000; default 16000. WAV files carry their own rate. */
            sampleRate?: number;
            /**
             * Gives every segment (and every `final` event of a session) the `words` with their times; default false.
             * Needs the feature `speechTimestamps` (3-Macaw Speech 1.7.0, AutoJs6 6.8.1): an older plugin recognizes as
             * usual and warns with `FEATURE_UNAVAILABLE`, as does a model without word times.
             */
            timestamps?: boolean;
        }

        interface ListenOptions extends Omit<RecognizeOptions, 'sampleRate'> {
            /** Default `'mic'`. */
            source?: Source;
            /** Only 16000: external PCM is 16 kHz mono PCM16 LE. */
            sampleRate?: 16000;
            /** Silence that ends an utterance, 1 to 60000; default 1200. */
            silenceEndMillis?: number;
            /** Session length in audio time, at most 1800000 (`LIMIT_EXCEEDED` beyond); default 300000. */
            maxDurationMillis?: number;
            /** Ends the session when neither speech nor new text comes within it (audio time), 0 to 1800000, 0 never; default 15000. */
            timeoutMillis?: number;
            /**
             * Keeps the engines loaded after the session ends, as a lease of this client whose id the `ready` event carries
             * (feature `speechPrepare`, AutoJs6 6.8.1 and later): `true` until {@link API.release} or the end of the
             * execution, or 1 to 1440 minutes; `false`, `0` and absence keep nothing. Larger values are `LIMIT_EXCEEDED`.
             */
            keepLoaded?: boolean | number;
        }

        /** Dictation options of the rounds that follow wake word hits; they always record the microphone. */
        interface RoundOptions extends Omit<ListenOptions, 'source' | 'keepLoaded'> {
            source?: 'mic';
        }

        interface VadOptions {
            /** Voice activity model id; default the default `vad` model. */
            model?: string;
            /** Speech probability threshold, 0 to 1; default of the model. */
            threshold?: number;
            /** 0 to 1800000; default of the model. */
            minSpeechMillis?: number;
            /** 0 to 1800000; default of the model. */
            minSilenceMillis?: number;
            /** PCM only: input sample rate, 8000 to 192000; default 16000. */
            sampleRate?: number;
        }

        interface Keyword {
            /** At most 128 characters. */
            keyword: string;
            /** -100 to 100. */
            boost?: number;
            /** Trigger threshold, 0 to 1; default of the model. */
            threshold?: number;
        }

        type KeywordInput = string | Keyword;

        interface WakeOptions {
            /** Keyword spotting model id; default the default `kws` model. */
            model?: string;
            /** Least time between two hits, 0 to 600000; default 1500. */
            minIntervalMillis?: number;
            /** `true` or dictation options: each hit is followed by one dictation round, the `listen` of the `wake` event. */
            thenListen?: boolean | RoundOptions;
            /** As {@link ListenOptions.keepLoaded}; never inside `thenListen`. */
            keepLoaded?: boolean | number;
            /**
             * Yields the microphone to every other microphone session and resumes after it, with `paused` / `resumed`
             * events (feature `speechBackgroundWake`, AutoJs6 6.8.1 and later); default false.
             */
            background?: boolean;
            /**
             * Whether the session yields the microphone while another app records (`paused` / `resumed` with the reason
             * `'app'`). Without it a `background` session follows the plugin's setting "Yield the microphone to other apps"
             * and other sessions do not yield; `true` needs the feature `speechAutoYield` (3-Macaw Speech 1.7.0,
             * AutoJs6 6.8.1). Not accepted inside `thenListen`.
             */
            autoYield?: boolean;
        }

        interface PrepareOptions {
            /** Model id; default the default model of `kind`, as `listen` / `wake` would load. */
            model?: string;
            /** Language hint of the recognition model. */
            language?: string;
            /** `'asr'` (default) or `'kws'`. */
            kind?: 'asr' | 'kws';
        }

        interface PrepareResult {
            /** The lease to give to {@link API.release}. */
            readonly leaseId: string;
            readonly modelId: string | null;
            /** How long the load took, 0 when the engines were loaded already. */
            readonly loadMillis: number;
        }

        /** The action of a resident wake word: `'open'` the plugin's panel, run a `'script'`, send a `'broadcast'` or only `'notify'`. */
        type ResidentAction = 'open' | 'script' | 'broadcast' | 'notify' | (string & {});

        interface ResidentRuleObject {
            /** 1 to 32 characters, not repeated (after trimming) within the rules. */
            keyword: string;
            /** Default `'open'`. */
            action?: ResidentAction;
            /** Exactly with `'script'`: the script to run, resolved against the working directory. */
            script?: string;
            /** Only with `'script'`: at most 1024 characters. */
            arguments?: string;
        }

        /** A keyword (action `'open'`) or a rule object. */
        type ResidentRule = string | ResidentRuleObject;

        /**
         * At most 10 rules; `set` replaces every rule. `autoYield` (feature `speechAutoYield`, 3-Macaw Speech 1.7.0) writes
         * the plugin's setting "Yield the microphone to other apps"; with it alone the rules stay.
         */
        type ResidentConfigInput =
            | { rules: readonly ResidentRule[]; autoYield?: boolean }
            | { rules?: undefined; autoYield: boolean }
            | readonly ResidentRule[];

        interface ResidentConfig {
            readonly enabled: boolean;
            readonly rules: StoredResidentRule[];
            /** Whether a Rhino script paused the resident wake word (3-Macaw Speech 1.7.0). */
            readonly paused?: boolean;
            /** The plugin's setting "Yield the microphone to other apps" (3-Macaw Speech 1.7.0). */
            readonly autoYield?: boolean;
        }

        interface StoredResidentRule {
            readonly keyword: string;
            readonly action: ResidentAction;
            readonly script?: string;
            readonly arguments?: string;
        }

        interface ResidentSwitch {
            /** Whether the resident listening runs now. */
            readonly started: boolean;
            /** The system refused to start it from the background; the switch is kept and takes effect when the plugin is opened next. */
            readonly restartNeeded: boolean;
        }

        interface ResidentHit {
            readonly keyword: string;
            readonly matchedText?: string;
            readonly action: ResidentAction;
            /** Epoch milliseconds of the hit. */
            readonly timeMillis: number;
        }

        /**
         * The resident wake words of the plugin (feature `speechResident`; a plugin without it answers `FEATURE_UNAVAILABLE`).
         * Every member resolves asynchronously, as the rest of this module does.
         */
        interface Resident {
            get(callOptions?: CallOptions): Promise<ResidentConfig>;
            /** Validated by the host first (`INVALID_OPTIONS` / `LIMIT_EXCEEDED`); resolves the stored configuration. */
            set(config: ResidentConfigInput, callOptions?: CallOptions): Promise<ResidentConfig>;
            enable(callOptions?: CallOptions): Promise<ResidentSwitch>;
            disable(callOptions?: CallOptions): Promise<ResidentSwitch>;
            /** Whether the resident wake words are on; false when the plugin cannot tell, never rejected. */
            readonly enabled: Promise<boolean>;
            /**
             * Adds a hit listener; the first one registers the watch and the promise settles once it is registered (it
             * rejects and the listener is removed when the plugin refuses). The execution stays alive while a listener exists.
             */
            on(event: 'hit', listener: (hit: ResidentHit) => void): Promise<void>;
            /** Removes the listener (the most recent registration of it), or every listener without one; the last one ends the watch. */
            off(event: 'hit', listener?: ((hit: ResidentHit) => void) | null): Promise<void>;
        }

        interface SynthesisOptions {
            /** TTS model id; default the default `tts` model. */
            model?: string;
            /**
             * Speaker id (an integer from 0) or name (such as `'SSB0005'` of AISHELL-3); default the
             * model's default speaker. A model with a single speaker ignores it and says so in
             * `warnings` (`INVALID_OPTIONS`).
             */
            speaker?: string | number;
            /** 0.5 to 2.0; default 1.0. */
            speed?: number;
            /** Only `'wav'`. */
            format?: 'wav';
        }

        /**
         * The options of `tts` except `engine`, `voice`, `rate` and `speechRate`, which are
         * refused. With `model`, `locale` / `language` / `lang` only choose the model's speaker and
         * do not reach `tts`.
         */
        interface SpeakOptions extends Omit<RuntimeTts.SpeechOptions, 'engine' | 'voice' | 'rate' | 'speechRate'> {
            /** TTS model id; without it the engine's voice for the language is used. */
            model?: string;
            /** Speaker id or name without `/`; needs `model`. */
            speaker?: string | number;
            /** 0.5 to 2.0, the speech rate. */
            speed?: number;
        }

        interface Tags {
            readonly emotion?: string;
            readonly event?: string;
        }

        /**
         * A character (Chinese, Japanese kana) or word with its times, on the time line of its segment. The texts of
         * a segment's words joined give its text (a word keeps its leading space); the end is the start of the next word.
         */
        interface Word {
            readonly text: string;
            readonly startMillis: number;
            readonly endMillis: number;
        }

        interface Segment {
            readonly startMillis: number;
            readonly endMillis: number;
            /** Empty when the result had to leave the segment texts out (a `LIMIT_EXCEEDED` warning says so). */
            readonly text: string;
            readonly language?: string;
            readonly tags?: Tags;
            /** With `timestamps: true` when the plugin and the model give word times. */
            readonly words?: Word[];
        }

        /** @see https://supermonster003.github.io/AutoJs6-Documentation/#/speechRecognitionResultType */
        interface Recognition {
            /** The whole text. */
            readonly text: string;
            readonly segments: Segment[];
            /** Language of the audio when the model reports one. */
            readonly language?: string;
            readonly durationMillis: number;
            readonly modelId: string;
            readonly warnings: Problem[];
        }

        interface VadSegment {
            readonly startMillis: number;
            readonly endMillis: number;
        }

        interface VadResult {
            readonly segments: VadSegment[];
            readonly durationMillis: number;
        }

        interface SynthesisResult {
            /** The written file, resolved against the working directory. */
            readonly path: string;
            readonly sampleRate: number;
            readonly durationMillis: number;
            readonly modelId: string;
            readonly speakerId: number;
            readonly sizeBytes: number;
            /** Empty unless the plugin adjusted the request. */
            readonly warnings: Problem[];
        }

        interface ReadyEvent {
            readonly sessionId: string;
            readonly modelId: string;
            /** With `keepLoaded`: the lease that keeps the engines loaded, for {@link API.release}. */
            readonly leaseId?: string;
        }

        interface PartialEvent {
            /** The current utterance so far. */
            readonly text: string;
            readonly segmentIndex: number;
        }

        interface FinalEvent {
            readonly text: string;
            readonly segmentIndex: number;
            readonly startMillis: number;
            readonly endMillis: number;
            readonly language?: string;
            readonly tags?: Tags;
            /** With `timestamps: true` when the plugin and the model give word times. */
            readonly words?: Word[];
        }

        interface VadEvent {
            readonly active: boolean;
        }

        interface EndEvent {
            readonly reason: EndReason | 'script-exit';
            /** The text of the whole session. */
            readonly text: string;
        }

        /** `endpoint` closes an utterance after its `final`; `warning` leaves the session running; `error` is followed by `end`. */
        interface SessionEvents {
            ready: ReadyEvent;
            partial: PartialEvent;
            final: FinalEvent;
            endpoint: undefined;
            vad: VadEvent;
            warning: Problem;
            error: SpeechError;
            end: EndEvent;
        }

        /**
         * The dictation session of {@link API.listen}, or a dictation round of a wake session.
         * `end` is the terminal event of a `listen` session.
         * @see https://supermonster003.github.io/AutoJs6-Documentation/#/speechSessionType
         */
        interface Session {
            /** The plugin's session id from `ready`, null before it. */
            readonly id: string | null;
            /** The model serving the session, from `ready`, null before it. */
            readonly modelId: string | null;
            /** Epoch milliseconds when the session was requested. */
            readonly startedAt: number;
            readonly state: State;
            /** The `end` reason once ended (`'script-exit'` after a silent cancel at script exit), null before. */
            readonly reason: EndReason | 'script-exit' | null;
            readonly isEnded: boolean;
            readonly source: Source;
            /** The dictation round of a wake session (from 0), -1 for a session of `listen`. */
            readonly round: number;

            /** Whether the session is still pending or active. */
            isActive(): boolean;
            /** The text so far: the joined `final` texts, the whole session text once ended. */
            result(): string;
            /** Flushes the recognizer and ends the session (`end` with `'stopped'`); for a wake round, ends the round only. Idempotent. */
            stop(): Promise<this>;
            /** Ends without a last result (`end` with `'cancelled'`); for a wake round, ends the round only. Idempotent. */
            cancel(): Promise<this>;
            /** Only `source: 'external'`: 16 kHz mono PCM16 LE, at most 1 MiB per call. */
            feed(pcm: Pcm): Promise<this>;
            /** `SpeechSession { source: ..., state: ... }` with the round, model and reason when known. */
            toString(): string;

            on<K extends keyof SessionEvents>(name: K, listener: (event: SessionEvents[K]) => void): this;
            once<K extends keyof SessionEvents>(name: K, listener: (event: SessionEvents[K]) => void): this;
            off<K extends keyof SessionEvents>(name: K, listener: (event: SessionEvents[K]) => void): this;
            removeListener<K extends keyof SessionEvents>(name: K, listener: (event: SessionEvents[K]) => void): this;
            removeAllListeners(name?: keyof SessionEvents): this;
        }

        interface WakeEvent {
            /** The keyword as the script wrote it. */
            readonly keyword: string;
            /** The trigger threshold of the keyword with 3-Macaw Speech (the runtime reports no confidence); null when not reported. */
            readonly score: number | null;
            /** Epoch milliseconds of the hit. */
            readonly timestampMillis: number;
            /** With `thenListen`: the dictation round that follows the hit. */
            readonly listen?: Session;
        }

        interface WakeEndEvent {
            readonly reason: EndReason | 'script-exit';
        }

        interface WakeEvents {
            ready: ReadyEvent;
            wake: WakeEvent;
            warning: Problem;
            error: SpeechError;
            end: WakeEndEvent;
            /**
             * With `background`: the session yielded the microphone to another session; with `autoYield`: to another app
             * (`reason` `'app'`). The session stays active.
             */
            paused: Readonly<Record<string, unknown>> | undefined;
            /** Keyword spotting resumed after the session or app it yielded to ended. */
            resumed: Readonly<Record<string, unknown>> | undefined;
        }

        /**
         * The wake word session of {@link API.wake}; `end` is its terminal event.
         * @see https://supermonster003.github.io/AutoJs6-Documentation/#/speechWakeSessionType
         */
        interface WakeSession {
            /** The keywords as the script wrote them. */
            readonly keywords: string[];
            readonly id: string | null;
            readonly modelId: string | null;
            /** Epoch milliseconds when the session was requested. */
            readonly startedAt: number;
            readonly state: State;
            readonly reason: EndReason | 'script-exit' | null;
            readonly isEnded: boolean;

            /** Ends the wake session and a running round (`end` with `'stopped'`). Idempotent. */
            stop(): Promise<this>;
            isActive(): boolean;
            /** `SpeechWakeSession { keywords: [...], state: ... }` with the reason when known. */
            toString(): string;

            on<K extends keyof WakeEvents>(name: K, listener: (event: WakeEvents[K]) => void): this;
            once<K extends keyof WakeEvents>(name: K, listener: (event: WakeEvents[K]) => void): this;
            off<K extends keyof WakeEvents>(name: K, listener: (event: WakeEvents[K]) => void): this;
            removeListener<K extends keyof WakeEvents>(name: K, listener: (event: WakeEvents[K]) => void): this;
            removeAllListeners(name?: keyof WakeEvents): this;
        }

        interface License {
            /** SPDX identifier, `'LicenseRef-UserImported'` for an imported model without one. */
            readonly spdx: string;
            /** False also when the license does not say; such models need `acceptLicense`. */
            readonly commercialUse: boolean;
            readonly noticeUrl?: string;
        }

        /** @see https://supermonster003.github.io/AutoJs6-Documentation/#/speechModelInfoType */
        interface ModelInfo {
            readonly id: string;
            readonly kind: Kind;
            readonly modelType: string;
            readonly name: string;
            readonly languages: string[];
            /** Download size in bytes, 0 for an imported model. */
            readonly sizeBytes: number;
            /** Bytes on disk, installed models only. */
            readonly installedBytes?: number;
            readonly installed: boolean;
            readonly isDefault: boolean;
            readonly recommended: boolean;
            readonly version: number;
            /** Whether the catalog offers a newer version of an installed model (3-Macaw Speech 1.4.0+); install updates it. */
            readonly updateAvailable?: boolean;
            /** The newest version the catalog offers, or `version` when it offers none (3-Macaw Speech 1.4.0+). */
            readonly latestVersionCode?: number;
            readonly source: 'catalog' | 'imported';
            readonly license: License;
            /** TTS models: number of speakers. */
            readonly speakers?: number;
            /** TTS models: output sample rate. */
            readonly sampleRate?: number;
        }

        interface ModelFilter {
            kind?: Kind;
            language?: string;
            installed?: boolean;
        }

        interface InstallOptions {
            /** Accept a license that does not allow commercial use (`MODEL_LICENSE_NOT_ACCEPTED` otherwise); default false. */
            acceptLicense?: boolean;
            /** Bytes done and total (0 when unknown), called on the script thread. */
            onProgress?: (done: number, total: number) => void;
        }

        interface ImportOptions extends InstallOptions {
            /** Model id of a model outside the catalog. */
            id?: string;
            kind?: Kind;
            modelType?: string;
            /** At most 128 characters. */
            name?: string;
            languages?: string[];
        }

        interface EnrollOptions {
            /** Drops the speaker's earlier samples first; required to switch a speaker to another model. */
            replace?: boolean;
            /** Speaker model id; the default speaker model when omitted. */
            model?: string;
        }

        interface Enrollment {
            readonly name: string;
            /** Samples the voiceprint averages so far. */
            readonly samples: number;
            /** Milliseconds of speech this call used. */
            readonly durationMillis: number;
            readonly modelId: string;
        }

        interface VerifyOptions {
            /** Cosine score between 0 and 1; the plugin's default of the speaker model when omitted. */
            threshold?: number;
        }

        interface IdentifyOptions extends VerifyOptions {
            /** Candidates to answer, an integer from 1 to 10 (default 3). */
            topK?: number;
        }

        interface Match {
            /** The speaker; for {@link Speaker.identify} null when no score reached the threshold. */
            readonly name: string | null;
            /** Cosine score, four decimals. */
            readonly score: number;
            readonly matched: boolean;
            /** The threshold used. */
            readonly threshold: number;
        }

        interface Verification extends Match {
            readonly name: string;
        }

        interface Identification extends Match {
            /** The best speakers, highest score first, at most `topK`. */
            readonly candidates: { readonly name: string; readonly score: number }[];
        }

        interface SpeakerInfo {
            readonly name: string;
            readonly samples: number;
            /** Last enrollment, milliseconds since the epoch. */
            readonly updatedAt: number;
            readonly modelId: string;
        }

        /**
         * Options shared by {@link API.diarize}, {@link API.detectLanguage} and
         * {@link API.tag}. AutoJs6 waits 10 minutes for each progress of the plugin (`TIMEOUT`
         * without one), with no limit on the whole call.
         */
        interface AnalysisOptions {
            /** Milliseconds of audio done and in all, called on this JS thread. */
            onProgress?: (done: number, total: number) => void;
        }

        interface DiarizeOptions extends AnalysisOptions {
            /** Segmentation model id (kind `segment`); default the default `segment` model. */
            model?: string;
            /** Speaker embedding model id (kind `speaker`); default the default `speaker` model. */
            speakerModel?: string;
            /** Number of speakers when known, an integer from 0 to 20; 0 (default) lets the plugin count them. */
            speakers?: number;
            /** Clustering threshold from 0 to 2, a larger one merges more voices into one speaker; default the plugin's value. */
            threshold?: number;
            /** Also names each speaker after the closest voiceprint enrolled with {@link API.speaker}; default false. */
            identify?: boolean;
        }

        interface DiarizationSegment {
            readonly startMillis: number;
            readonly endMillis: number;
            /** The speaker number, from 0 in order of first appearance. */
            readonly speaker: number;
        }

        interface DiarizationName {
            /** The speaker number of {@link DiarizationSegment.speaker}. */
            readonly speaker: number;
            /** The enrolled speaker whose voiceprint is closest, null when its score is below that speaker model's threshold. */
            readonly name: string | null;
            /** Cosine score of the closest voiceprint, four decimals; null when nothing could be compared. */
            readonly score: number | null;
        }

        interface Diarization {
            /** Speaker turns in ascending time. */
            readonly segments: DiarizationSegment[];
            /** Number of speakers found. */
            readonly speakers: number;
            /** Length of the decoded audio. */
            readonly durationMillis: number;
            /** The segmentation model used. */
            readonly modelId: string;
            /** With `identify: true`: one entry per speaker. */
            readonly names?: DiarizationName[];
        }

        interface DetectLanguageOptions extends AnalysisOptions {
            /** Language identification model id (kind `langid`); default the default `langid` model. */
            model?: string;
            /** Speech windows to judge, an integer from 1 to 60 (default 3); 60 windows cover 30 minutes. */
            windows?: number;
        }

        interface LanguageSegment {
            readonly startMillis: number;
            readonly endMillis: number;
            readonly language: string;
        }

        interface LanguageDetection {
            /** The language spoken longest over {@link segments} (3-Macaw Speech 1.3.0: of most windows), a Whisper code such as `'zh'`, `'en'` or `'ja'`; a tie goes to the language heard first. */
            readonly language: string;
            /** Every language heard with its share of the speaking time (3-Macaw Speech 1.3.0: of the windows; 0 to 1, four decimals), the largest first. */
            readonly candidates: { readonly language: string; readonly score: number }[];
            /** One entry per sentence (3-Macaw Speech 1.3.0: per window); a joined sentence spans the silence inside it. */
            readonly segments: LanguageSegment[];
            /** Length of the decoded audio. */
            readonly durationMillis: number;
            readonly modelId: string;
        }

        interface TagOptions extends AnalysisOptions {
            /** Audio tagging model id (kind `tagger`); default the default `tagger` model. */
            model?: string;
            /** Labels to answer, an integer from 1 to 20 (default 5); also the labels per window of `timeline`. */
            topK?: number;
            /** Also answers the `topK` labels of every 10 second window; default false. */
            timeline?: boolean;
        }

        interface AudioLabel {
            /** English AudioSet label such as `'Speech'` or `'Music'`. */
            readonly label: string;
            /** AudioSet ontology id such as `'/m/09x0r'`. */
            readonly mid: string;
            /** Four decimals. */
            readonly score: number;
        }

        interface TaggedLabel extends AudioLabel {
            /** The window where the label scored best. */
            readonly startMillis: number;
            readonly endMillis: number;
        }

        interface TagWindow {
            readonly startMillis: number;
            readonly endMillis: number;
            readonly labels: AudioLabel[];
        }

        interface Tagging {
            /** The `topK` labels with the best scores, best first. */
            readonly labels: TaggedLabel[];
            /** Length of the decoded audio. */
            readonly durationMillis: number;
            readonly modelId: string;
            /** With `timeline: true`: one entry per 10 second window. */
            readonly timeline?: TagWindow[];
        }

        /** Speaker voiceprints the plugin keeps (feature `speaker`, 3-Macaw Speech 1.3.0 and later). */
        interface Speaker {
            enroll(name: string, files: string | string[], options?: EnrollOptions | null, callOptions?: CallOptions): Promise<Enrollment>;
            enrollAsync(name: string, files: string | string[], options?: EnrollOptions | null, callOptions?: CallOptions): Promise<Enrollment>;
            verify(name: string, file: string, options?: VerifyOptions | null, callOptions?: CallOptions): Promise<Verification>;
            verifyAsync(name: string, file: string, options?: VerifyOptions | null, callOptions?: CallOptions): Promise<Verification>;
            identify(file: string, options?: IdentifyOptions | null, callOptions?: CallOptions): Promise<Identification>;
            identifyAsync(file: string, options?: IdentifyOptions | null, callOptions?: CallOptions): Promise<Identification>;
            list(callOptions?: CallOptions): Promise<SpeakerInfo[]>;
            remove(name: string, callOptions?: CallOptions): Promise<boolean>;
        }

        interface Models {
            /** Reads the plugin catalog and imported models without installing or accepting licenses. */
            list(filter?: ModelFilter | null, callOptions?: CallOptions): Promise<ModelInfo[]>;
            /** Explicitly downloads a catalog model. onProgress runs on this runtime's JS thread. */
            install(id: string, options?: InstallOptions | null, callOptions?: CallOptions): Promise<ModelInfo>;
            installAsync(id: string, options?: InstallOptions | null, callOptions?: CallOptions): Promise<ModelInfo>;
            /** Imports a host-readable tar.bz2 or zip archive. */
            importFile(path: string, options?: ImportOptions | null, callOptions?: CallOptions): Promise<ModelInfo>;
            /** Refused with SESSION_BUSY while the model is in use. */
            remove(id: string, callOptions?: CallOptions): Promise<boolean>;
            setDefault(kind: Kind, id: string, callOptions?: CallOptions): Promise<ModelInfo>;
            getDefault(kind: Kind, callOptions?: CallOptions): Promise<ModelInfo | null>;
            refreshCatalog(callOptions?: CallOptions): Promise<{ version: number; updated: boolean }>;
        }
  }
// END GENERATED SPEECH TYPES

// BEGIN GENERATED EPUB TYPES
export namespace RuntimeEpub {
    /** Default operation deadline: 60000 ms. A reader signal also cancels its active session. */
    type CallOptions = Pick<AutomationCallOptions, "signal" | "timeoutMs">;
  interface API {
    readonly EpubError: EpubErrorConstructor;
    open(source: Source, callOptions?: CallOptions): Promise<Book>;
    openAsync(source: Source, callOptions?: CallOptions): Promise<Book>;
    metadata(source: Source, callOptions?: CallOptions): Promise<Metadata>;
    metadataAsync(source: Source, callOptions?: CallOptions): Promise<Metadata>;
    toc(source: Source, callOptions?: CallOptions): Promise<TocEntry[]>;
    tocAsync(source: Source, callOptions?: CallOptions): Promise<TocEntry[]>;
    readingOrder(source: Source, callOptions?: CallOptions): Promise<ReadingOrderEntry[]>;
    readingOrderAsync(source: Source, callOptions?: CallOptions): Promise<ReadingOrderEntry[]>;
    text(source: Source, target?: TextTarget | null, options?: TextOptions | null, callOptions?: CallOptions): Promise<string>;
    textAsync(source: Source, target?: TextTarget | null, options?: TextOptions | null, callOptions?: CallOptions): Promise<string>;
    cover(source: Source, outputPath?: null, options?: ExportOptions | null, callOptions?: CallOptions): Promise<Uint8Array>;
    coverAsync(source: Source, outputPath?: null, options?: ExportOptions | null, callOptions?: CallOptions): Promise<Uint8Array>;
    cover(source: Source, outputPath: string, options?: ExportOptions | null, callOptions?: CallOptions): Promise<string>;
    coverAsync(source: Source, outputPath: string, options?: ExportOptions | null, callOptions?: CallOptions): Promise<string>;
    search(source: Source, query: string, options?: SearchOptions | null, callOptions?: CallOptions): Promise<SearchHit[]>;
    searchAsync(source: Source, query: string, options?: SearchOptions | null, callOptions?: CallOptions): Promise<SearchHit[]>;
    annotations(source: Source, callOptions?: CallOptions): Promise<Annotation[]>;
    annotationsAsync(source: Source, callOptions?: CallOptions): Promise<Annotation[]>;
    read(source: Source, options?: ReadOptions | null, callOptions?: CallOptions): Promise<ReaderSession>;
    readAsync(source: Source, options?: ReadOptions | null, callOptions?: CallOptions): Promise<ReaderSession>;
    isAvailable(callOptions?: CallOptions): Promise<boolean>;
    isAvailableAsync(callOptions?: CallOptions): Promise<boolean>;
    /** Releases this client. Future calls create a new client. */
    close(): Promise<void>;
  }

        type ErrorCode =
            | 'PLUGIN_UNAVAILABLE'
            | 'PLUGIN_DISABLED'
            | 'PLUGIN_INCOMPATIBLE'
            | 'FILE_NOT_FOUND'
            | 'FILE_UNREADABLE'
            | 'NOT_EPUB'
            | 'PARSE_FAILED'
            | 'ENCRYPTED'
            | 'RESOURCE_NOT_FOUND'
            | 'LIMIT_EXCEEDED'
            | 'INVALID_ARGUMENT'
            | 'SESSION_CLOSED'
            | 'SESSION_REPLACED'
            | 'READER_NOT_VISIBLE'
            | 'UNSUPPORTED_PREFERENCE'
            | 'CANCELLED'
            | 'TIMEOUT'
            | 'IO'
            | 'INTERNAL';

        /** `name` is `'EpubError'`; `toString()` yields `EpubError [CODE]: message`; `message` is not enumerable. */
        interface EpubError extends Error {
            readonly name: 'EpubError';
            readonly code: ErrorCode | string;
        }

        interface EpubErrorConstructor {
            (message?: string, code?: ErrorCode | string): EpubError;
            new(message?: string, code?: ErrorCode | string): EpubError;
            readonly prototype: EpubError;
        }

        interface OpenOptions {
            /** EPUB file path; relative paths resolve against the script working directory. */
            path: string;
            /** The name the plugin displays for the book (file name by default). */
            displayName?: string;
        }

        /** A file path or an options object naming the book. */
        type Source = string | OpenOptions;

        /** @see https://supermonster003.github.io/AutoJs6-Documentation/#/epubBookType */
        interface Metadata {
            title: string;
            authors: string[];
            language?: string;
            identifier?: string;
            publisher?: string;
            published?: string;
            modified?: string;
            /** At most 65536 characters. */
            description?: string;
            subjects: string[];
            layout: 'reflowable' | 'fixed';
            readingProgression: 'ltr' | 'rtl' | 'auto';
            /** The href of the cover resource, exportable through {@link Book.resource}. */
            cover?: string;
            /** Synthetic position count of the book (an approximate page count). */
            positions: number;
        }

        interface TocEntry {
            title: string;
            href: string;
            /** Always an array, possibly empty. */
            children: TocEntry[];
        }

        interface ReadingOrderEntry {
            href: string;
            /** Media type, empty when unknown. */
            type: string;
            title?: string;
        }

        /** A Readium locator (its JSON form). @see https://supermonster003.github.io/AutoJs6-Documentation/#/epubLocatorType */
        interface Locator {
            /** Publication-relative resource href, the same strings as in the toc, reading order and search hits. */
            href: string;
            /** Media type of the resource. */
            type: string;
            title?: string;
            locations?: LocatorLocations;
            text?: LocatorText;
        }

        interface LocatorLocations {
            fragments?: string[];
            /** Progression within the resource, 0 to 1. */
            progression?: number;
            /** Progression within the book, 0 to 1. */
            totalProgression?: number;
            /** Synthetic position, counted from 1. */
            position?: number;
            cssSelector?: string;
        }

        interface LocatorText {
            before?: string;
            highlight?: string;
            after?: string;
        }

        /** A resource href, a reading-order index (from 0), or an object with an `href` (toc entry, reading-order entry or locator). */
        type TextTarget = string | number | { href: string };

        type TextFormat = 'text' | 'markdown';

        interface TextOptions {
            /** Characters to skip at the start of the resource; single resource only. */
            offset?: number;
            /** Maximum characters returned; defaults to 4194304. */
            maxChars?: number;
            /** `'text'` (default) drops images, `'markdown'` keeps headings, images and quotations. */
            format?: TextFormat;
        }

        interface TextAllOptions {
            /** Maximum characters returned in total; defaults to 4194304. */
            maxChars?: number;
            format?: TextFormat;
        }

        interface ExportOptions {
            /** Replace an existing target file; defaults to false (`INVALID_ARGUMENT` then). */
            overwrite?: boolean;
        }

        interface SearchOptions {
            /** Defaults to 0. */
            offset?: number;
            /** 1 to 500, defaults to 50; `offset + limit` at most 500. */
            limit?: number;
        }

        interface SearchHit {
            href: string;
            /** Chapter title when known. */
            title?: string;
            /** The hit position; accepted by {@link ReaderSession.goTo} and {@link ReadOptions.locator}. */
            locator: Locator;
            text: {
                before: string;
                highlight: string;
                after: string;
            };
        }

        type Theme = 'light' | 'sepia' | 'dark';

        type ColumnCount = 'auto' | '1' | '2';

        type TextAlign = 'start' | 'end' | 'left' | 'right' | 'justify' | 'center';

        /**
         * Reading preferences; every key is optional, `null` resets a key to the reader's default.
         * Types and ranges are strict (`INVALID_ARGUMENT`, nothing is clamped); unknown keys are
         * reported through one `error` event with `UNSUPPORTED_PREFERENCE` while the known part
         * applies. Applied preferences become the reader's global defaults.
         * @see https://supermonster003.github.io/AutoJs6-Documentation/#/epubReaderSessionType
         */
        interface Preferences {
            /** 0.5 to 3.0, relative font size. */
            fontSize?: number | null;
            /** Font name of at most 120 characters. */
            fontFamily?: string | null;
            /** 1.0 to 2.0. */
            lineHeight?: number | null;
            /** 0.0 to 4.0. */
            pageMargins?: number | null;
            theme?: Theme | null;
            /** Scroll mode instead of paginated mode. */
            scroll?: boolean | null;
            columnCount?: ColumnCount | null;
            verticalText?: boolean | null;
            textAlign?: TextAlign | null;
            hyphens?: boolean | null;
            /** Keep the publisher styles; turned off when `lineHeight`, `textAlign` or `hyphens` is set without it. */
            publisherStyles?: boolean | null;
        }

        interface ReadOptions {
            /** Start at a resource (`#fragment` allowed). */
            href?: string;
            /** Start at a total progression, 0 to 1. */
            progression?: number;
            /** Start at a locator (at most 16 KiB) from an earlier event or search hit. */
            locator?: Locator;
            /** Preferences applied before the reader shows. */
            preferences?: Preferences;
        }

        interface CloseOptions {
            /** Also finish the reader Activity; defaults to false (the reader stays for the user). */
            finish?: boolean;
        }

        interface Bookmark {
            locator: Locator;
            /** UTC milliseconds. */
            createdAt: number;
            /** Chapter title when the reader recorded one. */
            title?: string;
            /** Excerpt when the reader recorded one. */
            text?: string;
        }

        type AnnotationStyle = 'highlight' | 'underline' | string;

        /**
         * A highlight or note the reader keeps for a book (3-Folio EPUB with contract version 2,
         * EPUB contract version 2), as listed by {@link Book.annotations}.
         */
        interface Annotation {
            /** The reader's own id, stable while the highlight exists. */
            id: number;
            style: AnnotationStyle;
            /** `#RRGGBB`. */
            color: string;
            /** The user's note; absent when the highlight has none. */
            note?: string;
            /** The selected text. */
            quote?: string;
            /** Chapter title when the reader recorded one. */
            title?: string;
            /** The selection; accepted by {@link ReaderSession.goTo} and {@link ReadOptions.locator}. */
            locator: Locator;
            /** UTC milliseconds. */
            createdAt: number;
            /** UTC milliseconds; equals `createdAt` until the first edit. */
            updatedAt: number;
        }

        /**
         * `user` (the user left the reader), `host` (the script called `close`), `replaced`
         * (a newer session took over), `timeout` (the reader did not show within 60 s), `error`
         * (the plugin side failed), `overflow` (the script did not drain the events: more than
         * 1024 pending reader events), `script-exit` (never emitted: the script is already gone).
         */
        type CloseReason = 'user' | 'host' | 'replaced' | 'timeout' | 'error' | 'overflow' | 'script-exit' | string;

        type SessionState = 'pending' | 'open' | 'closed';

        interface OpenEvent {
            locator: Locator | null;
            /** Book title. */
            title: string | null;
            href: string | null;
            /** Synthetic position count. */
            positions: number;
        }

        interface ProgressEvent {
            locator: Locator | null;
            /** Total progression, 0 to 1. */
            totalProgression: number | null;
            chapterTitle: string | null;
            href: string | null;
        }

        interface BookmarkEvent {
            action: 'added' | 'removed' | string;
            locator: Locator | null;
            /** UTC milliseconds. */
            createdAt: number | null;
            title: string | null;
            text: string | null;
        }

        /**
         * A highlight or note added, edited or removed in the reader (Readium EPUB Reader
         * plugin 1.1.0, EPUB contract version 2); the fields of {@link Annotation} with `null`
         * for the absent ones.
         */
        interface HighlightEvent {
            action: 'added' | 'updated' | 'removed' | string;
            id: number;
            style: AnnotationStyle;
            color: string;
            note: string | null;
            quote: string | null;
            title: string | null;
            locator: Locator | null;
            /** UTC milliseconds. */
            createdAt: number | null;
            updatedAt: number | null;
        }

        interface CloseEvent {
            reason: CloseReason;
        }


  /** Metadata properties are ready when open() resolves. Remote methods are asynchronous. */
  interface Book {
    readonly path: string;
    readonly isClosed: boolean;
    readonly metadata: Metadata;
    readonly toc: TocEntry[];
    readonly readingOrder: ReadingOrderEntry[];
    readonly positions: number;
    text(target?: TextTarget | null, options?: TextOptions | null, callOptions?: CallOptions): Promise<string>;
    textAsync(target?: TextTarget | null, options?: TextOptions | null, callOptions?: CallOptions): Promise<string>;
    textAll(options?: TextAllOptions | null, callOptions?: CallOptions): Promise<string>;
    textAllAsync(options?: TextAllOptions | null, callOptions?: CallOptions): Promise<string>;
    /** Original encoded cover bytes; use images.fromBytes() to decode them. */
    cover(outputPath?: null, options?: ExportOptions | null, callOptions?: CallOptions): Promise<Uint8Array>;
    coverAsync(outputPath?: null, options?: ExportOptions | null, callOptions?: CallOptions): Promise<Uint8Array>;
    cover(outputPath: string, options?: ExportOptions | null, callOptions?: CallOptions): Promise<string>;
    coverAsync(outputPath: string, options?: ExportOptions | null, callOptions?: CallOptions): Promise<string>;
    resource(href: string, outputPath: string, options?: ExportOptions | null, callOptions?: CallOptions): Promise<string>;
    resourceAsync(href: string, outputPath: string, options?: ExportOptions | null, callOptions?: CallOptions): Promise<string>;
    search(query: string, options?: SearchOptions | null, callOptions?: CallOptions): Promise<SearchHit[]>;
    searchAsync(query: string, options?: SearchOptions | null, callOptions?: CallOptions): Promise<SearchHit[]>;
    annotations(callOptions?: CallOptions): Promise<Annotation[]>;
    annotationsAsync(callOptions?: CallOptions): Promise<Annotation[]>;
    close(callOptions?: CallOptions): Promise<void>;
    /** `EpubBook { path: <path> }`, with `, closed` after the path once closed (Rhino's text). */
    toString(): string;
  }
  interface EventMap {
    open: OpenEvent;
    progress: ProgressEvent;
    bookmark: BookmarkEvent;
    highlight: HighlightEvent;
    error: EpubError;
    close: CloseEvent;
  }
  /** Live local snapshots, async remote controls and callbacks on this runtime's JS thread. */
  interface ReaderSession {
    readonly path: string;
    readonly state: SessionState;
    readonly isOpen: boolean;
    readonly isClosed: boolean;
    readonly locator: Locator | null;
    readonly progress: number;
    readonly title: string | null;
    readonly chapterTitle: string | null;
    readonly href: string | null;
    readonly positions: number;
    readonly reason: CloseReason | null;
    goTo(target: string | number | Locator, callOptions?: CallOptions): Promise<this>;
    next(callOptions?: CallOptions): Promise<this>;
    prev(callOptions?: CallOptions): Promise<this>;
    nextChapter(callOptions?: CallOptions): Promise<this>;
    prevChapter(callOptions?: CallOptions): Promise<this>;
    setPreferences(partial: Preferences, callOptions?: CallOptions): Promise<this>;
    bookmarks(callOptions?: CallOptions): Promise<Bookmark[]>;
    close(options?: CloseOptions | null, callOptions?: CallOptions): Promise<this>;
    on<K extends keyof EventMap>(name: K, listener: (event: EventMap[K]) => void): this;
    once<K extends keyof EventMap>(name: K, listener: (event: EventMap[K]) => void): this;
    addListener<K extends keyof EventMap>(name: K, listener: (event: EventMap[K]) => void): this;
    off<K extends keyof EventMap>(name: K, listener: (event: EventMap[K]) => void): this;
    removeListener<K extends keyof EventMap>(name: K, listener: (event: EventMap[K]) => void): this;
    removeAllListeners(name?: keyof EventMap): this;
    listenerCount(name: keyof EventMap): number;
  }
  }
// END GENERATED EPUB TYPES

// BEGIN GENERATED MAIL TYPES
export namespace RuntimeMail {
    /** Whole-operation deadline (60000 ms by default); a watch signal also cancels its active watch. */
    type CallOptions = Pick<AutomationCallOptions, "signal" | "timeoutMs">;
    interface API extends Operations {
      readonly MailError: MailErrorConstructor;
      /** Saved aliases require the signed host; packaged apps supply their own inline credentials. */
      connect(options: AccountOptions | string, callOptions?: CallOptions): Promise<Client>;
      connectAsync(options: AccountOptions | string, callOptions?: CallOptions): Promise<Client>;
      setDefault(client: Client | AccountOptions | string, callOptions?: CallOptions): Promise<Client>;
      readonly default: Client | null;
      /** Closes only the default account. */
      close(callOptions?: CallOptions): Promise<void>;
      /** Releases all accounts and watches owned by this facade. Future calls may reopen it. */
      dispose(): Promise<void>;
      readonly providers: Providers;
      /** Plugin-saved accounts are accessible only through the original signed-host route. */
      readonly accounts: Accounts;
    }


        /** An IMAP UID (number) or a POP3 UIDL (string). */
        type Uid = number | string;

        /** A bare UID or an object carrying `uid` (and optionally `folder`), such as a {@link Message}. */
        type MessageRef = Uid | { uid: Uid; folder?: string };

        /** One reference or an array of them; the folder of the first object rides along. */
        type MessageRefs = MessageRef | MessageRef[];

        /** A `Date`, UTC milliseconds, or an ISO-8601 string such as `'2026-09-01'`. */
        type DateLike = Date | number | string;

        /** `'a@b.c'`, `'Name <a@b.c>'`, a comma separated list of those, or `{ name, address }`. */
        type AddressLike = string | { name?: string | null; address: string };

        /** One address form or an array of them. */
        type AddressList = AddressLike | AddressLike[];

        type TlsMode = 'ssl' | 'starttls' | 'none';

        type AuthMethod = 'password' | 'xoauth2';

        type ReceiveProtocol = 'imap' | 'pop3';

        type ProviderId = 'gmail' | 'outlook' | 'office365' | 'qq' | '163' | '126' | 'icloud' | 'yahoo' | 'sina' | 'aliyun';

        type ErrorCode =
            | 'INVALID_ARGUMENT'
            | 'NO_DEFAULT_ACCOUNT'
            | 'ACCOUNT_NOT_FOUND'
            | 'PROVIDER_UNKNOWN'
            | 'AUTH_FAILED'
            | 'AUTH_MECHANISM_UNSUPPORTED'
            | 'CONNECT_FAILED'
            | 'TLS_FAILED'
            | 'TIMEOUT'
            | 'CANCELLED'
            | 'FOLDER_NOT_FOUND'
            | 'MESSAGE_NOT_FOUND'
            | 'ATTACHMENT_NOT_FOUND'
            | 'UNSUPPORTED_OPERATION'
            | 'LIMIT_EXCEEDED'
            | 'IO_FAILED'
            | 'SESSION_CLOSED'
            | 'WATCH_CLOSED'
            | 'SEND_REJECTED'
            | 'SERVER_ERROR'
            | 'PLUGIN_UNAVAILABLE'
            | 'INTERNAL';

        /** The five system flags by name, or any IMAP keyword. */
        type FlagName = 'seen' | 'flagged' | 'answered' | 'draft' | 'deleted' | (string & {});

        type FlagMode = 'add' | 'remove' | 'set';

        type SpecialUse = 'inbox' | 'sent' | 'drafts' | 'trash' | 'junk' | 'archive' | 'all' | 'flagged' | 'important';

        /** A server endpoint; `host` may be omitted when a provider preset supplies it. */
        interface Endpoint {
            host?: string;
            /** 1..65535; defaults by protocol and `tls` (IMAP 993 / 143, POP3 995 / 110, SMTP 465 / 587 / 25). */
            port?: number;
            /** Defaults to `'ssl'`. */
            tls?: TlsMode;
        }

        /** @see https://supermonster003.github.io/AutoJs6-Documentation/#/mailAccountOptionsType */
        interface AccountOptions {
            /** Provider preset; explicit fields override it. Not inferred from `address`. */
            provider?: ProviderId | string;
            /** Required. Also the default login name and sender address. */
            address: string;
            /** Login name, defaults to `address`. */
            user?: string;
            /** Display name used in `From`. */
            name?: string;
            /** Defaults by credential: `password` -> `'password'`, `accessToken` / `tokenProvider` -> `'xoauth2'`. */
            auth?: AuthMethod;
            /** Authorization code or app password; exclusive with `accessToken`. */
            password?: string;
            /** OAuth 2.0 access token (XOAUTH2); exclusive with `password`. */
            accessToken?: string;
            /**
             * Returns a fresh access token on the owning JS thread; Promises are awaited; called before the first login when
             * `accessToken` is absent and again (with one retry) when the server answers `AUTH_FAILED`.
             */
            tokenProvider?: () => string | Promise<string>;
            /** Defaults to `'imap'` unless only a POP3 endpoint exists. */
            receive?: ReceiveProtocol;
            imap?: Endpoint;
            pop3?: Endpoint;
            smtp?: Endpoint;
            /** Milliseconds; `connect` defaults to 15000, `read` to 60000, `write` to `read`; at most 10 minutes each. */
            timeout?: { connect?: number; read?: number; write?: number };
            /** `trustAll: true` skips certificate validation (debugging only). */
            tls?: { trustAll?: boolean };
            /** Prints a redacted protocol summary to `console.verbose`. */
            debug?: boolean;
            /** Fields of the IMAP `ID` command; sent automatically for presets that require it (163 / 126). */
            clientId?: { name?: string; version?: string };
        }

        /** `client.account`: the options without secrets (`auth: 'xoauth2'` added for token accounts), or `{ alias }`. */
        type AccountSnapshot = Partial<Omit<AccountOptions, 'password' | 'accessToken' | 'tokenProvider'>> & { alias?: string };

        interface ProviderEndpoint {
            host: string;
            port: number;
            tls: TlsMode;
        }

        interface Provider {
            id: ProviderId | string;
            name: string;
            domains: string[];
            imap: ProviderEndpoint | null;
            pop3: ProviderEndpoint | null;
            smtp: ProviderEndpoint | null;
            auth: AuthMethod[];
            authHint: string | null;
            /** The server files its own copy of sent mail, so `send` appends none. */
            autoSavesSent: boolean;
            sentFolder: string | null;
            requiresClientId: boolean;
            /** Whether IMAP IDLE really pushes new mail; null when unverified. */
            idlePush: boolean | null;
            /** Whether the POP3 server takes `AUTH XOAUTH2` only in the two-line form (Outlook.com, Microsoft 365). */
            pop3Xoauth2TwoLine: boolean;
            docsUrl: string | null;
            notes: string | null;
        }

        interface Providers {
            list(callOptions?: CallOptions): Promise<Provider[]>;
            get(id: string, callOptions?: CallOptions): Promise<Provider | null>;
            /** The preset whose `domains` contain the domain of `address`. */
            resolve(address: string, callOptions?: CallOptions): Promise<Provider | null>;
        }

        interface SavedAccount {
            alias: string;
            address?: string;
            user?: string;
            name?: string;
            provider?: string;
            auth?: AuthMethod;
            /**
             * Present when the account was signed in through the browser on the plugin's settings page
             * (Angus Mail 1.2.0): `auth` is then `xoauth2` and the plugin renews the access token itself.
             * The tokens never appear here.
             */
            oauth?: SavedAccountOAuth;
            receive?: ReceiveProtocol;
            imap?: ProviderEndpoint;
            pop3?: ProviderEndpoint;
            smtp?: ProviderEndpoint;
            default?: boolean;
            /** UTC milliseconds. */
            updatedAt?: number;
            /** Present (with the other fields absent) when the saved data cannot be parsed. */
            error?: string;
        }

        interface SavedAccountOAuth {
            /** The identity provider of the sign-in. */
            provider: 'google' | 'microsoft';
            /** UTC milliseconds of the sign-in; 0 when unknown. */
            authorizedAt: number;
            /** UTC milliseconds after which the current access token expires; the plugin renews it before a session. */
            expiresAt: number;
            /** True when a refresh was refused: sessions fail with AUTH_FAILED until the user signs in again in the plugin settings. */
            needsReauth: boolean;
        }

        interface Accounts {
            list(callOptions?: CallOptions): Promise<SavedAccount[]>;
            has(alias: string, callOptions?: CallOptions): Promise<boolean>;
        }

        /** `name` is `'MailError'`; `toString()` yields `MailError [CODE]: message`. */
        interface MailError extends Error {
            readonly name: 'MailError';
            readonly code: ErrorCode | string;
            readonly details: Record<string, unknown> | unknown[] | string | null;
            /** Worth retrying as is (network hiccup, timeout, closed session). */
            readonly retryable: boolean;
        }

        interface MailErrorConstructor {
            new(message: string, code?: ErrorCode | string, details?: Record<string, unknown> | unknown[] | string | null, retryable?: boolean): MailError;
            readonly prototype: MailError;
        }

        interface Address {
            name: string | null;
            address: string;
            /** `Name <address>` or `address`. */
            toString(): string;
        }

        /** @see https://supermonster003.github.io/AutoJs6-Documentation/#/mailMessageType */
        interface Attachment {
            /** MIME part number such as `'2'` or `'1.2'`. */
            partId: string;
            fileName: string;
            mimeType: string;
            /** Encoded part size in bytes, -1 when unknown. */
            size: number;
            contentId: string | null;
            inline: boolean;
            /** The owning message. */
            uid: Uid;
            folder: string;
            /** `client.download(attachment, target, options)`; returns the file path. */
            download(target?: string, options?: DownloadAsyncOptions, callOptions?: CallOptions): Promise<string>;
            downloadAsync(target?: string, options?: DownloadAsyncOptions, callOptions?: CallOptions): Promise<string>;
        }

        /** @see https://supermonster003.github.io/AutoJs6-Documentation/#/mailMessageType */
        interface Message {
            uid: Uid;
            folder: string;
            messageId: string | null;
            inReplyTo: string | null;
            references: string[];
            subject: string;
            from: Address | null;
            sender: Address | null;
            replyTo: Address[];
            to: Address[];
            cc: Address[];
            bcc: Address[];
            date: Date | null;
            receivedDate: Date | null;
            size: number;
            flags: string[];
            seen: boolean;
            flagged: boolean;
            answered: boolean;
            draft: boolean;
            deleted: boolean;
            hasAttachments: boolean;
            /** False for `fetch` / `search` envelopes; true after `get` / `load`. */
            bodyLoaded: boolean;
            text: string | null;
            html: string | null;
            /** Header name -> values, as returned by the server. */
            headers: { [name: string]: string[] };
            attachments: Attachment[];
            /** The inline body exceeded 256 KiB; the parts left out are in `bodyParts`. */
            bodyTruncated: boolean;
            bodyParts: Attachment[];
            /** RFC 822 source (ISO-8859-1 mapped), only with `includeRaw`. */
            raw: string | null;
            rawTruncated: boolean;
            /** `client.get(message, options)` on the client that produced this object. */
            load(options?: GetOptions, callOptions?: CallOptions): Promise<Message>;
            loadAsync(options?: GetOptions, callOptions?: CallOptions): Promise<Message>;
        }

        interface OutgoingAttachment {
            path: string;
            fileName?: string;
            mimeType?: string;
            contentId?: string;
            inline?: boolean;
        }

        /** The message of `send` and `append`; `subject` and at least one recipient are required. */
        interface SendMessage {
            /** A single address; defaults to the account address and `name`. */
            from?: AddressLike;
            to?: AddressList;
            cc?: AddressList;
            bcc?: AddressList;
            replyTo?: AddressList;
            subject: string;
            text?: string;
            html?: string;
            /** File paths or objects; at most 64, 200 MiB each. */
            attachments?: (string | OutgoingAttachment)[];
            /** At most 32 custom headers; the headers the plugin composes are refused. */
            headers?: { [name: string]: string | string[] };
            priority?: 'high' | 'normal' | 'low';
            inReplyTo?: string;
            references?: string | string[];
            date?: DateLike;
        }

        interface SendOptions {
            /** Append a copy to the sent folder; defaults to the preset's `autoSavesSent` being false. */
            saveToSent?: boolean;
        }

        interface SendResult {
            messageId: string;
            accepted: string[];
            rejected: string[];
            savedToSent: boolean;
            sentCopy: 'server' | 'appended' | 'failed' | 'none';
            sentFolder: string | null;
            saveError: string | null;
            elapsedMs: number;
        }

        interface FoldersOptions {
            subscribedOnly?: boolean;
            /** Also read `messages` / `unseen` of every folder (one round trip each). */
            status?: boolean;
        }

        interface Folder {
            name: string;
            path: string;
            delimiter: string | null;
            specialUse: SpecialUse | null;
            selectable: boolean;
            subscribed: boolean;
            messages: number | null;
            unseen: number | null;
            children: Folder[];
        }

        interface FolderStatus {
            name: string;
            path: string;
            messages: number;
            unseen: number;
            recent: number | null;
            uidNext: number | null;
            uidValidity: number | null;
        }

        /** `client.folder(path)`: a path bound to the client, no network until a method runs. */
        interface ClientFolder {
            readonly path: string;
            readonly name: string;
            status(callOptions?: CallOptions): Promise<FolderStatus>;
            statusAsync(callOptions?: CallOptions): Promise<FolderStatus>;
            create(callOptions?: CallOptions): Promise<Folder>;
            createAsync(callOptions?: CallOptions): Promise<Folder>;
            delete(callOptions?: CallOptions): Promise<boolean>;
            deleteAsync(callOptions?: CallOptions): Promise<boolean>;
            rename(newPath: string, callOptions?: CallOptions): Promise<Folder>;
            renameAsync(newPath: string, callOptions?: CallOptions): Promise<Folder>;
            toString(): string;
        }

        interface FetchOptions {
            /** Defaults to `'INBOX'`. */
            folder?: string;
            /** Defaults to 50, at most 1000. */
            limit?: number;
            /** UID cursor: only messages with a smaller UID (older pages). */
            before?: Uid;
            /** UID cursor: only messages with a greater UID (increments). */
            after?: Uid;
            /** `'desc'` (default) newest first. */
            order?: 'desc' | 'asc';
            /** IMAP only. */
            unseenOnly?: boolean;
        }

        /** @see https://supermonster003.github.io/AutoJs6-Documentation/#/mailSearchQueryType */
        interface SearchQuery {
            from?: string;
            to?: string;
            cc?: string;
            bcc?: string;
            subject?: string;
            body?: string;
            /** Subject, body, from or to. */
            text?: string;
            since?: DateLike;
            before?: DateLike;
            sentSince?: DateLike;
            sentBefore?: DateLike;
            seen?: boolean;
            flagged?: boolean;
            answered?: boolean;
            draft?: boolean;
            deleted?: boolean;
            /** Bytes. */
            larger?: number;
            smaller?: number;
            /** Header name -> substring. */
            header?: { [name: string]: string };
            messageId?: string;
            /** Top level only: `4711`, `'1:50'`, `'100:*'`, `'1,5,9:12'` or an array of those. */
            uid?: number | string | (number | string)[];
            and?: SearchQuery[];
            or?: SearchQuery[];
            not?: SearchQuery;
        }

        interface SearchOptions {
            folder?: string;
            limit?: number;
            before?: Uid;
            /** `'client'` (default): filter on the client when the server refuses; `'none'`; `'always'`. */
            fallback?: 'client' | 'none' | 'always';
        }

        /** The matches, newest first, plus a non-enumerable `fallback` telling which path answered. */
        interface SearchResult extends Array<Message> {
            readonly fallback: 'server' | 'client';
        }

        interface GetOptions {
            folder?: string;
            /** Do not mark the message seen; defaults to true. */
            peek?: boolean;
            includeRaw?: boolean;
        }

        /** An attachment object or `{ uid, partId }`. */
        type AttachmentRef = Attachment | { uid: Uid; partId: string; folder?: string; fileName?: string };

        interface DownloadOptions {
            folder?: string;
            /** Overwrite an existing file; otherwise a numbered name is used. */
            overwrite?: boolean;
        }

        interface DownloadAsyncOptions extends DownloadOptions {
            /** `total` is null when the size is unknown. */
            onProgress?: (transferred: number, total: number | null) => void;
        }

        interface FolderOptions {
            folder?: string;
        }

        interface TransferOptions {
            /** Source folder, defaults to `'INBOX'`. */
            from?: string;
            folder?: string;
        }

        interface DeleteOptions {
            folder?: string;
            /** IMAP: expunge right away; defaults to false. */
            expunge?: boolean;
        }

        interface WatchOptions {
            /** Defaults to `'INBOX'`. */
            folder?: string;
            /** `'auto'` (default) uses IDLE when the server pushes, else polling. */
            mode?: 'auto' | 'idle' | 'poll';
            /** Defaults to 60000, at least 15000. */
            pollIntervalMs?: number;
            /** Deliver `message` events with the body loaded. */
            fetchBody?: boolean;
            /** Reconnect and keep watching after a connection loss; defaults to true. */
            reconnect?: boolean;
        }

        type WatchCloseReason = 'stopped' | 'error' | 'closed' | 'script-exit' | 'plugin-died' | 'overflow' | string;

        /** The event emitter returned by `watch`. @see https://supermonster003.github.io/AutoJs6-Documentation/#/mailClientType */
        interface WatchEventMap {
            message: [message: Message, watch: Watch];
            mode: [mode: 'idle' | 'poll'];
            resync: [reason: string];
            error: [error: MailError];
            close: [reason: WatchCloseReason];
        }
        interface Watch {
            readonly folder: string;
            readonly mode: 'idle' | 'poll' | null;
            readonly generation: number;
            readonly isActive: boolean;
            readonly isClosed: boolean;
            readonly state: 'active' | 'closed';
            readonly reason: WatchCloseReason | null;
            stop(callOptions?: CallOptions): Promise<this>;
            on<K extends keyof WatchEventMap>(name: K, listener: (...args: WatchEventMap[K]) => void): this;
            once<K extends keyof WatchEventMap>(name: K, listener: (...args: WatchEventMap[K]) => void): this;
            addListener<K extends keyof WatchEventMap>(name: K, listener: (...args: WatchEventMap[K]) => void): this;
            off<K extends keyof WatchEventMap>(name: K, listener: (...args: WatchEventMap[K]) => void): this;
            removeListener<K extends keyof WatchEventMap>(name: K, listener: (...args: WatchEventMap[K]) => void): this;
            removeAllListeners(name?: keyof WatchEventMap): this;
            listenerCount(name: keyof WatchEventMap): number;
        }

        interface EndpointReport {
            protocol: 'imap' | 'pop3' | 'smtp';
            host: string;
            port: number;
            tls: TlsMode;
            ok: boolean;
            elapsedMs: number;
            /** Advertised capabilities or extensions, such as `'IDLE'`, `'UIDPLUS'`, `'SIZE'`. */
            capabilities: string[];
            error: { code: ErrorCode | string; message: string; details: string | null; retryable: boolean } | null;
        }

        interface SessionTestResult {
            ok: boolean;
            /** The normalized account without secrets. */
            account: {
                address: string;
                user: string;
                name: string | null;
                auth: AuthMethod;
                receive: ReceiveProtocol;
                provider: string | null;
                imap: ProviderEndpoint | null;
                pop3: ProviderEndpoint | null;
                smtp: ProviderEndpoint | null;
                insecure: boolean;
                debug: boolean;
            };
            imap: EndpointReport | null;
            pop3: EndpointReport | null;
            smtp: EndpointReport | null;
            elapsedMs: number;
        }

        /**
         * The network methods shared by Client and the module return Promises. Async names are aliases.
         * folder creates a local helper; watch returns a Promise of its live event handle.
         */
        interface Operations {

            /** Probes the receive endpoint and SMTP; endpoint failures land in the report, not as exceptions. */
            test(callOptions?: CallOptions): Promise<SessionTestResult>;
            testAsync(callOptions?: CallOptions): Promise<SessionTestResult>;

            /** Sends through SMTP; `SEND_REJECTED` when the server refuses the message or every recipient. */
            send(message: SendMessage, options?: SendOptions, callOptions?: CallOptions): Promise<SendResult>;
            sendAsync(message: SendMessage, options?: SendOptions, callOptions?: CallOptions): Promise<SendResult>;

            /** The folder tree (POP3: `INBOX` only). */
            folders(options?: FoldersOptions, callOptions?: CallOptions): Promise<Folder[]>;
            foldersAsync(options?: FoldersOptions, callOptions?: CallOptions): Promise<Folder[]>;

            /** A path bound to the client; no network access. */
            folder(path: string): ClientFolder;

            /** IMAP only. */
            folderStatus(path: string, callOptions?: CallOptions): Promise<FolderStatus>;
            folderStatusAsync(path: string, callOptions?: CallOptions): Promise<FolderStatus>;

            /** IMAP only. */
            createFolder(path: string, callOptions?: CallOptions): Promise<Folder>;
            createFolderAsync(path: string, callOptions?: CallOptions): Promise<Folder>;

            /** IMAP only; always true. */
            deleteFolder(path: string, callOptions?: CallOptions): Promise<boolean>;
            deleteFolderAsync(path: string, callOptions?: CallOptions): Promise<boolean>;

            /** IMAP only. */
            renameFolder(path: string, newPath: string, callOptions?: CallOptions): Promise<Folder>;
            renameFolderAsync(path: string, newPath: string, callOptions?: CallOptions): Promise<Folder>;

            /** Envelopes (no body), newest first by default. */
            fetch(options?: FetchOptions, callOptions?: CallOptions): Promise<Message[]>;
            fetchAsync(options?: FetchOptions, callOptions?: CallOptions): Promise<Message[]>;

            /** Envelopes matching `query`; the array carries `fallback`. */
            search(query: SearchQuery, options?: SearchOptions, callOptions?: CallOptions): Promise<SearchResult>;
            searchAsync(query: SearchQuery, options?: SearchOptions, callOptions?: CallOptions): Promise<SearchResult>;

            /** The message with body, headers and attachment metadata. */
            get(uid: MessageRef, options?: GetOptions, callOptions?: CallOptions): Promise<Message>;
            getAsync(uid: MessageRef, options?: GetOptions, callOptions?: CallOptions): Promise<Message>;

            /** Alias of `get`. */
            fetchBody(uid: MessageRef, options?: GetOptions, callOptions?: CallOptions): Promise<Message>;
            fetchBodyAsync(uid: MessageRef, options?: GetOptions, callOptions?: CallOptions): Promise<Message>;

            /** Streams an attachment into `target` (directory or file path, default cwd); returns the file path. */
            download(attachment: AttachmentRef, target?: string, options?: DownloadAsyncOptions, callOptions?: CallOptions): Promise<string>;
            downloadAsync(attachment: AttachmentRef, target?: string, options?: DownloadAsyncOptions, callOptions?: CallOptions): Promise<string>;

            /** Writes the RFC 822 source to `target` (directory: `<uid>.eml`); returns the file path. */
            raw(uid: MessageRef, target?: string, options?: DownloadAsyncOptions, callOptions?: CallOptions): Promise<string>;
            rawAsync(uid: MessageRef, target?: string, options?: DownloadAsyncOptions, callOptions?: CallOptions): Promise<string>;

            /** IMAP only; returns the affected UIDs. */
            setFlags(uids: MessageRefs, flags: FlagName | FlagName[], mode?: FlagMode, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;
            setFlagsAsync(uids: MessageRefs, flags: FlagName | FlagName[], mode?: FlagMode, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;

            /** `setFlags(uids, 'seen', 'add')`. */
            markRead(uids: MessageRefs, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;
            markReadAsync(uids: MessageRefs, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;

            /** `setFlags(uids, 'seen', 'remove')`. */
            markUnread(uids: MessageRefs, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;
            markUnreadAsync(uids: MessageRefs, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;

            /** `setFlags(uids, 'flagged', 'add')`. */
            flag(uids: MessageRefs, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;
            flagAsync(uids: MessageRefs, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;

            /** `setFlags(uids, 'flagged', 'remove')`. */
            unflag(uids: MessageRefs, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;
            unflagAsync(uids: MessageRefs, options?: FolderOptions, callOptions?: CallOptions): Promise<Uid[]>;

            /** IMAP only; the new UIDs when the server reports them (UIDPLUS), else true. */
            move(uids: MessageRefs, folder: string, options?: TransferOptions, callOptions?: CallOptions): Promise<number[] | true>;
            moveAsync(uids: MessageRefs, folder: string, options?: TransferOptions, callOptions?: CallOptions): Promise<number[] | true>;

            /** IMAP only; like `move` but keeps the source. */
            copy(uids: MessageRefs, folder: string, options?: TransferOptions, callOptions?: CallOptions): Promise<number[] | true>;
            copyAsync(uids: MessageRefs, folder: string, options?: TransferOptions, callOptions?: CallOptions): Promise<number[] | true>;

            /** IMAP: marks `deleted` (expunge on request); POP3: `DELE`, committed when the call ends. */
            delete(uids: MessageRefs, options?: DeleteOptions, callOptions?: CallOptions): Promise<Uid[]>;
            deleteAsync(uids: MessageRefs, options?: DeleteOptions, callOptions?: CallOptions): Promise<Uid[]>;

            /** IMAP only; the number of messages removed. */
            expunge(folder?: string, callOptions?: CallOptions): Promise<number>;
            expungeAsync(folder?: string, callOptions?: CallOptions): Promise<number>;

            /** IMAP only; the new UID when the server reports it (APPENDUID), else null. */
            append(folder: string, message: SendMessage, flags?: FlagName | FlagName[], callOptions?: CallOptions): Promise<number | null>;
            appendAsync(folder: string, message: SendMessage, flags?: FlagName | FlagName[], callOptions?: CallOptions): Promise<number | null>;

            /** Starts watching `folder` (default `'INBOX'`) for new mail; at most 4 watches per client. */
            watch(folder?: string, options?: WatchOptions, callOptions?: CallOptions): Promise<Watch>;
            watch(options: WatchOptions, callOptions?: CallOptions): Promise<Watch>;

        }

        /**
         * The session object returned by {@link connect}.
         * @see https://supermonster003.github.io/AutoJs6-Documentation/#/mailClientType
         */
        interface Client extends Operations {

            /** The connect options without secrets, or `{ alias }`. */
            readonly account: AccountSnapshot;

            /** Whether the plugin session is currently usable (reopened automatically by the next call). */
            readonly isConnected: boolean;

            readonly isClosed: boolean;

            /** Stops every watch and closes the connections; later calls fail with `SESSION_CLOSED`. */
            close(callOptions?: CallOptions): Promise<void>;

            /** `MailClient { provider=qq, address=user@qq.com }`. */
            toString(): string;

        }

  }
// END GENERATED MAIL TYPES

// BEGIN GENERATED FLOW TYPES
export namespace RuntimeFlow {
    interface FlowError extends Error {
      readonly code: "TIMEOUT" | "ACTION_FAILED" | "CANCELLED" | "A11Y_UNAVAILABLE" | "INVALID_TARGET";
      readonly step: string;
      readonly selector: string | null;
      readonly elapsed: number;
      readonly attempts: number;
      readonly reason: string | null;
    }
    interface FlowErrorConstructor {
      new(code: FlowError["code"], step: string, selector?: string | null, elapsed?: number, attempts?: number, reason?: string | null): FlowError;
      (code: FlowError["code"], step: string, selector?: string | null, elapsed?: number, attempts?: number, reason?: string | null): FlowError;
      readonly prototype: FlowError;
    }
    interface Bounds { left: number; top: number; right: number; bottom: number; }
    type Pattern = string | RegExp | {pattern: string; flags?: string};
    /** Exact IDs/class names; regexes use whole-value Android matching with i/m/s flags. */
    interface Selector {
      text?: string; textContains?: string; textMatches?: Pattern;
      desc?: string; descContains?: string; descMatches?: Pattern;
      id?: string; idMatches?: Pattern; className?: string; classNameMatches?: Pattern;
      content?: string; contentMatches?: Pattern;
      clickable?: boolean; enabled?: boolean; scrollable?: boolean; visibleToUser?: boolean;
      checkable?: boolean; checked?: boolean; editable?: boolean; focused?: boolean; selected?: boolean;
      depth?: number; boundsInside?: Bounds; boundsContains?: Bounds;
    }
    /** Immutable-in-origin JSON data. Actions relocate a unique matching node in the same window; stale snapshots reject. */
    interface NodeSnapshot {
      text: string; desc: string | null; id: string | null; className: string | null;
      bounds: Bounds; clickable: boolean; enabled: boolean; visibleToUser: boolean;
      scrollable: boolean; checked: boolean; selected: boolean; packageName: string;
      windowId: number; depth: number; indexInParent: number;
      checkable: boolean; editable: boolean; focused: boolean;
    }
    type Point = readonly [x: number, y: number];
    interface PointValue { x: number; y: number; }
    type Stroke = readonly [duration: number, first: Point, ...points: Point[]] | readonly [start: number, duration: number, first: Point, ...points: Point[]];
    type WidgetResult = "#" | "w" | "widget";
    type WidgetsResult = "[]" | "ws" | "widgets" | "{}" | "wc" | "collection" | "list" | "##" | "#[]" | "[#]" | "w[]" | "[w]" | "#{}" | "{#}" | "w{}" | "{w}";
    type ContentResult = "$" | "txt" | "content";
    type ContentsResult = "contents" | "$$" | "$[]" | "[$]" | "txt[]" | "[txt]" | "content[]" | "[content]";
    type PointResult = "." | "pt" | "point";
    type PointsResult = "points" | "pts" | ".." | ".[]" | "[.]" | "point[]" | "[point]" | "pt[]" | "[pt]";
    type NumericProjection = "childCount" | "width" | "height" | "centerX" | "centerY" | "left" | "top" | "right" | "bottom";
    type Projection = NodeProperty | NumericProjection | "parent" | "point" | "content";
    type ResultType = WidgetResult | WidgetsResult | ContentResult | ContentsResult | PointResult | PointsResult | "?" | "exists" | "@" | "selector" | "sel" | Projection | "" |
      readonly [] | readonly [Projection | WidgetResult | ContentResult | PointResult] | readonly ["child", number] | readonly ["compass", string];
    /** Collections are JSON arrays; projections expose documented data and navigation, never Java reflection. */
    type ResultOf<R> = R extends readonly ["child", number] | readonly ["compass", string] ? NodeSnapshot :
      R extends readonly [] | readonly [WidgetResult] ? NodeSnapshot[] :
      R extends readonly ["$" | "txt"] ? string[] : R extends readonly ["." | "pt"] ? PointValue[] :
      R extends readonly [infer P] ? ResultOf<P> : R extends NodeProperty ? NodeSnapshot[R] :
      R extends NumericProjection ? number : R extends "parent" | WidgetResult ? NodeSnapshot :
      R extends WidgetsResult ? NodeSnapshot[] : R extends ContentResult ? string : R extends ContentsResult ? string[] :
      R extends PointResult ? PointValue : R extends PointsResult ? PointValue[] :
      R extends "?" | "exists" ? true : R extends "@" | "selector" | "sel" ? Selector : never;
    interface ScopeOptions {
      /** A fresh snapshot. Non-null fields override inherited scope; null/undefined keep it. */
      root?: NodeSnapshot | null; compass?: string | null; resultType?: ResultType | null;
    }
    type Condition<T> = (() => T | PromiseLike<T>) | PromiseLike<T>;
    interface Humanize { offset?: number | [number, number]; delay?: number | [number, number]; }
    interface Defaults { timeout: number; interval: number; stableFor: number; recoverService: boolean; trace: boolean; strictActions: boolean; humanize: Humanize | false; }
    interface WaitOptions<T = unknown> extends ScopeOptions {
      /** Milliseconds, 10000 by default; Infinity is unbounded, 0 performs one probe. */
      timeout?: number;
      /** Milliseconds, 200 by default. */
      interval?: number;
      /** Maximum probes, a positive integer or Infinity. */
      times?: number;
      /** Milliseconds of continuous stability, 100 by default. */
      stableFor?: number;
      compare?: "fingerprint" | "bounds" | "content" | ((previous: T, next: T) => boolean | PromiseLike<boolean>);
      /** An acyclic projection copied after each sample. Mutually exclusive with compare. */
      snapshot?: (value: T) => unknown | PromiseLike<unknown>;
      missing?: "reset" | "fail";
      /** Wait quietly through service outages; this does not grant permissions or open Settings. */
      recoverService?: boolean;
    }
    interface Wait<S = NodeSnapshot> {
      (node: NodeSnapshot, options?: WaitOptions<NodeSnapshot>): Flow<NodeSnapshot, S>;
      <R extends ResultType>(selector: Selector | string | RegExp, options: WaitOptions<ResultOf<R>> & {resultType: R}): Flow<ResultOf<R>, S>;
      <R extends ResultType, U = ResultOf<R>>(selector: Selector | string | RegExp, options: WaitOptions<ResultOf<R>> & {resultType: R}, onOk: Success<ResultOf<R>, U> | null, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      <T>(condition: Condition<T>, options?: WaitOptions<T>): Flow<T, S>;
      <T>(condition: Condition<T>, timeout?: number, interval?: number): Flow<T, S>;
      (selector: Selector | string | RegExp, options?: WaitOptions<S>): Flow<S, S>;
      (selector: Selector | string | RegExp, timeout?: number, interval?: number): Flow<S, S>;
      <T, U = T>(condition: Condition<T>, options: WaitOptions<T>, onOk?: Success<T, U> | null, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      <U = S>(selector: Selector | string | RegExp, options: WaitOptions<S>, onOk?: Success<S, U> | null, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
    }
    interface BooleanWait<S = NodeSnapshot> {
      (condition: Condition<unknown> | NodeSnapshot | Selector | string | RegExp, options?: WaitOptions): Flow<boolean, S>;
      (condition: Condition<unknown> | NodeSnapshot | Selector | string | RegExp, timeout?: number, interval?: number): Flow<boolean, S>;
    }
    interface ComponentWait<S = NodeSnapshot> {
      (name: string, options?: WaitOptions<boolean>): Flow<boolean, S>;
      (name: string, timeout?: number, interval?: number): Flow<boolean, S>;
    }
    type OptionalOptions = Pick<WaitOptions, "timeout" | "interval" | "times" | "recoverService" | "root" | "compass" | "resultType">;
    interface RepeatOptions extends ScopeOptions {
      timeout?: number; interval?: number;
      /** Maximum actions; 0 is unlimited within the finite timeout. */
      maxAttempts?: number;
      retryOn?: (error: unknown, attempt: number) => boolean | PromiseLike<boolean>;
    }
    interface Waits<S = NodeSnapshot> {
      readonly wait: Wait<S>; readonly waitUntil: Wait<S>; readonly waitWhile: BooleanWait<S>;
      readonly waitForStable: Wait<S>; readonly waitForVisible: Wait<S>;
      readonly waitForHidden: BooleanWait<S>; readonly waitForGone: BooleanWait<S>;
      readonly waitForActivity: ComponentWait<S>; readonly waitForPackage: ComponentWait<S>;
    }
    type Target = Selector | string | RegExp | NodeSnapshot | (() => NodeSnapshot | null | PromiseLike<NodeSnapshot | null>);
    type Probe = Target | (() => unknown) | boolean | number;
    interface ToolOptions {
      /** Bounds the whole portable operation, including callbacks. Infinity is unbounded. With 0, locate once under the captured default operation budget. */
      timeout?: number; interval?: number; root?: Target; humanize?: Humanize | boolean;
    }
    interface SmartClickOptions extends ToolOptions {
      climb?: boolean; maxClimb?: number;
      /** True by default and requires the gesture grant before the first click. */
      gestureFallback?: boolean;
      verify?: Probe; verifyTimeout?: number; verifyInterval?: number; offset?: number | [number, number];
    }
    type BoundsClickOptions = Omit<SmartClickOptions, "climb" | "maxClimb" | "gestureFallback">;
    interface ClickResult { ok: true; method: "node" | "ancestor" | "gesture"; target: NodeSnapshot; verified: unknown; }
    interface Found { index: number; target: Target; node: NodeSnapshot; }
    interface Clicked extends Found { method: ClickResult["method"]; verified: unknown; }
    type Dismissed = Clicked;
    interface ScrollOptions extends ToolOptions {
      container?: Target; direction?: "up" | "down" | "left" | "right"; maxSteps?: number;
      method?: "action" | "gesture"; stopAtEnd?: boolean; settle?: number; gestureDuration?: number;
    }
    interface TypeIntoOptions extends ToolOptions { clear?: boolean; submit?: boolean; verify?: boolean; verifyTimeout?: number; verifyInterval?: number; }
    interface PopupOptions extends ToolOptions {
      once?: boolean;
      /** Flow supports finite dismissal passes; persistent watch belongs to the Rhino synchronous API. */
      watch?: false;
      settle?: number; maxRounds?: number; debounce?: number; click?: SmartClickOptions;
    }
    type NodeProperty = "text" | "desc" | "id" | "className" | "packageName" | "bounds" | "depth" | "indexInParent" | "clickable" | "enabled" | "scrollable" | "visibleToUser" | "checked" | "checkable" | "editable" | "focused" | "selected";
    interface CollectOptions<T = string> extends Omit<ScrollOptions, "container" | "stopAtEnd"> {
      resultType?: "$" | "#" | NodeProperty | ((node: NodeSnapshot) => T | PromiseLike<T>);
      dedupe?: boolean; until?: (item: T) => unknown; maxItems?: number;
    }
    interface LaunchOptions { timeout?: number; interval?: number; bringToFront?: boolean; }
    interface LaunchResult { packageName: string; launched: boolean; elapsed: number; attempts: number; }
    interface BackOptions extends ToolOptions { maxTimes?: number; delay?: number; }
    interface ToggleOptions extends ToolOptions { verifyTimeout?: number; verifyInterval?: number; click?: SmartClickOptions; }
    interface ToggleResult { node: NodeSnapshot; changed: boolean; checked: boolean; method: ClickResult["method"] | null; }
    type Success<T, U> = (value: T) => U | PromiseLike<U>;
    interface ToolCall<A extends unknown[], O, R, S = NodeSnapshot> {
      (...args: [...positional: A, options?: O]): Flow<R, S>;
      <U = R>(...args: [...positional: A, options: O | undefined, onOk: Success<R, U> | null, onError?: (error: unknown) => U | PromiseLike<U>]): Flow<U, S>;
      <U = R>(...args: [...positional: A, onOk: Success<R, U>, onError?: (error: unknown) => U | PromiseLike<U>]): Flow<U, S>;
    }
    interface CollectRoot<S = NodeSnapshot> {
      (container: Target | null, item: Target, options?: Omit<CollectOptions<string>, "resultType"> & {resultType?: "$"}): Flow<string[], S>;
      (container: Target | null, item: Target, options: CollectOptions<NodeSnapshot> & {resultType: "#"}): Flow<NodeSnapshot[], S>;
      <K extends NodeProperty>(container: Target | null, item: Target, options: CollectOptions<NodeSnapshot[K]> & {resultType: K}): Flow<NodeSnapshot[K][], S>;
      <T>(container: Target | null, item: Target, options: CollectOptions<T> & {resultType: (node: NodeSnapshot) => T | PromiseLike<T>}): Flow<T[], S>;
    }
    interface CollectChain<S = NodeSnapshot> {
      (item: Target, options?: Omit<CollectOptions<string>, "resultType"> & {resultType?: "$"}): Flow<string[], S>;
      (item: Target, options: CollectOptions<NodeSnapshot> & {resultType: "#"}): Flow<NodeSnapshot[], S>;
      <K extends NodeProperty>(item: Target, options: CollectOptions<NodeSnapshot[K]> & {resultType: K}): Flow<NodeSnapshot[K][], S>;
      <T>(item: Target, options: CollectOptions<T> & {resultType: (node: NodeSnapshot) => T | PromiseLike<T>}): Flow<T[], S>;
    }
    interface SharedTools<S = NodeSnapshot> {
      readonly clickIfExists: ToolCall<[target: Target], SmartClickOptions | number, boolean, S>;
      readonly clickBoundsIfExists: ToolCall<[target: Target], BoundsClickOptions | number, boolean, S>;
      readonly clickAny: ToolCall<[targets: readonly Target[]], SmartClickOptions | number, Clicked | null, S>;
      readonly clickBoundsAny: ToolCall<[targets: readonly Target[]], BoundsClickOptions | number, Clicked | null, S>;
      readonly findAny: ToolCall<[targets: readonly Target[]], ToolOptions | number, Found | null, S>;
      /** On a chain, the incoming value supplies container when options.container is absent. */
      readonly scrollUntil: ToolCall<[target: Target], ScrollOptions, NodeSnapshot, S>;
      readonly launchAndWait: ToolCall<[app: string], LaunchOptions | number, LaunchResult, S>;
      readonly backUntil: ToolCall<[condition: Probe], BackOptions | number, unknown, S>;
      readonly backToApp: ToolCall<[app: string], BackOptions | number, string, S>;
    }
    interface ClickWaitOptions extends WaitOptions<NodeSnapshot> { strict?: boolean; delay?: number | [number, number]; }
    interface ClickWait<S = NodeSnapshot> {
      (target: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, options?: ClickWaitOptions): Flow<NodeSnapshot, S>;
      (target: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, timeout?: number, interval?: number): Flow<NodeSnapshot, S>;
      <T = NodeSnapshot>(target: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, options: ClickWaitOptions, onOk: Success<NodeSnapshot, T> | null, onError?: (error: unknown) => T | PromiseLike<T>): Flow<T, S>;
    }
    interface ClickWaitAfter<S = NodeSnapshot> {
      (target: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, options: ClickWaitOptions & {delay: number | [number, number]}): Flow<NodeSnapshot, S>;
      (target: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, timeout: number, interval: number, delayMin: number, delayMax?: number): Flow<NodeSnapshot, S>;
    }
    interface ClickWaits<S = NodeSnapshot> {
      readonly waitThenClick: ClickWait<S>; readonly clickWait: ClickWait<S>;
      readonly waitThenClickBounds: ClickWait<S>; readonly clickBoundsWait: ClickWait<S>; readonly waitThenLongClick: ClickWait<S>;
      readonly waitForStableThenClick: ClickWait<S>; readonly clickWhenStable: ClickWait<S>;
      readonly waitForStableThenClickBounds: ClickWait<S>; readonly clickBoundsWhenStable: ClickWait<S>;
      readonly clickWhenStableAfter: ClickWaitAfter<S>; readonly clickBoundsWhenStableAfter: ClickWaitAfter<S>;
    }
    interface EventFlow<T, S = NodeSnapshot> extends Flow<T, S> {
      /** Resolves after the actual listener is installed. Rejects if installation or the wait fails first. */
      readonly ready: Promise<void>;
    }
    type EventTypes = string | number | readonly (string | number)[] | null;
    interface IdleOptions { quietFor?: number; timeout?: number; eventTypes?: EventTypes; }
    interface IdleResult { quietFor: number; elapsed: number; events: number; }
    interface AccessibilityEventSnapshot { type: string; eventType: number; packageName: string; className: string; text: string; contentDescription: string; eventTime: number; windowId: number; contentChangeTypes: number; }
    interface ToastSnapshot { type: "toast"; packageName: string; text: string; }
    interface NotificationSnapshot { type: "notification"; packageName: string; title: string; text: string; }
    type EventFilter = {packageName?: Pattern; className?: Pattern; text?: Pattern} | ((event: AccessibilityEventSnapshot) => unknown);
    type ToastFilter = Pattern | {packageName?: Pattern; text?: Pattern} | ((toast: ToastSnapshot) => unknown);
    type NotificationFilter = Pattern | {packageName?: Pattern; title?: Pattern; text?: Pattern} | ((notification: NotificationSnapshot) => unknown);
    interface EventWaits<T, S = NodeSnapshot> {
      waitForIdle(options?: IdleOptions | number): EventFlow<T, S>;
      waitForEvent(types?: EventTypes, filter?: EventFilter | null, timeout?: number): EventFlow<AccessibilityEventSnapshot, S>;
      waitForEvent(types: EventTypes, timeout: number): EventFlow<AccessibilityEventSnapshot, S>;
      waitForToast(filter?: ToastFilter | null, timeout?: number): EventFlow<ToastSnapshot, S>;
      waitForToast(timeout: number): EventFlow<ToastSnapshot, S>;
      waitForNotification(filter?: NotificationFilter | null, timeout?: number): EventFlow<NotificationSnapshot, S>;
      waitForNotification(timeout: number): EventFlow<NotificationSnapshot, S>;
    }
    interface ActionCall<A extends unknown[], T = NodeSnapshot, S = NodeSnapshot> {
      (...args: A): Flow<T | false, S>;
      <U = T | false>(...args: [...positional: A, onOk: Success<T | false, U>, onError?: (error: unknown) => U | PromiseLike<U>]): Flow<U, S>;
    }
    interface NodeActions<T = NodeSnapshot, S = NodeSnapshot> {
      readonly click: ActionCall<[], T, S>; readonly longClick: ActionCall<[], T, S>; readonly clickBounds: ActionCall<[offsetX?: number, offsetY?: number], T, S>;
      readonly setText: ActionCall<[text: string], T, S>; readonly appendText: ActionCall<[text: string], T, S>;
      readonly clear: ActionCall<[], T, S>; readonly paste: ActionCall<[], T, S>; readonly copy: ActionCall<[], T, S>; readonly cut: ActionCall<[], T, S>;
      readonly select: ActionCall<[], T, S>; readonly focus: ActionCall<[], T, S>; readonly clearFocus: ActionCall<[], T, S>;
      readonly scrollForward: ActionCall<[], T, S>; readonly scrollBackward: ActionCall<[], T, S>; readonly scrollUp: ActionCall<[], T, S>; readonly scrollDown: ActionCall<[], T, S>; readonly scrollLeft: ActionCall<[], T, S>; readonly scrollRight: ActionCall<[], T, S>;
      readonly expand: ActionCall<[], T, S>; readonly collapse: ActionCall<[], T, S>; readonly dismiss: ActionCall<[], T, S>; readonly show: ActionCall<[], T, S>; readonly contextClick: ActionCall<[], T, S>; readonly imeEnter: ActionCall<[], T, S>;
      readonly performAction: ActionCall<[action: number, arguments?: Record<string, string | number | boolean>], T, S>;
      clickAfter(min: number, max?: number): Flow<T | false, S>; clickBoundsAfter(min: number, max?: number): Flow<T | false, S>; longClickAfter(min: number, max?: number): Flow<T | false, S>;
    }
    interface Flow<T, S = NodeSnapshot> extends PromiseLike<T>, Waits<S>, SharedTools<S>, ClickWaits<S>, EventWaits<T, S>, NodeActions<T, S> {
      /** Set the root for following waits/tools. A non-node result rejects INVALID_TARGET. */
      within(condition: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, options?: WaitOptions<NodeSnapshot>): Flow<NodeSnapshot, S>;
      within(condition: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, timeout?: number, interval?: number): Flow<NodeSnapshot, S>;
      within<U = NodeSnapshot>(condition: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, options: WaitOptions<NodeSnapshot>, onOk: Success<NodeSnapshot, U> | null, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      within<U = NodeSnapshot>(condition: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, onOk: Success<NodeSnapshot, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      within<U = NodeSnapshot>(condition: Selector | string | RegExp | NodeSnapshot | Condition<NodeSnapshot>, timeout: number | undefined, interval: number | undefined, onOk: Success<NodeSnapshot, U> | null, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      scope<R extends ResultType>(options: ScopeOptions & {resultType: R}): Flow<T, ResultOf<R>>;
      scope(options: Omit<ScopeOptions, "resultType"> & {resultType?: null}): Flow<T, S>;
      scope(options: ScopeOptions): Flow<T, unknown>;
      /** Global gestures preserve T. Coordinates are pixels; omitted press duration uses Android's tap timeout. */
      press(point: Point, duration?: number): Flow<T, S>;
      press(x: number, y: number, duration?: number): Flow<T, S>;
      press(duration: number, point: Point): Flow<T, S>;
      press<U = T>(point: Point, onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      press<U = T>(point: Point, duration: number, onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      press<U = T>(x: number, y: number, onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      press<U = T>(x: number, y: number, duration: number, onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      press<U = T>(duration: number, point: Point, onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      swipe(x1: number, y1: number, x2: number, y2: number, duration: number): Flow<T, S>;
      swipe(pointA: Point, pointB: Point, duration: number): Flow<T, S>;
      swipe(points: readonly [Point, Point] | readonly [number, number, number, number], duration: number): Flow<T, S>;
      swipe(duration: number, pointA: Point, pointB: Point): Flow<T, S>;
      swipe(duration: number, points: readonly [Point, Point] | readonly [number, number, number, number]): Flow<T, S>;
      swipe<U = T>(x1: number, y1: number, x2: number, y2: number, duration: number, onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      swipe<U = T>(pointA: Point, pointB: Point, duration: number, onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      swipe<U = T>(points: readonly [Point, Point] | readonly [number, number, number, number], duration: number, onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      swipe<U = T>(duration: number, pointA: Point, pointB: Point, onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      swipe<U = T>(duration: number, points: readonly [Point, Point] | readonly [number, number, number, number], onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      gesture(duration: number, first: Point, ...points: Point[]): Flow<T, S>;
      gesture(duration: number, points: readonly Point[] | readonly number[]): Flow<T, S>;
      gesture<U = T>(duration: number, first: Point, ...rest: [...points: Point[], onOk: Success<T, U>]): Flow<U, S>;
      gesture<U = T>(duration: number, first: Point, ...rest: [...points: Point[], onOk: Success<T, U>, onError: (error: unknown) => U | PromiseLike<U>]): Flow<U, S>;
      gesture<U = T>(duration: number, points: readonly Point[] | readonly number[], onOk: Success<T, U>, onError?: (error: unknown) => U | PromiseLike<U>): Flow<U, S>;
      gestures(first: Stroke, ...strokes: Stroke[]): Flow<T, S>;
      gestures<U = T>(first: Stroke, ...rest: [...strokes: Stroke[], onOk: Success<T, U>]): Flow<U, S>;
      gestures<U = T>(first: Stroke, ...rest: [...strokes: Stroke[], onOk: Success<T, U>, onError: (error: unknown) => U | PromiseLike<U>]): Flow<U, S>;
      readonly smartClick: ToolCall<[], SmartClickOptions, ClickResult, S>;
      readonly smartClickBounds: ToolCall<[], BoundsClickOptions, ClickResult, S>;
      readonly typeInto: ToolCall<[text: string], TypeIntoOptions, NodeSnapshot, S>;
      readonly collectList: CollectChain<S>;
      readonly dismissPopups: ToolCall<[targets: readonly Target[]], PopupOptions | number, T, S>;
      readonly toggle: ToolCall<[checked: boolean], ToggleOptions, ToggleResult, S>;
      back(): Flow<T, S>; home(): Flow<T, S>; recents(): Flow<T, S>; notifications(): Flow<T, S>; quickSettings(): Flow<T, S>;
      powerDialog(): Flow<T, S>; splitScreen(): Flow<T, S>; lockScreen(): Flow<T, S>; takeScreenshot(): Flow<T, S>; dismissNotificationShade(): Flow<T, S>;
      readonly state: "pending" | "fulfilled" | "rejected" | "cancelled";
      readonly step: string; readonly value: T | undefined; readonly error: unknown;
      then<U = T, V = never>(onOk?: ((value: T) => U | PromiseLike<U>) | null, onError?: ((error: any) => V | PromiseLike<V>) | null): Flow<U | V, S>;
      catch<U = never>(onError: (error: any) => U | PromiseLike<U>): Flow<T | U, S>;
      else<U = never>(onError: (error: any) => U | PromiseLike<U>): Flow<T | U, S>;
      finally(callback: () => unknown): Flow<T, S>;
      map<U>(callback: (value: T) => U | PromiseLike<U>): Flow<U, S>;
      run<U>(callback: (value: T) => U | PromiseLike<U>): Flow<U, S>;
      peek(callback: (value: T) => unknown): Flow<T, S>;
      filter(callback: (value: T) => unknown): Flow<T, S>;
      sleep(min: number, max?: number): Flow<T, S>;
      delay(min: number, max?: number): Flow<T, S>;
      /** Sets a deadline for steps appended after this one, starting when this step runs. */
      timeout(milliseconds: number): Flow<T, S>;
      /** Reruns only the preceding failed step; never reruns a cancelled step or adopted Promise. */
      retry(times?: number, delay?: number): Flow<T, S>;
      whenPresent<U>(condition: Condition<U>, handler: (value: U) => unknown, options?: OptionalOptions): Flow<T, S>;
      whenPresent(node: NodeSnapshot, handler: (value: NodeSnapshot) => unknown, options?: OptionalOptions): Flow<T, S>;
      whenPresent<R extends ResultType>(selector: Selector | string | RegExp, handler: (value: ResultOf<R>) => unknown, options: OptionalOptions & {resultType: R}): Flow<T, S>;
      whenPresent(selector: Selector | string | RegExp, handler: (value: S) => unknown, options?: OptionalOptions): Flow<T, S>;
      repeatUntil<U>(action: (attempt: number) => unknown, condition: Condition<U>, options?: RepeatOptions): Flow<U, S>;
      repeatUntil(action: (attempt: number) => unknown, node: NodeSnapshot, options?: RepeatOptions): Flow<NodeSnapshot, S>;
      repeatUntil<R extends ResultType>(action: (attempt: number) => unknown, selector: Selector | string | RegExp, options: RepeatOptions & {resultType: R}): Flow<ResultOf<R>, S>;
      repeatUntil(action: (attempt: number) => unknown, selector: Selector | string | RegExp, options?: RepeatOptions): Flow<S, S>;
      cancel(): boolean;
      toPromise(): Promise<T>;
      /** The Promise of the settlement. Rhino waits in a continuation; here the script thread goes on, so use `await flow.await()`. */
      await(): Promise<T>;
      /** The Promise of the settlement. Rhino blocks the thread; here it never does, so use `await flow.sync()`. Past `timeout` (milliseconds, unbounded by default) it rejects with a TIMEOUT FlowError whose step and reason are "sync", and the chain keeps running. */
      sync(timeout?: number): Promise<T>;
      toString(): string;
    }
    interface FlowConstructor {
      <T>(value: T | PromiseLike<T>): Flow<T>;
      new<T>(value: T | PromiseLike<T>): Flow<T>;
      (): Flow<undefined>; new(): Flow<undefined>;
    }
    type Source<T> = Condition<T> | NodeSnapshot | Selector | string | RegExp;
    interface API extends Waits, Wait, SharedTools, ClickWaits, EventWaits<IdleResult> {
      readonly smartClick: ToolCall<[target: Target], SmartClickOptions, ClickResult>;
      readonly smartClickBounds: ToolCall<[target: Target], BoundsClickOptions, ClickResult>;
      readonly typeInto: ToolCall<[target: Target | number | null, text: string], TypeIntoOptions, NodeSnapshot>;
      readonly collectList: CollectRoot;
      readonly dismissPopups: ToolCall<[targets: readonly Target[]], PopupOptions | number, Dismissed | Dismissed[] | null>;
      readonly toggle: ToolCall<[target: Target, checked: boolean], ToggleOptions, ToggleResult>;
      /** Cancel pending work, close this facade's native client and reject subsequent native tool calls. */
      dispose(): Promise<void>;
      readonly Flow: FlowConstructor; readonly FlowError: FlowErrorConstructor;
      readonly waitAsync: Wait;
      readonly pending: number;
      /** Number of this facade's pending native tool/event operations; local chains do not add workers. */
      readonly workers: number;
      of<T>(value: T | PromiseLike<T>): Flow<T>; of(): Flow<undefined>;
      run<T>(callback: () => T | PromiseLike<T>): Flow<T>;
      sleep(min: number, max?: number): Flow<undefined>; delay(min: number, max?: number): Flow<undefined>;
      all<T>(sources: readonly Source<T>[]): Flow<Array<T | NodeSnapshot>>;
      all<T>(...sources: Source<T>[]): Flow<Array<T | NodeSnapshot>>;
      race<T>(sources: readonly Source<T>[]): Flow<T | NodeSnapshot>; race<T>(...sources: Source<T>[]): Flow<T | NodeSnapshot>;
      any<T>(sources: readonly Source<T>[]): Flow<T | NodeSnapshot>; any<T>(...sources: Source<T>[]): Flow<T | NodeSnapshot>;
      whenPresent<T>(condition: Condition<T>, handler: (value: T) => unknown, options?: OptionalOptions): Flow<undefined>;
      whenPresent(node: NodeSnapshot, handler: (value: NodeSnapshot) => unknown, options?: OptionalOptions): Flow<undefined>;
      whenPresent<R extends ResultType>(selector: Selector | string | RegExp, handler: (value: ResultOf<R>) => unknown, options: OptionalOptions & {resultType: R}): Flow<undefined>;
      whenPresent(selector: Selector | string | RegExp, handler: (value: NodeSnapshot) => unknown, options?: OptionalOptions): Flow<undefined>;
      repeatUntil<T>(action: (attempt: number) => unknown, condition: Condition<T>, options?: RepeatOptions): Flow<T>;
      repeatUntil(action: (attempt: number) => unknown, node: NodeSnapshot, options?: RepeatOptions): Flow<NodeSnapshot>;
      repeatUntil<R extends ResultType>(action: (attempt: number) => unknown, selector: Selector | string | RegExp, options: RepeatOptions & {resultType: R}): Flow<ResultOf<R>>;
      repeatUntil(action: (attempt: number) => unknown, selector: Selector | string | RegExp, options?: RepeatOptions): Flow<NodeSnapshot>;
      cancelAll(): number; defaults(options?: Partial<Defaults>): Defaults; trace(enabled?: boolean): boolean;
    }
  }
// END GENERATED FLOW TYPES

// BEGIN GENERATED AI TYPES
export namespace RuntimeAi {
    type JsonPrimitive = string | number | boolean | null;
    type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
    type JsonObject = { [key: string]: JsonValue };
    type CallOptions = Pick<AutomationCallOptions, "signal" | "timeoutMs">;
    interface AiError extends Error { readonly route: "plugin"; code: ErrorCode | (string & {}); }
    /** Task execution stays in 3-Stove Agent with the installed AutoJs6 host's model/device brokers. */
    interface AgentAPI {
      readonly AgentError: { new(message: string, code?: string, hint?: string): AgentError };
      run(goal: string, options?: AgentRunOptions, callOptions?: CallOptions): Promise<AgentRun>;
      /** Creates a reusable JSON snapshot. Effective overrides cannot widen its tools, roots or budgets. */
      create(options: AgentRunOptions): AgentAssistant;
      get(id: string, callOptions?: CallOptions): Promise<AgentRun | null>;
      list(filter?: AgentListFilter, callOptions?: CallOptions): Promise<AgentRunSummary[]>;
      catalog(query?: string, callOptions?: CallOptions): Promise<AgentScriptEntry[]>;
      presets(callOptions?: CallOptions): Promise<string[]>;
      /** Does not connect. A delegated application sees only its own active task IDs and queue count. */
      status(callOptions?: CallOptions): Promise<AgentLinkStatus>;
      /** Returns null outside registered execution; Workers share their execution's context. */
      context(): Promise<AgentExecutionContext | null>;
      /** Last JSON report wins until registered execution ends; returns false outside it. */
      result(value: JsonValue): Promise<boolean>;
      hasAccess(): Promise<boolean>;
      /** Generated applications require explicit consent in the installed AutoJs6 host. */
      requestAccess(): Promise<boolean>;
      /** Releases this facade's observers and cancels its owned non-detached tasks. */
      close(): Promise<boolean>;
    }
        interface AgentAssistant {
            /** Each access returns an independent JSON snapshot. */
            readonly options: AgentRunOptions;
            run(goal: string, overrides?: AgentRunOptions, callOptions?: CallOptions): Promise<AgentRun>;
        }

        /** script_dynamic requires AI Agent 1.1.0 and a compatible host. It starts disabled and confirms each source separately. */
        type AgentToolGroup = 'observe' | 'act' | 'ocr' | 'gesture' | 'script' | 'script_dynamic' | 'files' | 'shell' | 'memory' | 'user' | 'mcp';
        type AgentTerminalState = 'completed' | 'partial' | 'failed' | 'blocked' | 'cancelled';
        type AgentState = 'queued' | 'running' | 'waiting_input' | 'waiting_confirmation' | 'cancelling' | AgentTerminalState;

        interface AgentBudget {
            /** Initial default 40; positive integer, protocol maximum 200. */
            maxSteps?: number;
            /** Initial default 60; positive integer, protocol maximum 300. */
            maxModelCalls?: number;
            /** Initial default 600000 (detached: 1800000); maximum 1800000 (detached: 3600000). */
            maxDurationMs?: number;
            /** Initial default 300000; positive integer, protocol maximum 1000000. */
            maxTotalTokens?: number;
        }

        interface AgentRunOptions {
            /** Omission uses the plugin's selected default preset. Settings are snapshotted on enqueue. */
            preset?: string;
            /** Exact model target. Omission uses the preset, then an available local or first available target. */
            target?: TargetId;
            /** Narrows global permissions and the preset; cannot enable a globally disabled tool group.
             * gesture, script_dynamic, files, shell and mcp start disabled. Generated scripts always require individual confirmation.
             * mcp requires AI Agent 1.2.0 and a compatible host. Configure servers, allowed tools and per-server risk in the plugin. */
            tools?: AgentToolGroup[] | { enable?: AgentToolGroup[]; disable?: AgentToolGroup[] };
            /** Positive integers within both host hard ceilings and the plugin's configured budget. */
            budget?: AgentBudget;
            /** Cannot relax cautious mode set globally or by the preset. */
            confirm?: 'default' | 'cautious';
            interaction?: 'plugin' | 'script';
            detached?: boolean;
            context?: string;
            parameters?: JsonObject;
            /** False disables automatic injection only. Disable the memory tool group to forbid queries/proposals.
             * True cannot widen the preset's memory scope or re-enable disabled injection. */
            memory?: boolean;
            scriptRoots?: string[];
            locale?: string;
            /** Plan mode: the model first proposes 1 to 8 steps, reviewed through an input event of kind plan before the first tool runs.
             * Omission follows the preset's plan mode switch. */
            plan?: boolean;
        }

        interface AgentRun {
            readonly id: string;
            readonly state: AgentState;
            readonly goal: string;
            readonly startedAt: number;
            readonly detached: boolean;
            /** Control/link failure only; task failures appear in AgentResult.error. */
            readonly error: AgentError | null;
            /** Resolves every task terminal status. Rejects on control/link failures. */
            readonly result: Promise<AgentResult>;
            on<K extends keyof AgentEventMap>(event: K, listener: (event: AgentEventMap[K]) => void): this;
            off<K extends keyof AgentEventMap>(event: K, listener: (event: AgentEventMap[K]) => void): this;
            once<K extends keyof AgentEventMap>(event: K, listener: (event: AgentEventMap[K]) => void): this;
            /** text/choice take a string, confirm a boolean, plan an array of 1 to 8 non-blank steps (at most 200 characters each). */
            respond(requestId: string, value: string | boolean | string[], callOptions?: CallOptions): Promise<boolean>;
            confirm(requestId: string, allowed: boolean, scope?: 'once' | 'run', callOptions?: CallOptions): Promise<boolean>;
            /** Requests cancellation; already completed external actions are not undone. */
            cancel(reason?: string, callOptions?: CallOptions): Promise<this>;
            /** Asynchronous wait. JOIN_TIMEOUT leaves the task running. */
            join(timeoutMs?: number): Promise<AgentResult>;
        }

        interface AgentError extends Error {
            code: string;
            message: string;
            hint?: string;
        }

        interface AgentUsage {
            modelCalls: number;
            inputTokens?: number;
            outputTokens?: number;
            totalTokens?: number;
            estimated: boolean;
        }

        interface AgentResult {
            id: string;
            status: AgentTerminalState;
            /** Legacy interrupted history can contain only id/status/error. */
            summary?: string;
            evidence?: string[];
            unfinished?: string[];
            steps?: number;
            toolCalls?: number;
            usage?: AgentUsage;
            durationMs?: number;
            script?: { id: string; path: string; executionId: number; result?: JsonValue; resultTruncated?: boolean };
            orderStatus?: 'none' | 'cart' | 'pending_payment' | 'submitted' | 'paid';
            error?: AgentError;
            truncated?: boolean;
        }

        interface AgentRunSummary {
            id: string;
            goal: string;
            state: AgentState;
            startedAt: number;
            detached: boolean;
            preset: string;
        }

        interface AgentListFilter {
            state?: AgentState | AgentState[];
            preset?: string;
            since?: number;
            until?: number;
            /** Inclusive range 1..50, default 50. */
            limit?: number;
        }

        interface AgentLinkStatus {
            state: string;
            queuedCount: number;
            runningRunId?: string;
            errorCode?: string;
        }

        interface AgentScriptEntry {
            id: string;
            path: string;
            kind: 'project' | 'file';
            description: string;
            parameters: JsonObject;
            result?: JsonObject;
            risk: 'readonly' | 'normal' | 'sensitive';
            confirm: 'never' | 'before-run';
            timeoutMs: number;
            examples: string[];
            tags: string[];
            updatedAt: number;
        }

        interface AgentInputEvent {
            requestId: string;
            kind: 'text' | 'choice' | 'confirm' | 'plan';
            question: string;
            choices: string[];
            /** Present for kind plan: the proposed steps, which may be edited before they are sent back with respond. */
            steps?: string[];
            memoryKey?: string;
            timeoutMs: number;
            readOnly: boolean;
        }

        interface AgentConfirmationEvent {
            requestId: string;
            tool: string;
            description: string;
            risk: 'normal' | 'sensitive';
            arguments: JsonObject;
            allowRunScope: boolean;
            timeoutMs: number;
            readOnly: boolean;
        }

        interface AgentProgressEvent {
            step: number;
            message: string;
            budget: { steps: number; modelCalls: number; durationMs: number; tokens: number };
        }

        interface AgentStepEvent {
            index: number;
            kind: string;
            decision: JsonObject;
            tool?: string;
            arguments?: JsonObject;
            confirmation?: 'allowed' | 'denied' | 'auto';
            observation?: string;
            elapsedMs: number;
            usage?: AgentUsage;
            error?: string;
            truncated?: boolean;
        }

        interface AgentEventMap {
            state: { from: AgentState; to: AgentState };
            progress: AgentProgressEvent;
            step: AgentStepEvent;
            input: AgentInputEvent;
            confirmation: AgentConfirmationEvent;
            done: AgentResult;
            error: AgentError;
        }

        type AgentEvent = AgentEventMap[keyof AgentEventMap];

        interface AgentExecutionContext {
            runId: string;
            parameters: { [key: string]: JsonPrimitive };
            presetName: string | null;
        }

    interface API {
      (input: Input, options?: Options | null, callOptions?: CallOptions): Promise<string>;
      readonly agent: AgentAPI;
      readonly AiError: { new(message?: string, code?: string): AiError };
      ask(input: Input, options?: Options | null, callOptions?: CallOptions): Promise<string>;
      chat(input: Input, options?: Options | null, callOptions?: CallOptions): Promise<Response>;
      stream(input: Input, options?: Options | null, callOptions?: CallOptions): Stream;
      session(options?: SessionOptions | null, callOptions?: CallOptions): Promise<Session>;
      catalog(options?: CatalogOptions | null, callOptions?: CallOptions): Promise<TargetCatalog>;
      /** The host uses its signature entry. Packaged apps need explicit consent in 3-Stone AI. */
      hasAccess(callOptions?: CallOptions): Promise<boolean>;
      /** Opens 3-Stone AI confirmation for local models and configured online accounts. */
      requestAccess(callOptions?: CallOptions): Promise<boolean>;
      /** Cancels this facade's AI work, sessions and owned non-detached Agent tasks. Subsequent calls create a fresh client. */
      close(): Promise<boolean>;
    }
        interface Message {
            role: 'system' | 'user' | 'assistant';
            content: string;
        }

        interface UserMessage extends Message {
            role: 'user';
        }

        type MessageList = [...Message[], UserMessage];

        interface Request extends Options {
            messages: MessageList;
        }

        type Input = string | UserMessage | MessageList | Request;

        interface PluginComponent {
            packageName: string;
            className: string;
        }

        /** Selects an exact third-party plugin component and provider. */
        interface PluginSelection {
            component: PluginComponent;
            providerId: string;
        }

        /** Selects the official 3-Stone AI plugin when component is omitted. */
        interface OfficialPluginSelection {
            component?: never;
            providerId?: string | null;
        }

        type PluginSelector = true | OfficialPluginSelection | PluginSelection;

        /** Stable catalog target ID, for example `local:model-id` or `profile:profile-id`. */
        type TargetId = string;

        /** Explicit inference backend profile when the selected target exposes one. */
        type Backend = 'cpu' | 'gpu' | 'npu';

        interface GenerationOptions {
            /** Finite, non-negative sampling temperature. */
            temperature?: number | null;
            /** Positive-integer top-K sampling limit. */
            topK?: number | null;
            /** Finite top-P sampling threshold in the inclusive range 0 through 1. */
            topP?: number | null;
            /** Provider-enforced output-token ceiling from 1 through 2,147,483,647. */
            maxTokens?: number | null;
            /** Unavailable profiles are rejected without fallback. */
            backend?: Backend | null;
            /** Requests reasoning output and requires the target's `reasoning` capability. */
            reasoning?: boolean | null;
            /** Enables native JSON Schema constrained decoding; defaults to false. */
            structuredJson?: boolean | null;
            /** JSON Schema object; providing it also enables structured JSON output. */
            responseSchema?: JsonObject | null;
            /** Absolute request timeout in milliseconds. */
            timeout?: number | null;
        }

        /**
         * Selects one plugin target. Omitting both selectors uses the official
         * 3-Stone AI plugin and its declared default target.
         */
        interface Options extends GenerationOptions {
            plugin?: PluginSelector;
            target?: TargetId | null;
        }

        /** Fixed configuration for one persistent plugin-target Conversation. */
        interface SessionOptions extends Options {
            /** Optional system preface sent only when the Conversation is created. */
            system?: string;
        }

        /** Options for {@link API.catalog}; the official plugin is the default. */
        interface CatalogOptions {
            plugin?: PluginSelector;
            timeout?: number | null;
        }

        interface Usage {
            inputTokens: number | null;
            outputTokens: number | null;
            totalTokens: number | null;
            reasoningTokens: number | null;
            cachedInputTokens: number | null;
            durationMillis: number | null;
            raw: null;
        }

        type FinishReason =
            | 'stop'
            | 'length'
            | 'tool_calls'
            | 'content_filter'
            | 'error'
            | 'other';

        interface PluginIdentity {
            provider: string;
            component: PluginComponent;
        }

        interface TargetProfileMetadata {
            id: string;
            provider: string;
            model: string;
            target: TargetId;
        }

        interface Response {
            text: string;
            reasoning: string;
            toolCalls: [];
            usage: Usage;
            finishReason: FinishReason;
            message: null;
            error: null;
            raw: null;
            profile: TargetProfileMetadata | null;
            target: Target;
            plugin: PluginIdentity;
            route: 'plugin';
            provider: string;
            model: string;
        }

        interface StreamMetadata {
            route: 'plugin';
            provider: string;
            model: string;
            target: Target;
            profile: TargetProfileMetadata | null;
            plugin: PluginIdentity;
        }

        interface StreamChunk {
            text: string;
            reasoning: string;
            toolCalls: [];
            usage: null;
            finishReason: null;
            done: false;
            raw: null;
        }

        type TargetCapability =
            | 'vision'
            | 'streaming'
            | 'reasoning'
            | 'tools'
            | 'structured-json'
            | 'usage'
            | 'persistent-session';

        type TargetControl =
            | 'maximum-output-tokens'
            | 'temperature'
            | 'top-k'
            | 'top-p'
            | 'response-json-schema'
            | 'backend-profile';

        interface TargetLimits {
            maximumContextBytes: number;
            maximumOutputBytes: number;
        }

        interface Target {
            id: TargetId;
            displayName: string;
            provider: string;
            profile: string | null;
            model: string;
            locality: 'local' | 'remote' | 'hybrid';
            credentialMode: 'none' | 'plugin-managed';
            configured: boolean;
            available: boolean;
            availability: 'available' | 'unavailable';
            isDefault: boolean;
            capabilities: TargetCapability[];
            supportedControls: TargetControl[];
            limits: TargetLimits;
            origins: string[];
            backendProfiles: BackendProfile[];
        }

        interface TargetCatalog {
            generation: string;
            plugin: PluginIdentity;
            defaultTarget: TargetId | null;
            targets: Target[];
        }

        interface AvailableBackendProfile {
            id: Backend;
            availability: 'available';
            unavailableReason?: never;
        }

        interface UnavailableBackendProfile {
            id: Backend;
            availability: 'unavailable';
            unavailableReason:
                | 'abi-unsupported'
                | 'opencl-library-unavailable'
                | 'npu-runtime-not-packaged';
        }

        type BackendProfile = AvailableBackendProfile | UnavailableBackendProfile;

        interface Session {
            readonly provider: string;
            readonly model: string;
            readonly target: TargetId;
            readonly profile: string | null;
            readonly backend: Backend | null;
            readonly state: 'ready' | 'closed';
            readonly isClosed: boolean;

            /** Sends only this new user prompt while retaining native Conversation context. */
            ask(prompt: string, callOptions?: CallOptions): Promise<string>;

            /** Sends only this new user prompt and returns the complete response. */
            chat(prompt: string, callOptions?: CallOptions): Promise<Response>;

            /** Streams one new user turn. Cancelling it also closes this session. */
            stream(prompt: string, callOptions?: CallOptions): Stream;

            /** Idempotently closes the persistent Conversation and any active turn. */
            close(): Promise<void>;
        }

        interface PublicError {
            name: string;
            message: string;
            route: 'plugin';
            code: ErrorCode;
        }

        type ErrorCode =
            | 'INVALID_REQUEST'
            | 'AI_PROVIDER_UNAVAILABLE'
            | 'AI_PROVIDER_DISABLED'
            | 'AI_PROVIDER_REJECTED'
            | 'BUSY'
            | 'FUSED'
            | 'CANCELLED'
            | 'TIMED_OUT'
            | 'BINDER_DIED'
            | 'TARGET_NOT_FOUND'
            | 'TARGET_NOT_CONFIGURED'
            | 'TARGET_UNAVAILABLE'
            | 'TARGET_CAPABILITY_MISMATCH'
            | 'BACKEND_UNAVAILABLE'
            | 'SESSION_CLOSED'
            | 'SESSION_REJECTED'
            | 'PROVIDER_FAILED'
            | 'INTERNAL_FAILURE' | 'PERMISSION_DENIED' | 'TIMEOUT' | 'BACKPRESSURE';

    interface EventArguments {
      open: [metadata: StreamMetadata]; delta: [text: string, chunk: StreamChunk]; chunk: [chunk: StreamChunk];
      usage: [usage: Usage]; done: [response: Response]; error: [error: AiError]; cancelled: [];
    }
    interface Stream {
      readonly state: 'created' | 'open' | 'done' | 'error' | 'cancelled'; readonly isDone: boolean;
      readonly ready: Promise<Stream>; readonly result: Promise<Response>;
      on<K extends keyof EventArguments>(name: K, listener: (...args: EventArguments[K]) => void): this;
      once<K extends keyof EventArguments>(name: K, listener: (...args: EventArguments[K]) => void): this;
      addListener<K extends keyof EventArguments>(name: K, listener: (...args: EventArguments[K]) => void): this;
      off<K extends keyof EventArguments>(name: K, listener: (...args: EventArguments[K]) => void): this;
      removeListener<K extends keyof EventArguments>(name: K, listener: (...args: EventArguments[K]) => void): this;
      removeAllListeners(name?: keyof EventArguments): this;
      listenerCount(name: keyof EventArguments): number;
      cancel(): this;
    }
  }
// END GENERATED AI TYPES

// BEGIN GENERATED JS TOOLS TYPES
export namespace RuntimeUtil {
    type JavaHandle = RuntimeJava.ObjectHandle;
    type JavaClass = string | RuntimeJava.ClassDescriptor | JavaHandle;

    export interface InspectOptions {
      readonly showHidden?: boolean;
      readonly depth?: number | null;
      readonly colors?: boolean;
      readonly customInspect?: boolean;
      readonly maxArrayItems?: number;
      readonly maxStringLength?: number;
      readonly maxObjectKeys?: number;
    }

    export interface Inspect {
      (object: unknown, options?: InspectOptions | boolean | null, depth?: number | null, colors?: boolean): string;
      readonly colors: { readonly [name: string]: readonly [number, number] };
      readonly styles: { readonly [style: string]: string };
    }

    export interface MorseCode {
      readonly code: string;
      readonly pattern: number[];
      getCode(): string;
      getPattern(): number[];
      vibrate(delay?: number): Promise<void>;
      toString(): string;
    }

    export interface MorseCodeModule {
      /** A dot is 1 unit, a dash 3, the gap within a character 1, between characters 3, between words 7 (unit timeSpan, 100 ms). */
      (source: unknown, timeSpan?: number): MorseCode;
      getCode(source: unknown, timeSpan?: number): string;
      getPattern(source: unknown, timeSpan?: number): number[];
      vibrate(source: unknown, delay?: number): Promise<void>;
    }

    export interface VersionCodeInfo {
      readonly versionCode: string;
      readonly apiLevel: number;
      readonly releaseName: string;
      readonly platformVersion: string;
      readonly internalCodename: string;
      readonly releaseDate: string;
      /** Local midnight of the release date (milliseconds). */
      readonly releaseTimestamp: number;
      valueOf(): number;
    }

    export interface VersionCodesModule {
      /** The version code constants (CUPCAKE ... CINNAMON_BUN) are on the prototype. */
      readonly [versionCode: string]: unknown;
      search(query: string | number | Date): VersionCodeInfo | null;
      searchAll(query: string | number | Date): VersionCodeInfo[];
      summary(isInDetail?: boolean): string;
      toString(isInDetail?: boolean): string;
    }

    export interface JavaModule {
      instanceof(obj: unknown, clazz: JavaClass | null | undefined): Promise<boolean>;
      instanceOf(obj: unknown, clazz: JavaClass | null | undefined): Promise<boolean>;
      /** A Java array of a class (name, descriptor or Class handle) or string / int / long / double / char / byte / float / short / boolean. */
      array(componentType: JavaClass, dimension: number, ...dimensions: number[]): Promise<JavaHandle>;
      toJsArray(list: JavaHandle | readonly unknown[] | null | undefined, nullListToEmptyArray?: boolean): Promise<unknown[] | null>;
      objectToMap(o: object | null | undefined): Promise<JavaHandle | null>;
      mapToObject(map: JavaHandle | object | null | undefined): Promise<{ [key: string]: unknown } | null>;
    }

    export interface UtilModule {
      isArray(o: unknown): o is unknown[];
      isBoolean(o: unknown): o is boolean;
      isNull(o: unknown): o is null;
      isNullOrUndefined(o: unknown): o is null | undefined;
      isNumber(o: unknown): o is number;
      isString(o: unknown): o is string;
      isSymbol(o: unknown): o is symbol;
      isUndefined(o: unknown): o is undefined;
      isRegExp(o: unknown): o is RegExp;
      isObject(o: unknown): o is object;
      isDate(o: unknown): o is Date;
      isError(o: unknown): o is Error;
      isFunction(o: unknown): o is (...args: unknown[]) => unknown;
      isBigInt(o: unknown): o is bigint;
      /** A Java object handle of the Java facade (not a java.type() descriptor). */
      isJavaObject(o: unknown): boolean;
      /** A Java array handle. */
      isJavaArray(o: unknown): boolean;
      isInteger(o: unknown): boolean;
      isPrimitive(o: unknown): boolean;
      isReference(o: unknown): boolean;
      isEmptyObject(o: unknown): boolean;
      extend(d: Function, b: Function | { readonly prototype: unknown } | null): void;
      format(...args: unknown[]): string;
      readonly inspect: Inspect;
      deprecate(...args: unknown[]): void;
      debuglog(...args: unknown[]): void;
      log(...args: unknown[]): void;
      checkStringParam(src: unknown, pattern: string | RegExp): boolean;
      checkStringArgument(src: unknown, pattern: string | RegExp): boolean;
      assureStringStartsWith(s: unknown, start: unknown): string;
      assureStringEndsWith(s: unknown, end: unknown): string;
      assureStringSurroundsWith(s: unknown, start: unknown, end?: unknown): string;
      ensureType(o: unknown, type: string): void;
      ensureStringType(...values: unknown[]): void;
      ensureNumberType(...values: unknown[]): void;
      ensureUndefinedType(...values: unknown[]): void;
      ensureBooleanType(...values: unknown[]): void;
      ensureSymbolType(...values: unknown[]): void;
      ensureBigIntType(...values: unknown[]): void;
      ensureBigintType(...values: unknown[]): void;
      ensureObjectType(...values: unknown[]): void;
      ensureFunctionType(...values: unknown[]): void;
      ensureNonNullObjectType(...values: unknown[]): void;
      ensureArrayType(...values: unknown[]): void;
      toRegular<T extends Function>(f: T): T;
      /** Obsolete in AutoJs6 (throws, as in Rhino). */
      toRegularAndCall(...args: unknown[]): never;
      /** Obsolete in AutoJs6 (throws, as in Rhino). */
      toRegularAndApply(...args: unknown[]): never;
      /** Pixels of a dp value, with the screen density of the device (float math as the host). */
      dpToPx(dp: number | string): number;
      /** Pixels of an sp value; linear with the scaled density (api-coverage Q60). */
      spToPx(sp: number | string): number;
      pxToDp(px: number | string): number;
      pxToSp(px: number | string): number;
      readonly java: JavaModule;
      readonly version: { readonly sdkInt: number };
      readonly versionCodes: VersionCodesModule;
      readonly morseCode: MorseCodeModule;
      __assignFunctions__(src: object, target: object, funcNames: readonly string[]): void;
    }
  }
export namespace RuntimeSpecies {
    /**
     * The species of a value as the AutoJs6 species module (Rhino) names it: "Null", "Undefined", "Boolean", "String",
     * "Number", "BigInt", "Symbol", or the class of an object ("Array", "Object", "Date", "JavaObject" for a Java handle,
     * "JavaClass" for a java.type() descriptor ...). Each function takes exactly one argument (TypeError otherwise).
     */
    export interface SpeciesModule {
      (o: unknown): string;
      isArray(o: unknown): boolean;
      isArrayBuffer(o: unknown): boolean;
      isBigInt(o: unknown): boolean;
      isBoolean(o: unknown): boolean;
      isContinuation(o: unknown): boolean;
      isDataView(o: unknown): boolean;
      isDate(o: unknown): boolean;
      isError(o: unknown): boolean;
      isFloat32Array(o: unknown): boolean;
      isFloat64Array(o: unknown): boolean;
      isFunction(o: unknown): boolean;
      isHTMLDocument(o: unknown): boolean;
      isInt16Array(o: unknown): boolean;
      isInt32Array(o: unknown): boolean;
      isInt8Array(o: unknown): boolean;
      isJavaClass(o: unknown): boolean;
      isJavaObject(o: unknown): boolean;
      isJavaPackage(o: unknown): boolean;
      isMap(o: unknown): boolean;
      isNamespace(o: unknown): boolean;
      isNull(o: unknown): boolean;
      isNumber(o: unknown): boolean;
      isObject(o: unknown): boolean;
      isQName(o: unknown): boolean;
      isRegExp(o: unknown): boolean;
      isSet(o: unknown): boolean;
      isString(o: unknown): boolean;
      isUint16Array(o: unknown): boolean;
      isUint32Array(o: unknown): boolean;
      isUint8Array(o: unknown): boolean;
      isUint8ClampedArray(o: unknown): boolean;
      isUndefined(o: unknown): boolean;
      isWeakMap(o: unknown): boolean;
      isWeakSet(o: unknown): boolean;
      isWindow(o: unknown): boolean;
      isXML(o: unknown): boolean;
      isXMLList(o: unknown): boolean;
    }
  }
export namespace RuntimeGlobal {
    /**
     * The global data functions of AutoJs6 Rhino scripts as a module (a Node script has no Rhino global object). Same
     * argument counts, conversions and errors as Rhino; randomInt / randomFloat are jsox.mathx's.
     */
    export interface GlobalModule {
      /** Always throws a NotImplementedError, as in Rhino. */
      TODO(reason?: unknown): void;
      /** A random number in [0, 1), or in [min, max] (NaN when only one bound is given). */
      random(min?: number | null, max?: number | null): number;
      randomInt(...values: readonly unknown[]): number;
      randomFloat(...values: readonly unknown[]): number;
      isInteger(o: unknown): boolean;
      isPrimitive(o: unknown): boolean;
      /** species.isObject: a plain script object (not an array, function or Java handle). */
      isObject(o: unknown): boolean;
      isReference(o: unknown): boolean;
      isBigInt(o: unknown): o is bigint;
      isEmptyObject(o: unknown): boolean;
      /** typeof o is "object" and o is not null. */
      isObjectSpecies(o: unknown): boolean;
      /** The axios 1.1.2 library of AutoJs6 Rhino scripts, embedded in the client and running on fetch. */
      readonly axios: RuntimeAxios.AxiosStatic;
      /** Rhino's bundled libraries (the host's builds, shipped with the runtime), compiled on first access in each thread. */
      readonly dayjs: Dayjs;
      readonly pangu: Pangu;
      readonly cheerio: Cheerio;
      /** Rhino's i18n: banana-i18n with the messages of ./i18n (or ./assets/i18n) of the working directory loaded. */
      readonly i18n: I18n;
      /** Rhino's global open: files.open. */
      open: RuntimeFiles.FilesModule["open"];
      /** Rhino's global Color (built with colors on first use). */
      readonly Color: RuntimeColors.ColorConstructor;
    }
    /** dayjs (MIT); see the dayjs documentation for the API. */
    export interface Dayjs {
      (date?: unknown, format?: string | readonly string[], locale?: string | boolean, strict?: boolean): any;
      readonly [member: string]: any;
    }
    /** pangu.js 10 (MIT): spacing between CJK and half-width characters. */
    export interface Pangu {
      readonly version: string;
      spaceText(text: string): string;
      hasProperSpacing(text: string): boolean;
      readonly [member: string]: any;
    }
    /** cheerio (MIT); see the cheerio documentation for the API. */
    export interface Cheerio {
      load(content: string | Uint8Array, options?: object | null, isDocument?: boolean): any;
      readonly [member: string]: any;
    }
    export interface I18n {
      (key: string, ...parameters: unknown[]): string;
      readonly banana: any;
      setPath(relativePath: string): void;
      setLocale(locale: string): void;
      getFallbackLocales(): string[];
      getParser(): any;
      getPath(): string;
      getLocale(): string;
      getFinalFallback(): string;
      load(messageSource: string | object, locale?: string): any;
      loadAll(): void;
    }
  }
export namespace RuntimeS13n {
    type JavaHandle = RuntimeJava.ObjectHandle;
    export type TimeUnitName = string;

    /** AutoJs6 s13n (Rhino): the same argument counts, conversions and errors; point / throwable need java_interop. */
    export interface S13nModule {
      /** An integer byte count from a number or a string with a unit (the loose mode of cvt.bytes). */
      bytes(source: number | string, fromUnit?: string): number;
      /** A signed 32-bit color int from #RGB / #ARGB / #RRGGBB / #AARRGGBB, a color name or a number. */
      color(o: string | number): number;
      /** An android.graphics.Point handle from [x, y], { x, y }, a number (y defaults to it), an OpenCV Point or a Point handle. */
      point(source: readonly [number, number] | { readonly x: number; readonly y: number } | number | JavaHandle, y?: number | null): Promise<JavaHandle>;
      /** A java.lang.Throwable handle from a Throwable handle, a message or an Error. */
      throwable(o: string | Error | JavaHandle): Promise<JavaHandle>;
      /** A time converted from fromUnit to toUnit (milliseconds by default); a text with six numbers is a local date-time. */
      time(source: number | string | Date, fromUnit?: TimeUnitName | { readonly fromUnit?: TimeUnitName; readonly toUnit?: TimeUnitName } | null, toUnit?: TimeUnitName | null): number;
    }
  }
export namespace RuntimeConverter {
    export interface BytesOptions {
      readonly fromUnit?: string;
      readonly toUnit?: string;
      readonly fractionDigits?: number;
      readonly autoCarryThreshold?: number;
      readonly strict?: boolean;
    }

    export interface BytesConverter {
      (source: number | string, toUnit?: string | number | BytesOptions | null, options?: string | number | BytesOptions | null): number;
      readonly UNITS: string;
      readonly AUTO: "AUTO";
      readonly IEC_DIV: 1024;
      readonly SI_DIV: 1000;
      strict(source: number | string, toUnit?: string | number | BytesOptions | null, options?: string | number | BytesOptions | null): number;
      loose(source: number | string, toUnit?: string | number | BytesOptions | null, options?: string | number | BytesOptions | null): number;
    }

    export interface ConverterModule {
      readonly bytes: BytesConverter;
    }
  }
export namespace RuntimeFormatter {
    export interface BytesOptions {
      readonly fromUnit?: string;
      readonly toUnit?: string;
      readonly useIecIdentifier?: boolean;
      readonly useSpace?: boolean;
      readonly fractionDigits?: number;
      readonly trimTrailingZero?: boolean;
      readonly autoCarryThreshold?: number;
      readonly strict?: boolean;
    }

    export interface BytesFormatter {
      (source: number | string, toUnit?: string | number | boolean | BytesOptions | null, options?: string | number | boolean | BytesOptions | null): string;
      readonly UNITS: string;
      readonly AUTO: "AUTO";
      readonly IEC_DIV: 1024;
      readonly SI_DIV: 1000;
      strict(source: number | string, toUnit?: string | number | BytesOptions | null, options?: string | number | BytesOptions | null): string;
      loose(source: number | string, toUnit?: string | number | boolean | BytesOptions | null, options?: string | number | boolean | BytesOptions | null): string;
    }

    export interface FormatterModule {
      readonly bytes: BytesFormatter;
    }
  }
export namespace RuntimeJsox {
    export type ModuleName =
      | "Mathx"
      | "mathx"
      | "Math"
      | "Arrayx"
      | "arrayx"
      | "Array"
      | "Numberx"
      | "numberx"
      | "Number";
    export type ModuleNameInput = ModuleName | readonly ModuleNameInput[];

    export interface PointLike {
      readonly x: number;
      readonly y: number;
    }

    export type PointInput = readonly [number, number] | PointLike;

    export interface MathxModule {
      randInt(...values: readonly unknown[]): number;
      randomInt(...values: readonly unknown[]): number;
      randFloat(...values: readonly unknown[]): number;
      randomFloat(...values: readonly unknown[]): number;
      random(...values: readonly unknown[]): number;
      sum(...values: readonly unknown[]): number;
      mean(...values: readonly unknown[]): number;
      avg(...values: readonly unknown[]): number;
      median(...values: readonly unknown[]): number;
      "var"(...values: readonly unknown[]): number;
      std(...values: readonly unknown[]): number;
      cv(...values: readonly unknown[]): number;
      mode(...values: readonly unknown[]): number;
      dist(a: PointInput, b: PointInput, fraction?: number): number;
      logMn(base: number, antilogarithm: number, fraction?: number): number;
      floorLog(base: number, antilogarithm: number): number;
      ceilLog(base: number, antilogarithm: number): number;
      roundLog(base: number, antilogarithm: number): number;
      floorPow(base: number, antilogarithm: number): number;
      ceilPow(base: number, antilogarithm: number): number;
      roundPow(base: number, antilogarithm: number): number;
      max(...values: readonly unknown[]): number;
      min(...values: readonly unknown[]): number;
    }

    export interface ArrayxModule {
      ensureArray(...values: readonly unknown[]): void;
      distinct<T>(arr: readonly T[]): T[];
      distinctBy<T>(arr: readonly T[], selector: (value: T) => unknown): T[];
      union<T>(...arrays: readonly (readonly T[])[]): T[];
      intersect<T>(...arrays: readonly (readonly T[])[]): T[];
      subtract<T>(left: readonly T[], right: readonly T[]): T[];
      differ<T>(left: readonly T[], right: readonly T[]): T[];
      sortBy<T>(arr: T[], selector: (value: T) => unknown): T[];
      sortByDescending<T>(arr: T[], selector: (value: T) => unknown): T[];
      sortDescending<T>(arr: T[]): T[];
      sorted<T>(arr: readonly T[]): T[];
      sortedBy<T>(arr: readonly T[], selector: (value: T) => unknown): T[];
      sortedByDescending<T>(arr: readonly T[], selector: (value: T) => unknown): T[];
      sortedDescending<T>(arr: readonly T[]): T[];
      shuffle<T>(arr: T[]): T[];
    }

    export interface NumberxModule {
      readonly ICU: 996;
      ensureNumber(...values: readonly unknown[]): void;
      ensureNumberLike(value: unknown, allowNaN?: boolean): number;
      ensureNumbersLike(values: readonly unknown[], allowNaN?: boolean, containsNaN?: boolean): number[];
      check(...values: readonly unknown[]): boolean;
      clamp(num: unknown, ...clamps: readonly unknown[]): number;
      clampTo(num: unknown, range: readonly unknown[], cycle?: unknown): number;
      toFixedNum(num: unknown, fraction?: unknown): number;
      padStart(num: unknown, targetLength: unknown, pad?: unknown): string;
      padEnd(num: unknown, targetLength: unknown, pad?: unknown): string;
      parseFloat(value: unknown, radix?: unknown): number;
      parsePercent(value: unknown): number;
      parseRatio(value: unknown): number;
      parseAny(value: unknown): number;
    }

    export interface JsoxModule {
      /** Same as extend. */
      (...modules: readonly ModuleNameInput[]): void;
      readonly mathx: MathxModule;
      readonly Mathx: MathxModule;
      readonly arrayx: ArrayxModule;
      readonly Arrayx: ArrayxModule;
      readonly numberx: NumberxModule;
      readonly Numberx: NumberxModule;
      /**
       * Installs the members of the named modules (Mathx when none is given) on this thread's Math, Array.prototype,
       * Number.prototype and Number, as in Rhino (api-coverage Q59); an unknown name is a RangeError.
       */
      extend(...modules: readonly ModuleNameInput[]): void;
      /** extend("Mathx", "Numberx", "Arrayx"). */
      extendAll(): void;
    }
  }
export namespace RuntimeMime {
    export interface JsMime {
      readonly raw: string;
      readonly type: string;
      readonly subtype: string;
      readonly mimeType: string;
      readonly mimeTypeRefined: string;
      readonly parameters: Record<string, string>;
      toString(): string;
      toStringReadable(): string;
    }

    /** okhttp3.MediaType as a script object (charset() gives the charset name). */
    export interface MediaType {
      type(): string;
      subtype(): string;
      charset(defaultValue?: unknown): string | null | unknown;
      parameter(name: string): string | null;
      equals(other: unknown): boolean;
      hashCode(): number;
      toString(): string;
    }

    /**
     * Rhino's mime(mimeString) and the members of its Mime prototype: same argument counts, conversions and errors
     * (a Java exception is an Error named after its class). fromFile maps the extension with Android's MimeTypeMap
     * table of this API level and does not read the file. The MIME type constants (TEXT_PLAIN, IMAGE_PNG, ...) are
     * not enumerable, as in Rhino.
     */
    export interface MimeModule {
      (mimeString: string): JsMime;
      getMediaType(mediaType: string): MediaType;
      parseMediaType(mediaType: string): MediaType | null;
      fromFile(path: string): string | null;
      fromFileOr(path: string, defaultType: string | null): string;
      fromFileOrWildcard(path: string): string;
      getType(mimeType: string): string;
      getSubtype(mimeType: string): string;
      readonly WILDCARD: "*/*";
      readonly TEXT_PLAIN: "text/plain";
      readonly APPLICATION_JSON: "application/json";
      readonly APPLICATION_OCTET_STREAM: "application/octet-stream";
      readonly IMAGE_PNG: "image/png";
      readonly [constant: string]: unknown;
      /** The earlier Node name of mime(...) (not enumerable). */
      parse(mimeString: string): JsMime;
    }
  }
export namespace RuntimeRecorder {
    export interface RecorderStatus {
      readonly schema: "autojs6-node-recorder-status-v1";
      readonly recording: boolean;
      readonly starting: boolean;
      readonly providerAvailable: boolean;
      readonly microphonePermissionRequired: boolean;
      readonly microphonePermissionGranted: boolean;
      readonly foregroundDisclosureRequired: boolean;
      readonly reason: string;
      readonly active: Recording | null;
      readonly lastRecording: RecordingResult | null;
    }

    export interface Recording {
      readonly id: string;
      readonly path: string;
      readonly recording: boolean;
      readonly format: "m4a";
      readonly mimeType: "audio/mp4";
      readonly maxDurationMs: number;
    }
    export interface RecordingResult extends Recording {
      readonly recording: false;
      readonly durationMs: number;
      readonly byteCount: number;
      readonly reason: string;
    }

    export interface RecorderStartOptions extends AutomationCallOptions {
      /** Absolute or working-directory-relative output file path; Android file access applies with the updated host. */
      readonly path?: string;
      readonly sampleRate?: number;
      readonly bitRate?: number;
      readonly format?: "m4a" | "mp4";
      /** Defaults to 60000; range 1000..300000. The recording stops automatically at this limit. */
      readonly maxDurationMs?: number;
    }

    /**
     * Rhino's recorder: the timing recorder (recorder(key?, ts?), save / load / isLessThan / isGreaterThan / has /
     * remove / clear, synchronous, per thread) with the audio recorder's getStatus / start / stop.
     */
    export interface RecorderModule {
      /** A function key runs it and gives its duration; another key saves the first time and loads afterwards. */
      (key?: unknown, timestamp?: unknown): number;
      /** Saves the time (now, or timestamp) under key (or on the anonymous stack); returns it. */
      save(key?: string | null, timestamp?: number | null): number;
      /** The milliseconds from the saved time to now (or timestamp); the anonymous form pops the last record. */
      load(key?: string | null, timestamp?: number | null): number;
      isLessThan(key: string | null, compare: number): boolean;
      isGreaterThan(key: string | null, compare: number): boolean;
      has(key: string | null): boolean;
      remove(key: string | null): boolean;
      clear(): void;
      getStatus(options?: AutomationCallOptions): Promise<RecorderStatus>;
      start(options?: RecorderStartOptions): Promise<Recording>;
      /** Returns the last completed recording, or null when none has started. */
      stop(options?: AutomationCallOptions): Promise<RecordingResult | null>;
    }
  }
export namespace RuntimeZip {
    export type JavaHandle = RuntimeJava.ObjectHandle;
    export interface ZipOptions {
      readonly password?: string;
      readonly aesKeyStrength?: string | number | JavaHandle;
      readonly aesVersion?: string | number | JavaHandle;
      readonly compressionLevel?: string | number | JavaHandle;
      readonly compressionMethod?: string | number | JavaHandle;
      readonly encryptionMethod?: string | number | JavaHandle;
      readonly excludeFileFilter?: (file: JavaHandle) => unknown;
      readonly [option: string]: unknown;
    }

    export interface Zip {
      /** "open", "zipFile", "zipDir", "zipFiles" or "unzip". */
      readonly name: string;
      readonly path: string;
      readonly options: ZipOptions;
      getPath(): string;
      toString(): string;
      toStringReadable(): string;
      addFile(filePath: string, options?: ZipOptions | null): Promise<void>;
      addFiles(filePathList: readonly string[], options?: ZipOptions | null): Promise<void>;
      addFolder(folderPath: string, options?: ZipOptions | null): Promise<void>;
      extractAll(destPath: string, options?: ZipOptions | null): Promise<void>;
      extractFile(fileName: string, destPath: string, options?: ZipOptions | null, newFileName?: string | null): Promise<void>;
      setPassword(password: string): Promise<void>;
      getFileHeader(fileName: string): Promise<JavaHandle | null>;
      getFileHeaders(): Promise<JavaHandle[]>;
      isEncrypted(): Promise<boolean>;
      removeFile(fileName: string): Promise<void>;
      isValidZipFile(): Promise<boolean>;
      /** A new handle of the Zip's ZipFile each time. */
      getZipFile(): Promise<JavaHandle>;
      /** Rhino: the zipFile / zipParameters / unzipParameters properties. */
      zipFile(): Promise<JavaHandle>;
      zipParameters(): Promise<JavaHandle>;
      unzipParameters(): Promise<JavaHandle>;
    }

    export interface ZipModule {
      (zipPath: string): Promise<Zip>;
      open(zipPath: string, options?: ZipOptions | null): Promise<Zip>;
      zipFile(filePath: string, destZipPath: string | null | undefined | ZipOptions, options?: ZipOptions | null): Promise<Zip>;
      zipDir(dirPath: string, destZipPath: string | null | undefined | ZipOptions, options?: ZipOptions | null): Promise<Zip>;
      zipFiles(filePathList: readonly string[], destZipPath: string | null | undefined | ZipOptions, options?: ZipOptions | null): Promise<Zip>;
      unzip(zipPath: string, destPath: string | null | undefined | ZipOptions, options?: ZipOptions | null): Promise<Zip>;
    }
  }
// END GENERATED JS TOOLS TYPES

/** host.global.axios: the axios 1.1.2 library of AutoJs6 Rhino scripts, embedded in the client and running on fetch (api-coverage Q64). */
export namespace RuntimeAxios {
    export type Method = "get" | "GET" | "delete" | "DELETE" | "head" | "HEAD" | "options" | "OPTIONS" | "post" | "POST" | "put" | "PUT" | "patch" | "PATCH";
    export type ResponseType = "arraybuffer" | "blob" | "json" | "text";
    export type Headers = Record<string, string | number | boolean | null | undefined | readonly string[]>;
    export interface Transformer { (this: RequestConfig, data: any, headers: Headers): any }
    export interface CancelToken { readonly promise: Promise<Cancel>; readonly reason?: Cancel; throwIfRequested(): void }
    export interface Cancel { readonly message: string | undefined }
    export interface RequestConfig<D = any> {
      url?: string; method?: Method | string; baseURL?: string; headers?: Headers;
      params?: any; paramsSerializer?: ((params: any) => string) | { encode?: (value: any) => any; serialize?: (params: any) => string };
      data?: D; timeout?: number; timeoutErrorMessage?: string; withCredentials?: boolean;
      auth?: { username: string; password: string }; responseType?: ResponseType;
      transformRequest?: Transformer | Transformer[]; transformResponse?: Transformer | Transformer[];
      validateStatus?: ((status: number) => boolean) | null; maxRedirects?: number;
      onUploadProgress?: (event: any) => void; onDownloadProgress?: (event: any) => void;
      cancelToken?: CancelToken; signal?: AbortSignal;
      transitional?: { silentJSONParsing?: boolean; forcedJSONParsing?: boolean; clarifyTimeoutError?: boolean };
      [option: string]: unknown;
    }
    export interface Response<T = any, D = any> {
      data: T; status: number; statusText: string; headers: Record<string, string>; config: RequestConfig<D>; request?: any;
    }
    export interface AxiosError<T = unknown, D = any> extends Error {
      readonly isAxiosError: true; code?: string; config?: RequestConfig<D>; request?: any; response?: Response<T, D>; toJSON(): object;
    }
    export interface Interceptors<V> {
      use(onFulfilled?: (value: V) => V | Promise<V>, onRejected?: (error: any) => any, options?: { synchronous?: boolean; runWhen?: (config: RequestConfig) => boolean }): number;
      eject(id: number): void;
      clear(): void;
    }
    export interface Instance {
      <T = any, R = Response<T>, D = any>(config: RequestConfig<D>): Promise<R>;
      <T = any, R = Response<T>, D = any>(url: string, config?: RequestConfig<D>): Promise<R>;
      defaults: RequestConfig & { headers: Record<string, any> };
      readonly interceptors: { readonly request: Interceptors<RequestConfig>; readonly response: Interceptors<Response> };
      getUri(config?: RequestConfig): string;
      request<T = any, R = Response<T>, D = any>(config: RequestConfig<D>): Promise<R>;
      get<T = any, R = Response<T>, D = any>(url: string, config?: RequestConfig<D>): Promise<R>;
      delete<T = any, R = Response<T>, D = any>(url: string, config?: RequestConfig<D>): Promise<R>;
      head<T = any, R = Response<T>, D = any>(url: string, config?: RequestConfig<D>): Promise<R>;
      options<T = any, R = Response<T>, D = any>(url: string, config?: RequestConfig<D>): Promise<R>;
      post<T = any, R = Response<T>, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<R>;
      put<T = any, R = Response<T>, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<R>;
      patch<T = any, R = Response<T>, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<R>;
      postForm<T = any, R = Response<T>, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<R>;
      putForm<T = any, R = Response<T>, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<R>;
      patchForm<T = any, R = Response<T>, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<R>;
    }
    export interface AxiosStatic extends Instance {
      create(config?: RequestConfig): Instance;
      readonly VERSION: string;
      readonly Axios: new (config?: RequestConfig) => Instance;
      readonly AxiosError: new (message?: string, code?: string, config?: RequestConfig, request?: any, response?: Response) => AxiosError;
      readonly CanceledError: new (message?: string, config?: RequestConfig, request?: any) => AxiosError;
      readonly Cancel: AxiosStatic["CanceledError"];
      readonly CancelToken: { new (executor: (cancel: (message?: string) => void) => void): CancelToken; source(): { token: CancelToken; cancel(message?: string): void } };
      isCancel(value: unknown): value is Cancel;
      isAxiosError<T = any, D = any>(value: unknown): value is AxiosError<T, D>;
      all<T>(values: Array<T | Promise<T>>): Promise<T[]>;
      spread<T, R>(callback: (...args: T[]) => R): (array: T[]) => R;
      toFormData(sourceObj: object, targetFormData?: FormData, options?: object): FormData;
      formToJSON(form: FormData): object;
      /** The browser objects the library runs on (Rhino: the host's browser-libs; Bun: its own, with a fetch-based XMLHttpRequest). */
      readonly browser: Readonly<{ window: object; FormData: typeof FormData; Blob: typeof Blob; XMLHttpRequest: new () => EventTarget; EventTarget: typeof EventTarget; Event: typeof Event; setTimeout(callback: () => void, delay?: number): unknown }>;
    }
  }

// BEGIN GENERATED MEDIAINFO TYPES
export namespace RuntimeMediainfo {
    export type StreamKind = "general" | "video" | "audio" | "text" | "other" | "image" | "menu";
    export type InfoKind = "NAME" | "TEXT" | "MEASURE" | "OPTIONS" | "NAME_TEXT" | "MEASURE_TEXT" | "INFO" | "HOWTO" | "DOMAIN";
    export interface QueryOptions extends AutomationCallOptions {
      /** Zero-based stream index; defaults to 0. */
      readonly streamNumber?: number;
      /** Defaults to TEXT; other kinds require an advertising MediaInfo plugin. */
      readonly infoKind?: InfoKind | Lowercase<InfoKind>;
    }
    export type PluginSnapshotSchema =
      | "autojs6-plugin-mediainfo-snapshot-v1"
      | "autojs6-plugin-mediainfo-snapshot-v2";

    export interface ReadOptions extends AutomationCallOptions {
      readonly includeInform?: boolean;
      readonly includeSections?: boolean;
      readonly schema?: PluginSnapshotSchema;
    }

    export interface DefaultReadOptions extends ReadOptions {
      readonly schema?: undefined;
    }

    export interface SectionMap {
      readonly [section: string]: readonly Readonly<Record<string, string>>[];
    }

    export interface Snapshot {
      readonly schema: "autojs6-node-mediainfo-snapshot-v1";
      readonly path: string;
      readonly fileName: string;
      readonly sizeBytes: number;
      readonly inform: string;
      readonly sections: SectionMap;
    }

    export interface PluginSnapshotV1 {
      readonly schema: "autojs6-plugin-mediainfo-snapshot-v1";
      readonly fileName: string;
      readonly sizeBytes: number;
      readonly inform: string;
      readonly sections: SectionMap;
    }

    export type SnapshotJsonValue =
      | string
      | number
      | boolean
      | null
      | readonly SnapshotJsonValue[]
      | Readonly<{ [key: string]: SnapshotJsonValue }>;

    export interface PluginSnapshotV2Track {
      readonly fields: Readonly<Record<string, SnapshotJsonValue>>;
      readonly attributes?: Readonly<Record<string, SnapshotJsonValue>>;
      readonly extra?: Readonly<Record<string, SnapshotJsonValue>>;
    }

    export interface PluginSnapshotV2 {
      readonly schema: "autojs6-plugin-mediainfo-snapshot-v2";
      readonly file: Readonly<{
        name: string;
        sizeBytes: number;
      }>;
      readonly engine: Readonly<{
        name: string;
        version: string;
        url?: string;
      }>;
      readonly inform: string;
      readonly tracks: Readonly<Record<string, readonly PluginSnapshotV2Track[]>>;
    }

    export interface Capabilities {
      readonly schema: "autojs6-node-mediainfo-capabilities-v1";
      readonly snapshotSchemas: readonly PluginSnapshotSchema[];
      readonly defaultSnapshotSchema: PluginSnapshotSchema;
      readonly engineVersion?: string;
      readonly streamCount?: boolean;
      readonly streamNumber?: boolean;
      readonly infoKinds?: readonly InfoKind[];
    }

    export type PluginSnapshot = PluginSnapshotV1 | PluginSnapshotV2;
    export type ReadResult = Snapshot | PluginSnapshot;

    /** File paths may be absolute or relative to the host working directory; Android file access applies. Requires the updated host. */
    export interface MediainfoModule {
      (path: string, options: ReadOptions & { readonly schema: "autojs6-plugin-mediainfo-snapshot-v1" }): Promise<PluginSnapshotV1>;
      (path: string, options: ReadOptions & { readonly schema: "autojs6-plugin-mediainfo-snapshot-v2" }): Promise<PluginSnapshotV2>;
      (path: string, options?: DefaultReadOptions): Promise<Snapshot>;
      (path: string, options: ReadOptions): Promise<ReadResult>;
      read(path: string, options: ReadOptions & { readonly schema: "autojs6-plugin-mediainfo-snapshot-v1" }): Promise<PluginSnapshotV1>;
      read(path: string, options: ReadOptions & { readonly schema: "autojs6-plugin-mediainfo-snapshot-v2" }): Promise<PluginSnapshotV2>;
      read(path: string, options?: DefaultReadOptions): Promise<Snapshot>;
      read(path: string, options: ReadOptions): Promise<ReadResult>;
      /** Rhino's snapshot: the plugin snapshot in the given schema, or in the plugin's default schema (capabilities().defaultSnapshotSchema). */
      snapshot(path: string, options: ReadOptions & { readonly schema: "autojs6-plugin-mediainfo-snapshot-v1" }): Promise<PluginSnapshotV1>;
      snapshot(path: string, options: ReadOptions & { readonly schema: "autojs6-plugin-mediainfo-snapshot-v2" }): Promise<PluginSnapshotV2>;
      snapshot(path: string, options?: ReadOptions): Promise<PluginSnapshot>;
      readonly SNAPSHOT_SCHEMA_V1: "autojs6-plugin-mediainfo-snapshot-v1";
      readonly SNAPSHOT_SCHEMA_V2: "autojs6-plugin-mediainfo-snapshot-v2";
      get(path: string, streamKind: StreamKind, parameter?: string, options?: QueryOptions): Promise<string>;
      countGet(path: string, streamKind: StreamKind, options?: AutomationCallOptions): Promise<number>;
      capabilities(options?: AutomationCallOptions): Promise<Capabilities>;
    }
  }

// END GENERATED MEDIAINFO TYPES

// BEGIN GENERATED AUTOMATION FAMILY TYPES
export namespace RuntimeAutomator {
    export type XY = readonly [x: number, y: number];
    /** [x, y], [x] (both x) or {x, y}. */
    export type Point = XY | readonly [x: number] | { readonly x: number; readonly y: number };
    export interface BoundsLike { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number; }
    /** A bounds object or a node snapshot: its center is tapped. */
    export type Target = BoundsLike | { readonly bounds: BoundsLike };
    /** [start, duration, [x, y], ...] or [duration, [x, y], ...]. */
    export type Stroke = readonly [start: number, duration: number, ...points: XY[]] | readonly [duration: number, ...points: XY[]];
    /** true / onCompleted when Android completed the gesture, false / onCancelled otherwise. */
    export type GestureCallback = ((completed: boolean) => void) | { onCompleted?(): void; onCancelled?(): void };
    export interface RetryOptions { times?: number; delay?: number; backoff?: number; signal?: AbortSignal; }
    export type GlobalAction = (options?: AutomationCallOptions) => Promise<boolean>;
    export interface ClickLike {
      (x: number, y: number): Promise<boolean>;
      (point: Point | Target): Promise<boolean>;
      /** The index-th node (all when omitted) whose text is text. */
      (text: string, index?: number): Promise<boolean>;
      (left: number, top: number, right: number, bottom: number): Promise<boolean>;
    }
    export interface Scroll {
      /** The index-th scrollable node, the largest when omitted. */
      (index?: number): Promise<boolean>;
      (text: string, index?: number): Promise<boolean>;
      (left: number, top: number, right: number, bottom: number): Promise<boolean>;
    }
    export interface EditText {
      /** All editable nodes, or the index-th one. */
      (text: unknown): Promise<boolean>;
      (index: number, text: unknown): Promise<boolean>;
    }
    export interface AutomatorModule {
      click: ClickLike;
      longClick: ClickLike;
      /** Duration 100 ms (Android's tap timeout) by default. */
      press(x: number, y: number, duration?: number): Promise<boolean>;
      press(point: XY, duration?: number): Promise<boolean>;
      press(duration: number, point: XY): Promise<boolean>;
      swipe(x1: number, y1: number, x2: number, y2: number, duration: number): Promise<boolean>;
      swipe(from: XY, to: XY, duration: number): Promise<boolean>;
      swipe(duration: number, from: XY, to: XY): Promise<boolean>;
      swipe(duration: number, points: readonly XY[] | readonly number[]): Promise<boolean>;
      swipe(points: readonly XY[] | readonly number[], duration: number): Promise<boolean>;
      gesture(duration: number, ...points: (Point | readonly number[])[]): Promise<boolean>;
      /** Returns at once; a trailing callback hears the result. */
      gestureAsync(duration: number, ...points: (Point | readonly number[] | GestureCallback)[]): Promise<void>;
      gestures(...strokes: Stroke[]): Promise<boolean>;
      gesturesAsync(...strokes: (Stroke | GestureCallback)[]): Promise<void>;
      scrollUp: Scroll;
      scrollDown: Scroll;
      /** Appends text. */
      input: EditText;
      /** Replaces the text. */
      setText: EditText;
      back: GlobalAction; home: GlobalAction; recents: GlobalAction;
      notifications: GlobalAction; quickSettings: GlobalAction; powerDialog: GlobalAction; splitScreen: GlobalAction;
      lockScreen: GlobalAction; takeScreenshot: GlobalAction; headsetHook: GlobalAction; headsethook: GlobalAction;
      accessibilityButton: GlobalAction; accessibilityButtonChooser: GlobalAction; accessibilityShortcut: GlobalAction;
      accessibilityAllApps: GlobalAction; dismissNotificationShade: GlobalAction;
      switchToInputMethod(packageName: string, options?: AutomationCallOptions): Promise<boolean>;
      switchToInputMethodWithId(id: string, options?: AutomationCallOptions): Promise<boolean>;
      isServiceRunning(options?: AutomationCallOptions): Promise<boolean>;
      ensureService(options?: AutomationCallOptions): Promise<void>;
      /** Enables the service when Android allows it, then polls it; as in Rhino a timeout ends the whole execution (the promise never settles). */
      waitForService(timeout?: number, options?: AutomationCallOptions): Promise<void>;
      /** The accessibility screenshot (Android 11+), an image of the images module. Needs screen_capture and image too. */
      captureScreen(options?: AutomationCallOptions): Promise<ImageHandle>;
      /** Reruns fn(attempt) after a failure: times 3, delay 500 ms, backoff 1 by default. */
      retry<T>(fn: (attempt: number) => T | PromiseLike<T>, options?: number | RetryOptions): Promise<T>;
    }
  }
export namespace RuntimeAuto {
    export type Mode = "normal" | "fast";
    export type Flag = "findOnUiThread" | "useUsageStats" | "useShell" | "appWindowsFallback" | "eventAssistedPolling" | "noFastPath" | "noRefreshOnHit";
    export type WindowType = "application" | "inputMethod" | "system" | "accessibilityOverlay" | "splitScreenDivider" | "magnificationOverlay" | string;
    export interface WindowSnapshot {
      readonly id: number;
      readonly type: WindowType;
      readonly layer: number;
      readonly title: string | null;
      readonly active: boolean;
      readonly focused: boolean;
      readonly accessibilityFocused: boolean;
      readonly displayId: number;
      readonly packageName: string | null;
      readonly bounds: RuntimeFlow.Bounds;
    }
    /** Rhino's window match arguments. */
    export interface WindowFilter {
      type?: WindowType | readonly WindowType[];
      packageName?: string | RegExp;
      title?: string | RegExp;
      displayId?: number;
      active?: boolean;
      focused?: boolean;
      id?: number;
      layer?: number;
    }
    export interface ServiceInfo {
      readonly id: string;
      readonly eventTypes: number;
      readonly feedbackType: number;
      readonly flags: number;
      readonly notificationTimeout: number;
      readonly capabilities: number;
      readonly packageNames: readonly string[] | null;
    }
    export interface State {
      readonly hasInstance: boolean;
      readonly hasService: boolean;
      readonly isRunning: boolean;
      readonly isOperational: boolean;
      readonly adoptedByEvent: boolean;
    }
    /** The service state with this thread's mode, flags and registrations (Rhino's node lookup counters stay in the host). */
    export interface Stats extends State {
      readonly mode: Mode;
      readonly flags: readonly Flag[];
      readonly windowFilter: boolean;
      readonly events: readonly string[];
      readonly stateListener: boolean;
    }
    export interface AccessibilityEvent {
      readonly type: "accessibility";
      readonly name: string;
      readonly eventType: number;
      readonly packageName: string | null;
      readonly className: string | null;
      readonly eventTime: number;
      readonly action: number;
      readonly isFullScreen: boolean;
      readonly source: RuntimeFlow.NodeSnapshot | null;
      readonly time: number;
    }
    export interface RegisterOptions {
      /** Drops an event equal to the previous one within `within` ms (500 by default): by window, by source node, or a key function. */
      distinct?: boolean | "window" | "source" | ((event: AccessibilityEvent) => unknown);
      within?: number;
      debounce?: number;
    }
    export type EventListener = ((event: AccessibilityEvent) => void) | { onAccessibilityEvent(event: AccessibilityEvent): void };
    export type StateListener = ((state: "connected" | "disconnected") => void) | { onConnected?(): void; onDisconnected?(): void };
    export interface Explanation { readonly found: boolean; readonly text: string; toString(): string; readonly [key: string]: unknown; }
    export interface AutoModule {
      /** auto() / auto(forceRestart) / auto(mode, forceRestart?): sets the mode, then makes sure the service runs. */
      (forceRestart?: boolean): Promise<void>;
      (mode: Mode, forceRestart?: boolean): Promise<void>;
      /** A new Promise per read. */
      readonly service: Promise<ServiceInfo | null>;
      readonly services: Promise<readonly string[]>;
      readonly windows: Promise<readonly WindowSnapshot[]>;
      readonly root: Promise<RuntimeFlow.NodeSnapshot | null>;
      readonly rootInActiveWindow: Promise<RuntimeFlow.NodeSnapshot | null>;
      readonly windowRoots: Promise<readonly RuntimeFlow.NodeSnapshot[]>;
      readonly state: Promise<State>;
      readonly stats: Promise<Stats>;
      start(options?: AutomationCallOptions): Promise<boolean>;
      stop(options?: AutomationCallOptions): Promise<boolean>;
      /** start. */
      enable(options?: AutomationCallOptions): Promise<boolean>;
      /** stop. */
      disable(options?: AutomationCallOptions): Promise<boolean>;
      launchSettings(options?: AutomationCallOptions): Promise<void>;
      clearCache(options?: AutomationCallOptions): Promise<boolean>;
      hasInstance(options?: AutomationCallOptions): Promise<boolean>;
      hasService(options?: AutomationCallOptions): Promise<boolean>;
      exists(options?: AutomationCallOptions): Promise<boolean>;
      isRunning(options?: AutomationCallOptions): Promise<boolean>;
      isOperational(options?: AutomationCallOptions): Promise<boolean>;
      /** D-1: enables the service when Android allows it, then polls it; as in Rhino a timeout ends the whole execution (the promise never settles). */
      waitFor(timeout?: number, options?: AutomationCallOptions): Promise<void>;
      /** flow.wait. */
      readonly wait: RuntimeFlow.Wait;
      setMode(mode: Mode): void;
      /** Sets these flags ("!name" leaves one out) and clears the rest. */
      setFlags(flags: Flag | `!${Flag}` | readonly (Flag | `!${Flag}`)[]): void;
      clearFlags(flags: Flag | readonly Flag[]): void;
      setWindowFilter(filter: WindowFilter | boolean | ((window: WindowSnapshot) => unknown) | null): void;
      findWindows(filter?: WindowFilter, options?: AutomationCallOptions): Promise<readonly WindowSnapshot[]>;
      findWindowRoots(filter?: WindowFilter, options?: AutomationCallOptions): Promise<readonly RuntimeFlow.NodeSnapshot[]>;
      getWindowRoot(window: WindowSnapshot | number, options?: AutomationCallOptions): Promise<RuntimeFlow.NodeSnapshot | null>;
      registerEvent(name: string, listener: EventListener | null, options?: RegisterOptions): Promise<void>;
      registerEvents(name: string, listener: EventListener | null, options?: RegisterOptions): Promise<void>;
      removeEvent(name: string): Promise<void>;
      removeEvents(name: string): Promise<void>;
      /** null removes the listener. */
      stateListener(listener: StateListener | null): Promise<void>;
      currentPackage(options?: AutomationCallOptions): Promise<string>;
      currentActivity(options?: AutomationCallOptions): Promise<string>;
      currentComponent(options?: AutomationCallOptions): Promise<string>;
      explain(selector: RuntimeAccessibility.SelectorDescriptor, options?: AutomationCallOptions & { readonly [key: string]: unknown }): Promise<Explanation>;
      /** The window tree as text ("text") or JSON. */
      dump(options?: string | (AutomationCallOptions & { format?: string; readonly [key: string]: unknown })): Promise<string>;
    }
  }
export namespace RuntimeThreads {
    /** Q175 (a): an asynchronous task of this thread; its signal aborts on interrupt. */
    export interface Thread {
      readonly id: number;
      readonly name: string;
      readonly signal: AbortSignal;
      isAlive(): boolean;
      isInterrupted(): boolean;
      interrupt(): void;
      getId(): number;
      getName(): string;
      /** true once the task ended; with a timeout, false when it still runs. */
      join(timeout?: number): Promise<boolean>;
      waitFor(): Promise<void>;
      toString(): string;
    }
    export interface CurrentThread { readonly id: number; readonly name: string; readonly isMainThread?: boolean; toString(): string; }
    export interface PoolOptions { corePoolSize?: number; maxPoolSize?: number; keepAliveTime?: number; }
    export interface Pool {
      submit<T>(task: (signal: AbortSignal) => T | PromiseLike<T>): Promise<T>;
      execute(task: (signal: AbortSignal) => unknown): void;
      shutdown(): void;
      /** Interrupts the running tasks; resolves the count of tasks that never started. */
      shutdownNow(): number;
      isShutdown(): boolean;
      isTerminated(): boolean;
      awaitTermination(timeout?: number): Promise<boolean>;
      getActiveCount(): number;
      getQueueSize(): number;
    }
    /** Q176 (a): a 64-bit integer in a SharedArrayBuffer; post buffer to a Worker and open it there with threads.atomic(buffer). */
    export interface AtomicLong {
      readonly buffer: SharedArrayBuffer;
      get(): number;
      set(value: number): void;
      getAndSet(value: number): number;
      compareAndSet(expected: number, value: number): boolean;
      getAndAdd(delta: number): number;
      addAndGet(delta: number): number;
      getAndIncrement(): number;
      incrementAndGet(): number;
      getAndDecrement(): number;
      decrementAndGet(): number;
      valueOf(): number;
      toString(): string;
    }
    /** Q176 (a): a non-reentrant lock in a SharedArrayBuffer, shared with Workers as threads.lock(buffer). */
    export interface Lock {
      readonly buffer: SharedArrayBuffer;
      lock(): Promise<void>;
      /** Without a timeout, one attempt. */
      tryLock(timeout?: number): Promise<boolean>;
      unlock(): void;
      isLocked(): boolean;
    }
    /** Rhino's VolatileDispose: blockedGet resolves with the value of setAndNotify, or null after the timeout. */
    export interface VolatileDispose<T = unknown> {
      setAndNotify(value: T): void;
      blockedGet(timeout?: number): Promise<T | null>;
      /** An interrupt of the waiting task rejects with new ErrorClass(message); a timeout resolves defaultValue. */
      blockedGetOrThrow<D = T>(ErrorClass?: new (message?: string) => Error, timeout?: number, defaultValue?: D): Promise<T | D>;
    }
    export interface ThreadsModule {
      start(action: ((signal: AbortSignal) => unknown) | { run(): unknown }): Thread;
      pool(options?: PoolOptions | null): Pool;
      atomic(initial?: number | SharedArrayBuffer | { readonly buffer: SharedArrayBuffer }): AtomicLong;
      lock(shared?: SharedArrayBuffer | { readonly buffer: SharedArrayBuffer }): Lock;
      disposable<T = unknown>(): VolatileDispose<T>;
      interrupt(thread: Thread): void;
      shutDownAll(): void;
      currentThread(): Thread | CurrentThread;
      /** Calls of the returned function on the same lock (a threads.lock, any object, else this, else fn) run one after another. */
      sync<A extends unknown[], R>(fn: (...args: A) => R, lock?: object): (...args: A) => Promise<Awaited<R>>;
    }
  }
export namespace RuntimeContinuation {
    export interface Continuation<T = unknown> {
      await(): Promise<T>;
      resume(value?: T): void;
      resumeError(error: unknown): void;
    }
    export interface ContinuationModule {
      /** False as in a Rhino engine without the continuation feature; await is native here. */
      readonly enabled: false;
      create<T = unknown>(): Continuation<T>;
      await<T>(value: T | PromiseLike<T>): Promise<T>;
      delay(millis: number): Promise<void>;
    }
  }
export namespace RuntimeTimers {
    export interface IntervalRecord { readonly interval: number; readonly timeout: number; readonly initTimestamp: number; readonly handle: ReturnType<typeof setTimeout>; }
    export interface RhinoTimersModule {
      /** An empty timer that keeps the event loop busy: an interval without timeout, else a timeout. As in Rhino it returns a numeric id for clearTimeout / clearInterval. */
      keepAlive(timeout?: number): number;
      /** Runs listener every interval ms (200 by default) until the timeout or until condition returns a value other than false; then callback(value). */
      setIntervalExt(listener: () => void, interval?: number, timeoutOrCondition?: number | ((this: IntervalRecord) => unknown),
        callback?: (this: IntervalRecord, value: unknown) => void): number;
      /** Abandoned in Rhino: only warns once. */
      loop(): void;
    }
  }
export namespace RuntimeYolo {
    export interface LoadOptions extends AutomationCallOptions {
      /** The YOLO plugin's component, package/class. */
      component: string;
      timeoutMillis?: number;
      readonly [key: string]: unknown;
    }
    export interface Detection {
      readonly classId: number;
      readonly label: string;
      readonly confidence: number;
      readonly bounds: RuntimeFlow.Bounds;
    }
    /**
     * Rhino's YoloDetector; failures carry Rhino's YOLO_* codes in error.code. In a packaged application (AutoJs6 6.8.1 or
     * later) yolo.load rejects with code PACKAGED_APP_UNAVAILABLE: the yolo module is only available in AutoJs6.
     */
    export interface YoloDetector {
      readonly id: string;
      readonly component: string;
      readonly closed: boolean;
      detect(image: ImageHandleLike, options?: AutomationCallOptions & { confidence?: number; timeoutMillis?: number; readonly [key: string]: unknown }): Promise<readonly Detection[]>;
      /** false when already closed. */
      close(options?: AutomationCallOptions): Promise<boolean>;
      toString(): string;
    }
    export interface YoloModule {
      load(modelDir: string, options: LoadOptions): Promise<YoloDetector>;
    }
  }
export namespace RuntimeSelector {
    export type Target = RuntimeFlow.Selector | RuntimeFlow.NodeSnapshot | string | RegExp;
    export interface SelectorModule {
      /** One probe of flow.wait: the result, or null when absent. */
      pickup(target: Target, compass?: string | null, resultType?: RuntimeFlow.ResultType): Promise<unknown>;
      detect(node: RuntimeFlow.NodeSnapshot, compass?: string | null, resultType?: RuntimeFlow.ResultType): Promise<unknown>;
      existsOne(...targets: (Target | readonly Target[])[]): Promise<boolean>;
      existsAll(...targets: (Target | readonly Target[])[]): Promise<boolean>;
    }
  }
export namespace RuntimeOcr {
    export interface RegionObject {
      readonly x: number;
      readonly y: number;
      readonly width: number;
      readonly height: number;
    }

    export type Region = readonly [number, number, number, number] | RegionObject;

    export interface OcrOptions extends AutomationCallOptions {
      /** Select an installed host OCR plugin; unavailable selections return category "unavailable". */
      engineId?: string;
      engine?: string;
      variant?: string;
      lang?: string;
      region?: Region;
      /** PP-OCRv3 on ONNX Runtime: run on NNAPI, falling back to the CPU; extras.executionProvider tells which ran. */
      useOpenCL?: boolean;
      /** Paddle OCR: CPU threads, 4 by default. */
      cpuThreadNum?: number;
      /** Paddle OCR: use the slim models, true by default. */
      useSlim?: boolean;
      /** Paddle OCR: run the text direction classifier; the plugin decides when this is not set. */
      useCls?: boolean;
      /** Paddle OCR: limit of the detection side, passed on when above 0 and preferred to detLongSize. */
      detLimitSideLen?: number;
      /** Paddle OCR: join the results of a text line (extras keeps the keys all parts agree on); recognizeText does not merge. */
      mergeLine?: boolean;
      /** Long side of the detection input: 0 by default on Paddle OCR, the fallback of maxSideLen on Rapid OCR. */
      detLongSize?: number;
      /** Confidence threshold: -1 by default on Paddle OCR (the plugin decides), boxScoreThresh on Rapid OCR. */
      scoreThreshold?: number;
      /** Rapid OCR: long side of the detection input, detLongSize by default; 1024 when neither is above 0. */
      maxSideLen?: number;
      /** Rapid OCR: the default of scoreThreshold, 0.5 by default. */
      boxScoreThresh?: number;
      /** Rhino's mode for this call: auto, mlkit, paddle or rapid (an engine is then chosen unless engine / engineId is set). */
      mode?: OcrMode;
    }

    /** auto leaves the engine to the host; mlkit / paddle / rapid select mlkit-ocr / paddle-ocr / rapid-ocr. */
    export type OcrMode = "auto" | "mlkit" | "paddle" | "rapid";

    /** ocr.mlkit / paddle / rapid: the module with a fixed engine. */
    export interface FixedEngineOcr {
      recognize(image: ImageHandleLike, options?: OcrOptions): Promise<readonly OcrResult[]>;
      recognizeText(image: ImageHandleLike, options?: OcrOptions): Promise<string>;
      detect(image: ImageHandleLike, options?: OcrOptions): Promise<readonly OcrResult[]>;
      toString(): string;
    }

    /**
     * What the engine attaches to a result (Rhino's OcrResult.extras), frozen. The keys depend on the engine and plugin.
     * Booleans and strings stay as they are, numbers become JS numbers (NaN and infinities become null), arrays and
     * collections become arrays, nested bundles and maps become objects, and other values are dropped.
     */
    export interface OcrResultExtras {
      /** Vertices of the text quadrilateral as [x1, y1, x2, y2, ...], in the same coordinates as bounds. */
      readonly quad?: readonly number[];
      /** The execution provider that actually ran (PP-OCRv3 on ONNX Runtime). */
      readonly executionProvider?: "cpu" | "nnapi" | string;
      readonly [key: string]: unknown;
    }

    export interface OcrResult {
      readonly text: string;
      readonly confidence: number | null;
      readonly bounds?: RuntimeFlow.Bounds;
      /** An empty object when the engine attaches nothing or the host is older than AutoJs6 6.8.0. */
      readonly extras: OcrResultExtras;
    }

    export interface OcrModule {
      recognize(image: ImageHandleLike, options?: OcrOptions): Promise<readonly OcrResult[]>;
      recognizeText(image: ImageHandleLike, options?: OcrOptions): Promise<string>;
      detectTextBounds(image: ImageHandleLike, options?: OcrOptions): Promise<readonly OcrResult[]>;
      /** Rhino's detect: detectTextBounds. Node's recognizeText resolves one string (Rhino's returns lines). */
      detect(image: ImageHandleLike, options?: OcrOptions): Promise<readonly OcrResult[]>;
      /** The mode of this thread (api-coverage P3.4); assigning "" or null restores auto. */
      mode: OcrMode;
      tap(mode: OcrMode | Capitalize<OcrMode>): void;
      summary(): string;
      toString(): string;
      readonly mlkit: FixedEngineOcr;
      readonly paddle: FixedEngineOcr;
      readonly rapid: FixedEngineOcr;
    }
  }
export namespace RuntimeBarcode {
    export type BarcodeFormatName =
      | "ALL"
      | "AZTEC"
      | "CODABAR"
      | "CODE_39"
      | "CODE_93"
      | "CODE_128"
      | "DATA_MATRIX"
      | "EAN_8"
      | "EAN_13"
      | "ITF"
      | "PDF_417"
      | "QR_CODE"
      | "UPC_A"
      | "UPC_E";

    export type BarcodeValueTypeName =
      | "UNKNOWN"
      | "CONTACT_INFO"
      | "EMAIL"
      | "ISBN"
      | "PHONE"
      | "PRODUCT"
      | "SMS"
      | "TEXT"
      | "URL"
      | "WIFI"
      | "GEO"
      | "CALENDAR_EVENT"
      | "DRIVER_LICENSE";

    export interface RegionObject {
      readonly x: number;
      readonly y: number;
      readonly width: number;
      readonly height: number;
    }

    export type Region = readonly [number, number, number, number] | RegionObject;

    export interface PathImageInput {
      readonly type: "path";
      readonly path: string;
    }

    export type HandleImageInput = ImageHandleLike & { readonly type?: "imageHandle" };

    export interface CaptureImageInput {
      readonly type: "capture";
      readonly requireExistingPermission: true;
      readonly orientation?: "portrait" | "landscape" | "auto";
    }

    export type BarcodeImageInput = string | PathImageInput | HandleImageInput | CaptureImageInput;

    export interface BarcodeOptions extends AutomationCallOptions {
      region?: Region;
      formats?: readonly BarcodeFormatName[];
      format?: BarcodeFormatName | readonly BarcodeFormatName[];
      qrOnly?: boolean;
      maxResults?: number;
      enableAllPotentialBarcodes?: boolean;
      enableAllPotentialQrCodes?: boolean;
    }

    export interface BarcodeBounds extends RuntimeFlow.Bounds {
      readonly width: number;
      readonly height: number;
    }

    export interface EmailPayload {
      readonly address?: string;
      readonly subject?: string;
      readonly body?: string;
      readonly type?: number;
    }

    export interface PhonePayload {
      readonly number?: string;
      readonly type?: number;
    }

    export interface StructuredPayload {
      readonly payloadType:
        | "email"
        | "phone"
        | "sms"
        | "url"
        | "wifi"
        | "geoPoint"
        | "contactInfo"
        | "calendarEvent"
        | "driverLicense"
        | "text"
        | "unknown";
      readonly email?: EmailPayload;
      readonly phone?: PhonePayload;
      readonly sms?: { readonly message?: string; readonly phoneNumber?: string };
      readonly url?: { readonly title?: string; readonly url?: string };
      readonly wifi?: { readonly ssid?: string; readonly password?: string; readonly encryptionType?: number };
      readonly geoPoint?: { readonly lat: number; readonly lng: number };
      readonly contactInfo?: {
        readonly organization?: string;
        readonly title?: string;
        readonly name?: string;
        readonly phones?: readonly PhonePayload[];
        readonly emails?: readonly EmailPayload[];
        readonly urls?: readonly string[];
        readonly addresses?: readonly string[];
      };
      readonly calendarEvent?: {
        readonly summary?: string;
        readonly description?: string;
        readonly location?: string;
        readonly organizer?: string;
        readonly status?: string;
        readonly start?: string;
        readonly end?: string;
      };
      readonly driverLicense?: {
        readonly documentType?: string;
        readonly firstName?: string;
        readonly middleName?: string;
        readonly lastName?: string;
        readonly licenseNumber?: string;
        readonly gender?: string;
        readonly birthDate?: string;
        readonly expiryDate?: string;
        readonly issuingDate?: string;
        readonly issuingCountry?: string;
        readonly addressStreet?: string;
        readonly addressCity?: string;
        readonly addressState?: string;
        readonly addressZip?: string;
      };
    }

    export interface BarcodeSnapshot {
      readonly schema: "autojs6-node-barcode-snapshot-v1";
      readonly rawValue: string | null;
      readonly displayValue: string | null;
      readonly format: number;
      readonly formatName: BarcodeFormatName;
      readonly valueType: number;
      readonly valueTypeName: BarcodeValueTypeName;
      readonly boundingBox?: BarcodeBounds;
      readonly cornerPoints?: readonly RuntimeFlow.PointValue[];
      readonly structured?: StructuredPayload;
    }

    export interface BarcodeModule {
      detect(image: BarcodeImageInput, options?: BarcodeOptions): Promise<BarcodeSnapshot | null>;
      detectAll(image: BarcodeImageInput, options?: BarcodeOptions): Promise<readonly BarcodeSnapshot[]>;
      recognizeText(image: BarcodeImageInput, options?: BarcodeOptions): Promise<string | null>;
      recognizeTexts(image: BarcodeImageInput, options?: BarcodeOptions): Promise<readonly string[]>;
    }
  }
// END GENERATED AUTOMATION FAMILY TYPES

// BEGIN GENERATED SYSTEM TYPES
export namespace RuntimeAutojs {
    export type RootModeName = "AUTO_DETECT" | "FORCE_ROOT" | "FORCE_NON_ROOT";
    /** Rhino's RootUtils.RootMode: one frozen object per mode. */
    export interface RootMode {
      /** The settings key, such as "key_$_root_mode_auto_detect". */
      readonly key: string;
      /** The English description, such as "Auto detect root access". */
      readonly description: string;
      name(): RootModeName;
      ordinal(): number;
      /** "RootMode{key=..., description='...'}", as the Java enum prints. */
      toString(): string;
    }
    export type RootModeInput = RootMode | RootModeName | 1 | 0 | -1 | boolean | "root" | "non-root" | "auto";
    export interface Version {
      readonly code: number;
      readonly name: string;
      readonly date: string;
      isHigherThan(other: string | { toString(): string }): boolean;
      isLowerThan(other: string | { toString(): string }): boolean;
      isEqual(other: string | { toString(): string }): boolean;
      isAtLeast(other: string | { toString(): string }, ignoreSuffix?: boolean | null): boolean;
    }
    export interface ThemeColor {
      readonly colorPrimary: number;
      readonly colorPrimaryDark: number;
      readonly colorAccent: number;
    }
    export type Resources = { readonly [type: string]: { readonly [name: string]: Promise<number> } };
    export interface AutojsModule {
      readonly versionCode: number;
      readonly versionName: string;
      readonly versionDate: string;
      readonly name: string;
      readonly packageName: string;
      readonly version: Version;
      readonly R: Resources;
      readonly rotation: Promise<number>;
      readonly orientation: Promise<number>;
      readonly themeColor: Promise<ThemeColor>;
      isRootAvailable(options?: AutomationCallOptions): Promise<boolean>;
      getRootMode(options?: AutomationCallOptions): Promise<RootMode>;
      /** isWriteIntoPreference: true or "write_into_pref" also stores the mode in the settings. */
      setRootMode(mode: RootModeInput, isWriteIntoPreference?: boolean | string, options?: AutomationCallOptions): Promise<void>;
      canModifySystemSettings(options?: AutomationCallOptions): Promise<boolean>;
      canWriteSecureSettings(options?: AutomationCallOptions): Promise<boolean>;
      canDisplayOverOtherApps(options?: AutomationCallOptions): Promise<boolean>;
      getLanguage(options?: AutomationCallOptions): Promise<Intl.Locale>;
      getLanguageTag(options?: AutomationCallOptions): Promise<string>;
      isScreenPortrait(options?: AutomationCallOptions): Promise<boolean>;
      isScreenLandscape(options?: AutomationCallOptions): Promise<boolean>;
      /** scripts run after the restart ("@" is the current script, ".js" is appended). */
      restart(scripts?: string | readonly string[] | null, options?: AutomationCallOptions): Promise<void>;
      exit(scripts?: string | readonly string[] | null, options?: AutomationCallOptions): Promise<void>;
    }
  }
export namespace RuntimeInstaller {
    export type Source = string | { readonly [key: string]: JsonValue } | readonly (string | { readonly [key: string]: JsonValue })[];
    export type Options = { readonly [key: string]: JsonValue } & AutomationCallOptions;
    export interface InstallerError extends Error {
      readonly code?: string;
      readonly retryable?: boolean;
      readonly status?: number;
      readonly systemMessage?: string;
      readonly packageName?: string;
      readonly authorizer?: string;
    }
    export interface InstallerErrorConstructor {
      new (message?: string, fields?: { readonly [key: string]: JsonValue }): InstallerError;
      readonly prototype: InstallerError;
    }
    export type SessionEvent = "stage" | "progress" | "complete" | "error";
    export interface InstallSession {
      on(event: SessionEvent, listener: (...args: any[]) => void): this;
      once(event: SessionEvent, listener: (...args: any[]) => void): this;
      off(event: SessionEvent, listener: (...args: any[]) => void): this;
      addListener(event: SessionEvent, listener: (...args: any[]) => void): this;
      removeListener(event: SessionEvent, listener: (...args: any[]) => void): this;
      listenerCount(event: SessionEvent): number;
      readonly id: string;
      readonly state: string;
      readonly result: JsonValue | undefined;
      cancel(options?: AutomationCallOptions): Promise<boolean>;
      wait(timeoutMs?: number): Promise<JsonValue>;
    }
    export interface Authorizer {
      readonly available: Promise<readonly string[]>;
      state(name?: string, options?: AutomationCallOptions): Promise<{ readonly [key: string]: JsonValue }>;
      request(name: string, timeoutMs?: number, options?: AutomationCallOptions): Promise<{ readonly [key: string]: JsonValue }>;
      requestAsync(name: string, timeoutMs?: number, options?: AutomationCallOptions): Promise<{ readonly [key: string]: JsonValue }>;
    }
    export interface InstallerModule {
      readonly InstallerError: InstallerErrorConstructor;
      readonly authorizer: Authorizer;
      readonly status: Promise<{ readonly [key: string]: JsonValue }>;
      isAvailable(options?: AutomationCallOptions): Promise<boolean>;
      isDefault(options?: AutomationCallOptions): Promise<boolean>;
      users(options?: AutomationCallOptions): Promise<readonly { readonly [key: string]: JsonValue }[]>;
      usersAsync(options?: AutomationCallOptions): Promise<readonly { readonly [key: string]: JsonValue }[]>;
      inspect(source: Source, options?: AutomationCallOptions): Promise<JsonValue>;
      inspectAsync(source: Source, options?: AutomationCallOptions): Promise<JsonValue>;
      install(source: Source, options?: Options): Promise<JsonValue>;
      installAsync(source: Source, options?: Options): Promise<JsonValue>;
      uninstall(packageName: string, options?: Options): Promise<{ readonly [key: string]: JsonValue }>;
      uninstallAsync(packageName: string, options?: Options): Promise<{ readonly [key: string]: JsonValue }>;
      setDefault(enabled?: boolean, options?: Options): Promise<JsonValue>;
      setDefaultAsync(enabled?: boolean, options?: Options): Promise<JsonValue>;
      session(source: Source, options?: Options): Promise<InstallSession>;
    }
  }
export namespace RuntimeMemory {
    export interface MemoryModule {
      snapshot(options?: AutomationCallOptions): Promise<{ readonly [key: string]: JsonValue }>;
      /** Waits up to timeoutMs (0 .. 60000, 10000 by default) for the tracked objects to be cleared. */
      collect(timeoutMs?: number, options?: AutomationCallOptions): Promise<{ readonly [key: string]: JsonValue }>;
      retained(options?: AutomationCallOptions): Promise<readonly { readonly [key: string]: JsonValue }[]>;
      /** Debug builds, or with the developer option on; resolves with the absolute path of the dump. */
      dumpHeap(path?: string, options?: AutomationCallOptions): Promise<string>;
    }
  }
export namespace RuntimeSettings {
    export interface SettingsModule {
      isEnabled(key: string, options?: AutomationCallOptions): Promise<boolean>;
      setEnabled(key: string, enabled: boolean, options?: AutomationCallOptions): Promise<void>;
      export(path?: string | null, categories?: string | readonly string[] | null, options?: AutomationCallOptions): Promise<{ readonly [key: string]: JsonValue }>;
      categories(options?: AutomationCallOptions): Promise<readonly { readonly [key: string]: JsonValue }[]>;
    }
  }
export namespace RuntimeSysprops {
    export interface SyspropsModule {
      get(name: string, defaultValue?: string | null, options?: AutomationCallOptions): Promise<string>;
      getInt(name: string, defaultValue?: number | null, options?: AutomationCallOptions): Promise<number | null>;
      getBoolean(name: string, defaultValue?: boolean | null, options?: AutomationCallOptions): Promise<boolean | null>;
      getAll(options?: AutomationCallOptions): Promise<Readonly<Record<string, string>>>;
    }
  }
export namespace RuntimePowerManager {
    export interface PowerManagerModule {
      isIgnoringBatteryOptimizations(packageName?: string | null, options?: AutomationCallOptions): Promise<boolean>;
      requestIgnoreBatteryOptimizations(forceRequest?: boolean | null, packageName?: string | null, options?: AutomationCallOptions): Promise<void>;
    }
  }
export namespace RuntimeSystem {
    export type ComponentMode = "auto" | "accessibility" | "a11y" | "shizuku" | "root" | { readonly by?: string; readonly mode?: string };
    export interface WaitCallback {
      then?(value: boolean): unknown;
      else?(value: boolean): unknown;
    }
    export interface SystemModule {
      readonly WIDTH: number;
      readonly HEIGHT: number;
      currentPackage(mode?: ComponentMode): Promise<string>;
      currentActivity(mode?: ComponentMode): Promise<string>;
      currentComponent(mode?: ComponentMode): Promise<string>;
      waitForActivity(activityName: string, limit?: number | WaitCallback, interval?: number | WaitCallback, callback?: WaitCallback): Promise<unknown>;
      waitForPackage(packageName: string, limit?: number | WaitCallback, interval?: number | WaitCallback, callback?: WaitCallback): Promise<unknown>;
      isStopped(): boolean;
      isShuttingDown(): boolean;
      notStopped(): boolean;
      isRunning(): boolean;
      exit(error?: unknown): void;
      stop(): void;
      requiresApi(api: number): void;
      requiresAutojsVersion(version: string | number): void;
      setScreenMetrics(width: number, height: number): void;
      readonly isAutoJs6: true;
      /** Rhino's getClip / setClip: the system clipboard (capability clipboard). */
      getClip(options?: AutomationCallOptions): Promise<string>;
      setClip(text: unknown, options?: AutomationCallOptions): Promise<void>;
      /** Rhino's sleep (api-coverage P3.4): a random pause in [min, max] ms; an interrupted threads task rejects. */
      sleep(min: number, max?: number): Promise<void>;
      readonly wait: RhinoWait;
    }
    export interface RhinoWaitCallback<T = unknown> {
      then?(value: T): unknown;
      else?(value: T): unknown;
    }
    /**
     * Rhino's wait: a function (sync or async) or a selector checked until satisfied. A limit below 100 counts checks,
     * otherwise it is a timeout in ms (10000 by default); interval 200 ms; callback.then / else get the last check and a
     * value they return replaces the boolean result.
     */
    export interface RhinoWait {
      (condition: (() => unknown) | RuntimeSelector.Target, limit?: number | RhinoWaitCallback, interval?: number | RhinoWaitCallback,
        callback?: RhinoWaitCallback): Promise<unknown>;
      /** flow.waitAsync. */
      readonly async: RuntimeFlow.Wait;
    }
  }
export namespace RuntimeEngines {
    export interface EngineSnapshot {
      readonly id: number | string;
      readonly engineName: string;
      readonly backend?: string;
      readonly sourceName?: string;
      readonly cwd?: string;
      readonly workingDirectory?: string;
      readonly packageName?: string;
      readonly nodeVersion?: string;
      /** The script's source directory in the host: relative paths of host-side calls resolve against it, not against cwd. */
      readonly hostCwd: string;
      readonly spawnDepth: number;
    }

    /** A host execution as engines.all() lists it (Rhino's view of every running script). */
    export interface HostExecution {
      readonly id: number;
      readonly engineName: string;
      readonly sourceName: string;
      readonly sourcePath: string;
      readonly workingDirectory: string;
      readonly state: string;
      readonly startedAt: number;
      readonly uptimeMs: number | null;
    }

    export interface StopAllOptions extends AutomationCallOptions {
      /** "host" (default, as Rhino) stops every host execution, this one included; "plugin" keeps the plugin-process view. */
      scope?: "host" | "plugin";
    }

    export interface ExecOptions extends AutomationCallOptions {
      /** The run's limit in milliseconds, at most 60000 (the default). */
      timeoutMs?: number;
      delay?: number;
      interval?: number;
      loopTimes?: number;
      cwd?: string;
      arguments?: { readonly [key: string]: JsonValue };
    }

    export interface EnginesModule {
      myEngine(): EngineSnapshot;
      all(options?: AutomationCallOptions): Promise<readonly HostExecution[]>;
      getEngines(options?: AutomationCallOptions): Promise<readonly HostExecution[]>;
      stopAll(options?: StopAllOptions): Promise<number>;
      /** Rhino's stopAllAndToast: every host execution, with the host's toast. */
      stopAllAndToast(options?: AutomationCallOptions): Promise<number>;
      stopSelf(options?: AutomationCallOptions): Promise<boolean>;
      execScript(name: string, source: string, options?: ExecOptions): Promise<EngineSnapshot>;
      execScriptFile(path: string, options?: ExecOptions): Promise<EngineSnapshot>;
      /** An Auto.js recording (.auto) file. */
      execAutoFile(path: string, options?: ExecOptions): Promise<EngineSnapshot>;
    }
  }
export namespace RuntimePlugins {
    export interface PluginToolCallOptions extends AutomationCallOptions {
      invocationId?: string;
      overwrite?: boolean;
      outputs?: { readonly [key: string]: JsonValue };
    }

    export interface PluginToolsModule {
      list(options?: AutomationCallOptions): Promise<readonly { readonly [key: string]: JsonValue }[]>;
      providers(options?: AutomationCallOptions): Promise<readonly { readonly [key: string]: JsonValue }[]>;
      call(name: string, args?: { readonly [key: string]: JsonValue } | null, options?: PluginToolCallOptions): Promise<JsonValue>;
      callAsync(name: string, args?: { readonly [key: string]: JsonValue } | null, options?: PluginToolCallOptions): Promise<JsonValue>;
      cancel(invocationId: string, options?: AutomationCallOptions): Promise<unknown>;
    }

    /** Rhino's plugins: extend* and tools (Bun grant plugintools.control for tools). */
    export interface PluginsModule {
      /** Rhino's plugins.extend* on the shared jsox: Mathx / Arrayx / Numberx extend the built-ins of this thread. */
      extend(...names: (string | readonly string[])[]): void;
      extendAll(): void;
      extendAllBut(...names: (string | readonly string[])[]): void;
      /**
       * Rhino's plugins.tools: the tools of installed tool-provider plugins, USER_GRANTED providers included as in Rhino
       * (grant plugintools.control).
       * In a packaged application (AutoJs6 6.8.1 or later) list() and providers() answer [] and call rejects with code
       * ERR_AUTOJS6_PLUGIN_TOOLS_PACKAGED_APP_UNAVAILABLE.
       */
      readonly tools: PluginToolsModule;
    }
  }
// END GENERATED SYSTEM TYPES

// BEGIN GENERATED PLUGIN FAMILY TYPES
export namespace RuntimeGallery {
    /** No deadline by default: the picker and the editor wait for the user, convert ends within the host's 180 s. A signal also ends an active viewer. */
    type CallOptions = Pick<AutomationCallOptions, "signal" | "timeoutMs">;
    /** Every member returns a Promise; `x` and `xAsync` differ only for the viewer, which `viewAsync` waits to be shown. */
    interface API {
        readonly GalleryError: GalleryErrorConstructor;
        pick(options?: PickOptions | null, callOptions?: CallOptions): Promise<PickedImage[] | null>;
        pickAsync(options?: PickOptions | null, callOptions?: CallOptions): Promise<PickedImage[] | null>;
        /** Answers once the plugin accepted the viewer; the execution keeps running until the session's `close` event. */
        view(paths: string | string[], options?: ViewOptions | null, callOptions?: CallOptions): Promise<ViewSession>;
        viewAsync(paths: string | string[], options?: ViewOptions | null, callOptions?: CallOptions): Promise<ViewSession>;
        edit(path: string, options?: EditOptions | null, callOptions?: CallOptions): Promise<string | null>;
        editAsync(path: string, options?: EditOptions | null, callOptions?: CallOptions): Promise<string | null>;
        convert(path: string, options?: ConvertOptions | null, callOptions?: CallOptions): Promise<WrittenImage>;
        convertAsync(path: string, options?: ConvertOptions | null, callOptions?: CallOptions): Promise<WrittenImage>;
        /** False in a packaged application (AutoJs6 6.8.1 or later), where the other members reject with PACKAGED_APP_UNAVAILABLE. */
        isAvailable(callOptions?: CallOptions): Promise<boolean>;
        isAvailableAsync(callOptions?: CallOptions): Promise<boolean>;
    }


        type ErrorCode =
            | 'PLUGIN_UNAVAILABLE'
            | 'PLUGIN_DISABLED'
            | 'PLUGIN_INCOMPATIBLE'
            | 'FILE_NOT_FOUND'
            | 'FILE_UNREADABLE'
            | 'UNSUPPORTED_FORMAT'
            | 'DECODE_FAILED'
            | 'LIMIT_EXCEEDED'
            | 'INVALID_ARGUMENT'
            | 'PERMISSION_REQUIRED'
            | 'ACCESS_DENIED'
            | 'OUTPUT_EXISTS'
            | 'SESSION_CLOSED'
            | 'SESSION_REPLACED'
            | 'CANCELLED'
            | 'TIMEOUT'
            | 'IO'
            /** A packaged application (AutoJs6 6.8.1 or later): the gallery module is only available in AutoJs6. */
            | 'PACKAGED_APP_UNAVAILABLE'
            | 'INTERNAL';

        /** `name` is `'GalleryError'`; `toString()` yields `GalleryError [CODE]: message`; `message` is not enumerable. */
        interface GalleryError extends Error {
            readonly name: 'GalleryError';
            readonly code: ErrorCode | string;
        }

        interface GalleryErrorConstructor {
            (message?: string, code?: ErrorCode | string): GalleryError;
            new(message?: string, code?: ErrorCode | string): GalleryError;
            readonly prototype: GalleryError;
        }

        /** Output formats; `'jpg'` is accepted as `'jpeg'`. */
        type Format = 'jpeg' | 'jpg' | 'png' | 'webp';

        type SizeMode = 'original' | 'percent' | 'longEdge' | 'custom';

        interface PickOptions {
            /** Multiple selection with a confirm bar; default false (a tap answers). */
            multiple?: boolean;
            /** Multiple selection only, 1 to 200; default 200. */
            maxCount?: number;
            /** Image types such as `'image/png'`, at most 16; `'image/*'` lists every image. */
            mimeTypes?: string | string[];
            /** Picker title, at most 200 characters. */
            title?: string;
        }

        interface PickedImage {
            /** Absolute path of the image file. */
            path: string;
            name: string;
            mimeType: string;
            /** Pixels, 0 when unknown. */
            width: number;
            /** Pixels, 0 when unknown. */
            height: number;
            /** Bytes. */
            size: number;
            /** Capture time in UTC milliseconds, the modification time without one. */
            dateTaken: number;
        }

        interface ViewOptions {
            /** Start page; default 0. */
            index?: number;
        }

        interface OutputOptions {
            /** Output path (relative to the working directory); missing folders are created. */
            output?: string;
            /** Replace an existing `output`; without `output`, replace the source. Default false. */
            overwrite?: boolean;
            format?: Format;
            /** 1 to 100; default 92. Given for PNG output it asks for lossy PNG (3-Maple Image 3.5.0 and later); left out, PNG stays lossless. */
            quality?: number;
            /** Keep the capture details of the source; default false. */
            keepExif?: boolean;
            /** With `keepExif`, keep the location too; default false. */
            keepLocation?: boolean;
        }

        /** For the editor, `format`, `quality`, `keepExif` and `keepLocation` seed the save dialog. */
        interface EditOptions extends OutputOptions {
        }

        interface ConvertOptions extends OutputOptions {
            /** WebP only; lossy below Android 11. */
            lossless?: boolean;
            /** Largest file size in bytes; JPEG, lossy WebP and PNG (written lossy; 3-Maple Image 3.5.0 and later), not with `quality`. */
            targetBytes?: number;
            /** Inferred from `percent`, `longEdge` or `width` / `height` when absent; default `'original'`. */
            sizeMode?: SizeMode;
            /** 1 to 1000. */
            percent?: number;
            /** 1 to 16384; smaller images are not enlarged. */
            longEdge?: number;
            /** 1 to 16384. */
            width?: number;
            /** 1 to 16384. */
            height?: number;
            /** Custom size only; false stretches to `width` x `height`. Default true. */
            keepAspectRatio?: boolean;
            /** JPEG fill of transparent pixels: an ARGB number or `'#RGB'`, `'#RRGGBB'`, `'#AARRGGBB'`; default white. */
            background?: number | string;
        }

        interface WrittenImage {
            /** Absolute path of the written file. */
            path: string;
            name: string;
            mimeType: string;
            width: number;
            height: number;
            /** Bytes. */
            size: number;
        }

        type SessionState = 'pending' | 'open' | 'closed';

        type CloseReason = 'user' | 'host' | 'replaced' | 'timeout' | 'error' | 'overflow' | 'script-exit' | string;

        interface CloseOptions {
            /** Close the viewer too; default true. */
            finish?: boolean;
        }

        interface OpenEvent {
            count: number;
        }

        interface PageEvent {
            index: number;
            path: string;
        }

        interface CloseEvent {
            reason: CloseReason;
        }

        /**
         * The event emitter returned by {@link API.view}. The script keeps running while the
         * session is open; `close` is the terminal event.
         * @see https://supermonster003.github.io/AutoJs6-Documentation/#/galleryViewSessionType
         */
        interface ViewSession {
            /** Absolute image paths in page order. */
            readonly paths: string[];
            readonly count: number;
            /** The page shown, -1 before the first `page` event. */
            readonly index: number;
            /** The path of the page shown, null before the first `page` event. */
            readonly path: string | null;
            readonly state: SessionState;
            readonly isOpen: boolean;
            readonly isClosed: boolean;
            /** Close reason, null while open. */
            readonly reason: CloseReason | null;

            /** Ends the session (`close` follows with reason `'host'`) and closes the viewer unless `finish` is false. Idempotent. */
            close(options?: CloseOptions): Promise<this>;

            /** `GalleryViewSession { count: ..., state: ... }` with the index and reason when known. */
            toString(): string;

            on(eventName: 'open', listener: (event: OpenEvent) => void): this;
            on(eventName: 'page', listener: (event: PageEvent) => void): this;
            on(eventName: 'error', listener: (error: GalleryError) => void): this;
            on(eventName: 'close', listener: (event: CloseEvent) => void): this;
            on(eventName: string, listener: (...args: any[]) => void): this;

            once(eventName: 'open', listener: (event: OpenEvent) => void): this;
            once(eventName: 'page', listener: (event: PageEvent) => void): this;
            once(eventName: 'error', listener: (error: GalleryError) => void): this;
            once(eventName: 'close', listener: (event: CloseEvent) => void): this;
            once(eventName: string, listener: (...args: any[]) => void): this;

            off(eventName: string, listener: (...args: any[]) => void): this;
            removeListener(eventName: string, listener: (...args: any[]) => void): this;
            removeAllListeners(eventName?: string): this;
            listenerCount(eventName: string): number;
        }
  }
// END GENERATED PLUGIN FAMILY TYPES

// BEGIN GENERATED CAMERA TYPES
export namespace RuntimeCamera {
    /** No deadline by default: requestPermission and the viewfinder of `capture({ui: true})` wait for the user. */
    type CallOptions = Pick<AutomationCallOptions, "signal" | "timeoutMs">;

    interface API {
        readonly CameraError: CameraErrorConstructor;
        /**
         * Whether the 3-Prism Camera plugin is installed, enabled and compatible. False in a packaged application
         * (AutoJs6 6.8.1 or later), where the other members reject with PACKAGED_APP_UNAVAILABLE.
         */
        isAvailable(callOptions?: CallOptions): Promise<boolean>;
        capabilities(callOptions?: CallOptions): Promise<Capabilities>;
        list(callOptions?: CallOptions): Promise<CameraInfo[]>;
        /** Asks for the plugin's camera permission; needs AutoJs6 in the foreground (UI_REQUIRES_FOREGROUND). */
        requestPermission(callOptions?: CallOptions): Promise<boolean>;
        /**
         * One picture. Without `ui` the plugin takes it in the background (with the camera of an open session of this
         * script when there is one); `ui: true` opens the plugin's viewfinder and answers null when the user leaves it.
         * The script recycles the image with `recycle`.
         */
        capture(options?: ModuleCaptureOptions | null, callOptions?: CallOptions): Promise<ImageHandle | null>;
        captureAsync(options?: ModuleCaptureOptions | null, callOptions?: CallOptions): Promise<ImageHandle | null>;
        /** Opens a camera session; it lasts until `close()`, the end of the execution or the plugin closes it. */
        open(options?: OpenOptions | null, callOptions?: CallOptions): Promise<CameraSession>;
        /**
         * Frees a picture of `capture` (module or session) with the camera capability alone (host 6.8.1, build 6641 or
         * later); analysis frames are recycled by the module. Idempotent: a handle recycled before answers true as well.
         * Other images reject with INVALID_ARGUMENT; free them with `images.recycle`.
         */
        recycle(image: ImageHandle): Promise<boolean>;
    }

        type ErrorCode =
            | 'PLUGIN_NOT_INSTALLED'
            | 'PLUGIN_DISABLED'
            | 'HOST_VERSION_TOO_LOW'
            | 'PERMISSION_DENIED'
            | 'CAMERA_BUSY'
            | 'CAMERA_UNAVAILABLE'
            | 'CAMERA_DISABLED'
            | 'UI_REQUIRES_FOREGROUND'
            | 'UNSUPPORTED'
            | 'INVALID_ARGUMENT'
            | 'SESSION_CLOSED'
            | 'TIMEOUT'
            | 'LIMIT_EXCEEDED'
            /** A packaged application (AutoJs6 6.8.1 or later): the camera module is only available in AutoJs6. */
            | 'PACKAGED_APP_UNAVAILABLE'
            | 'INTERNAL'
            /** callOptions.signal ended the call. */
            | 'CANCELLED';

        interface ErrorDetails {
            readonly holder: string | null;
            readonly cameraId: string | null;
            readonly limit: number | null;
            readonly reason: string | null;
        }

        /** `name` is `'CameraError'`; `toString()` yields `CameraError [CODE]: message`; `message` is not enumerable. */
        interface CameraError extends Error {
            readonly name: 'CameraError';
            readonly code: ErrorCode | string;
            readonly details: ErrorDetails;
        }

        interface CameraErrorConstructor {
            (message?: string, code?: ErrorCode | string, details?: Partial<ErrorDetails> | null): CameraError;
            new(message?: string, code?: ErrorCode | string, details?: Partial<ErrorDetails> | null): CameraError;
            readonly prototype: CameraError;
        }

        type Facing = 'back' | 'front';
        type FlashMode = 'off' | 'on' | 'auto';
        type CloseReason = 'script' | 'host' | 'pluginUi' | 'cameraDisconnected' | 'policy' | 'error' | string;

        interface Capabilities {
            readonly contractVersion: number | null;
            readonly features: string[];
            readonly engineVersion: string | null;
            readonly permissionGranted: boolean | null;
            readonly sharedMemory: boolean | null;
            readonly cameraCount: number | null;
        }

        interface CameraInfo {
            readonly id: string;
            readonly facing: Facing | string;
            readonly hasFlash: boolean;
            readonly sensorRotation: number;
            readonly zoomRange: number[];
            readonly exposureRange: number[];
            readonly exposureStep: number;
            /** `"WxH"` strings. */
            readonly analysisResolutions: string[];
            readonly captureResolutions: string[];
        }

        interface OpenOptions {
            /**
             * `facing` and `id` exclude each other. Left out (with `id` too), the plugin opens the camera chosen on its
             * settings page (the back camera unless the user changed it, host build 6641 or later); `state().facing` / `id`
             * give the camera in effect.
             */
            facing?: Facing;
            id?: string;
            /**
             * Analysis resolution `"WxH"`. Left out, the plugin takes the default of its settings page (640x480 unless the
             * user changed it); `state().resolution` and the frames give the size in effect.
             */
            resolution?: string;
            /** Target frame rate. Left out, the plugin takes the default of its settings page (the camera's own rate unless changed). */
            fps?: number;
            /** Frames turned upright, true by default. */
            upright?: boolean;
            mirror?: boolean;
            flashMode?: FlashMode;
        }

        interface AnalyzeOptions {
            resolution?: string;
            fps?: number;
            upright?: boolean;
            mirror?: boolean;
        }

        interface CaptureOptions {
            /** Also saves the picture to this path. */
            path?: string;
            quality?: number;
            flashMode?: FlashMode;
            resolution?: string;
            mirror?: boolean;
        }

        interface ModuleCaptureOptions extends CaptureOptions {
            /** Opens the plugin's viewfinder (AutoJs6 in the foreground, no session of this script open). */
            ui?: boolean;
            facing?: Facing;
            id?: string;
        }

        interface FocusOptions {
            size?: number;
            autoCancelMillis?: number;
        }

        interface FrameMeta {
            readonly seq: number;
            readonly width: number;
            readonly height: number;
            readonly rotationDegrees: number;
            readonly upright: boolean;
            readonly mirrored: boolean;
            /** Milliseconds. */
            readonly timestamp: number;
            readonly facing: Facing | string;
            /** Frames of this analysis replaced by newer ones before the script pulled them. */
            readonly dropped: number;
        }

        interface ZoomState {
            readonly ratio: number;
            readonly min: number;
            readonly max: number;
            readonly linear: number;
        }

        interface ExposureState {
            readonly index: number;
            readonly min: number;
            readonly max: number;
            readonly step: number;
        }

        interface SessionState {
            readonly open: boolean;
            readonly previewing: boolean;
            readonly analyzing: boolean;
            readonly id: string | null;
            readonly facing: Facing | string | null;
            readonly resolution: string | null;
            readonly fps: number | null;
            readonly previewMirrored: boolean | null;
            readonly torch: boolean | null;
            readonly flashMode: FlashMode | string | null;
            readonly zoom: number | null;
            readonly exposure: number | null;
            readonly frames: number | null;
            readonly dropped: number;
            readonly holder: string | null;
        }

        /**
         * The image is valid only until the callback (or the Promise it returns) settles: the facade recycles it then (D11).
         * A callback that returns a Promise holds the next frame back until it settles; frames that arrive meanwhile replace
         * each other and count in `dropped`. Keep a picture with `images.copy` before returning.
         */
        type FrameCallback = (this: CameraSession, image: ImageHandle, meta: FrameMeta) => unknown;

        interface CameraSession {
            readonly holder: string | null;
            /** Frames dropped in the current analysis, or in the last one after it stopped. */
            readonly dropped: number;
            /** The close reason, null while open. */
            readonly reason: CloseReason | null;
            isClosed(): boolean;
            /** Starts the analysis (an analysis already running stops first) and pulls frames until stopAnalysis or close. */
            analyze(callback?: FrameCallback | null, options?: AnalyzeOptions | null): Promise<this>;
            analyze(options?: AnalyzeOptions | null): Promise<this>;
            stopAnalysis(): Promise<this>;
            /** Rejects with UNSUPPORTED: a JS runtime has no preview view. */
            preview(...args: unknown[]): Promise<never>;
            stopPreview(): Promise<never>;
            capture(options?: CaptureOptions | null): Promise<ImageHandle | null>;
            captureAsync(options?: CaptureOptions | null): Promise<ImageHandle | null>;
            torch(on: boolean): Promise<this>;
            flashMode(mode: FlashMode): Promise<this>;
            zoom(ratio: number): Promise<this>;
            zoomLinear(linear: number): Promise<this>;
            exposure(index: number): Promise<this>;
            zoomState(): Promise<ZoomState>;
            exposureState(): Promise<ExposureState>;
            /** x and y in 0..1 of the analysis frame. */
            focusAt(x: number, y: number, options?: FocusOptions | null): Promise<boolean>;
            state(): Promise<SessionState>;
            /** Ends the session (reason `script`); idempotent. */
            close(): Promise<void>;
            /** Listeners run on this runtime's JS thread; the image of `frame` is valid only while the listener runs. */
            on(event: 'frame', listener: (this: CameraSession, image: ImageHandle, meta: FrameMeta) => void): this;
            on(event: 'dropped', listener: (this: CameraSession, total: number, lastSeq: number) => void): this;
            on(event: 'error', listener: (this: CameraSession, error: CameraError) => void): this;
            /** `pluginUi`: the plugin's viewfinder took the camera; the execution ends after the close listeners ran (Q7). */
            on(event: 'close', listener: (this: CameraSession, reason: CloseReason) => void): this;
            on(event: string, listener: (...args: any[]) => void): this;
            addListener(event: string, listener: (...args: any[]) => void): this;
            once(event: 'close', listener: (this: CameraSession, reason: CloseReason) => void): this;
            once(event: string, listener: (...args: any[]) => void): this;
            /** Without a listener, removes every listener of the event. */
            off(event: string, listener?: (...args: any[]) => void): this;
            removeListener(event: string, listener?: (...args: any[]) => void): this;
            removeAllListeners(event?: string): this;
            listenerCount(event: string): number;
            toString(): string;
        }
  }
// END GENERATED CAMERA TYPES

// BEGIN GENERATED MEDIA STUDIO TYPES
export namespace RuntimeVideo {
    interface API {
        readonly MediaStudioError: MediaStudioErrorConstructor;
        /**
         * Whether the 3-Slate Studio plugin is installed, enabled and compatible. False in a packaged application (AutoJs6
         * 6.8.1 or later), where version, tasks, the processing methods and subtitles reject with PACKAGED_APP_UNAVAILABLE and
         * record still works.
         */
        isAvailable(): Promise<boolean>;
        /** The plugin's version, contract version and the operations it runs. */
        version(): Promise<VersionInfo>;
        /** The tasks of this script (video and audio). */
        tasks(): Promise<TaskInfo[]>;
        /** Cancels every unfinished task of this script and answers how many; 0 in a packaged application. */
        cancelAll(): Promise<number>;
        /**
         * Starts a screen recording (by AutoJs6, no plugin needed) and answers its handle; one per script
         * (LIMIT_EXCEEDED). Without a path the file goes to `Movies/AutoJs6/screen-<yyyyMMdd-HHmmss>.mp4`; an explicit path is
         * absolute, ends with `.mp4` and does not exist. A cancelled or failed recording leaves no file; the execution end
         * saves a recording that is still running.
         */
        record(path?: string | null, options?: RecordOptions | null): Promise<ScreenRecording>;
        record(options: RecordOptions | null, path?: string | null): Promise<ScreenRecording>;

        probe(src: string): Promise<MediaInfo>;
        probeAsync(src: string): Promise<MediaInfo>;
        /** Give at least one of start, end or duration. */
        trim(src: string, options: TrimOptions, output?: Output): Promise<ProcessResult>;
        trim(src: string, output: Output, options: TrimOptions): Promise<ProcessResult>;
        trimAsync(src: string, options: TrimOptions, output?: Output): Promise<ProcessResult>;
        trimAsync(src: string, output: Output, options: TrimOptions): Promise<ProcessResult>;
        concat(sources: string[], options?: ConcatOptions | null, output?: Output): Promise<ProcessResult>;
        concat(sources: string[], output: Output, options?: ConcatOptions | null): Promise<ProcessResult>;
        concatAsync(sources: string[], options?: ConcatOptions | null, output?: Output): Promise<ProcessResult>;
        concatAsync(sources: string[], output: Output, options?: ConcatOptions | null): Promise<ProcessResult>;
        /** factor 0.25 - 8. */
        speed(src: string, options: SpeedOptions, output?: Output): Promise<ProcessResult>;
        speed(src: string, output: Output, options: SpeedOptions): Promise<ProcessResult>;
        speedAsync(src: string, options: SpeedOptions, output?: Output): Promise<ProcessResult>;
        speedAsync(src: string, output: Output, options: SpeedOptions): Promise<ProcessResult>;
        /** Crop, rotate, flip, then scale; give at least one of size, scale, rotate, crop or flip. */
        transform(src: string, options: TransformOptions, output?: Output): Promise<ProcessResult>;
        transform(src: string, output: Output, options: TransformOptions): Promise<ProcessResult>;
        transformAsync(src: string, options: TransformOptions, output?: Output): Promise<ProcessResult>;
        transformAsync(src: string, output: Output, options: TransformOptions): Promise<ProcessResult>;
        /** 1 - 64 text and image overlays. */
        overlay(src: string, overlays: Overlay[], output?: Output, options?: OverlayOptions | null): Promise<ProcessResult>;
        overlay(src: string, overlays: Overlay[], options: OverlayOptions | null, output?: Output): Promise<ProcessResult>;
        overlayAsync(src: string, overlays: Overlay[], output?: Output, options?: OverlayOptions | null): Promise<ProcessResult>;
        overlayAsync(src: string, overlays: Overlay[], options: OverlayOptions | null, output?: Output): Promise<ProcessResult>;
        /** Answers the paths of the extracted frames (at most 1000); the output is a folder. */
        frames(src: string, options: FramesOptions, outputDir?: Output): Promise<string[]>;
        frames(src: string, outputDir: Output, options: FramesOptions): Promise<string[]>;
        framesAsync(src: string, options: FramesOptions, outputDir?: Output): Promise<string[]>;
        framesAsync(src: string, outputDir: Output, options: FramesOptions): Promise<string[]>;
        /** One frame at `at` milliseconds; no output path. The script recycles the image. */
        frame(src: string, at: number, options?: FrameOptions | null): Promise<ImageHandle>;
        frameAsync(src: string, at: number, options?: FrameOptions | null): Promise<ImageHandle>;
        /** One thumbnail file, by default JPEG, 320 px wide, a third into the video. */
        thumbnail(src: string, options?: ThumbnailOptions | null, output?: Output): Promise<ProcessResult>;
        thumbnail(src: string, output: Output, options?: ThumbnailOptions | null): Promise<ProcessResult>;
        thumbnailAsync(src: string, options?: ThumbnailOptions | null, output?: Output): Promise<ProcessResult>;
        thumbnailAsync(src: string, output: Output, options?: ThumbnailOptions | null): Promise<ProcessResult>;
        /** Default 10 fps, 480 px wide, at most 600 frames. */
        toGif(src: string, options?: GifOptions | null, output?: Output): Promise<ProcessResult>;
        toGif(src: string, output: Output, options?: GifOptions | null): Promise<ProcessResult>;
        toGifAsync(src: string, options?: GifOptions | null, output?: Output): Promise<ProcessResult>;
        toGifAsync(src: string, output: Output, options?: GifOptions | null): Promise<ProcessResult>;
        extractAudio(src: string, options?: ExtractAudioOptions | null, output?: Output): Promise<ProcessResult>;
        extractAudio(src: string, output: Output, options?: ExtractAudioOptions | null): Promise<ProcessResult>;
        extractAudioAsync(src: string, options?: ExtractAudioOptions | null, output?: Output): Promise<ProcessResult>;
        extractAudioAsync(src: string, output: Output, options?: ExtractAudioOptions | null): Promise<ProcessResult>;
        removeAudio(src: string, output?: Output, options?: ProcessOptions | null): Promise<ProcessResult>;
        removeAudio(src: string, options: ProcessOptions | null, output?: Output): Promise<ProcessResult>;
        removeAudioAsync(src: string, output?: Output, options?: ProcessOptions | null): Promise<ProcessResult>;
        removeAudioAsync(src: string, options: ProcessOptions | null, output?: Output): Promise<ProcessResult>;
        transcode(src: string, options?: TranscodeOptions | null, output?: Output): Promise<ProcessResult>;
        transcode(src: string, output: Output, options?: TranscodeOptions | null): Promise<ProcessResult>;
        transcodeAsync(src: string, options?: TranscodeOptions | null, output?: Output): Promise<ProcessResult>;
        transcodeAsync(src: string, output: Output, options?: TranscodeOptions | null): Promise<ProcessResult>;
        /** Multi-track composition of a timeline (at most 8 video and 16 audio tracks, 256 clips; times in milliseconds). */
        compose(timeline: Timeline, output?: Output, options?: ComposeOptions | null): Promise<ProcessResult>;
        compose(timeline: Timeline, options: ComposeOptions | null, output?: Output): Promise<ProcessResult>;
        composeAsync(timeline: Timeline, output?: Output, options?: ComposeOptions | null): Promise<ProcessResult>;
        composeAsync(timeline: Timeline, options: ComposeOptions | null, output?: Output): Promise<ProcessResult>;
        /** `subtitles` is an SRT / ASS file path or an array of cues; the style also takes codec / bitRate and onProgress. */
        burnSubtitles(src: string, subtitles: string | SubtitleCue[], style?: SubtitleStyle | null, output?: Output): Promise<ProcessResult>;
        burnSubtitles(src: string, subtitles: string | SubtitleCue[], output: Output, style?: SubtitleStyle | null): Promise<ProcessResult>;
        burnSubtitlesAsync(src: string, subtitles: string | SubtitleCue[], style?: SubtitleStyle | null, output?: Output): Promise<ProcessResult>;
        burnSubtitlesAsync(src: string, subtitles: string | SubtitleCue[], output: Output, style?: SubtitleStyle | null): Promise<ProcessResult>;
        readonly subtitles: Subtitles;
    }

        interface Subtitles {
            /** Reads an SRT / ASS file into cues (plain text). */
            parse(path: string): Promise<SubtitleCue[]>;
            parseAsync(path: string): Promise<SubtitleCue[]>;
            /** Writes cues; the third argument is the format or options, the format follows the extension when omitted. */
            write(path: string, cues: SubtitleCue[], format?: SubtitleFormat | SubtitleWriteOptions | null): Promise<ProcessResult>;
            writeAsync(path: string, cues: SubtitleCue[], format?: SubtitleFormat | SubtitleWriteOptions | null): Promise<ProcessResult>;
        }

        /** A path, or null (or omitted) for the default output (3-Slate Studio D14). */
        type Output = string | null;

        type ErrorCode =
            | 'PLUGIN_UNAVAILABLE'
            | 'PLUGIN_DISABLED'
            | 'PLUGIN_INCOMPATIBLE'
            | 'INVALID_OPTIONS'
            | 'LIMIT_EXCEEDED'
            | 'TASK_LIMIT'
            | 'UNSUPPORTED_FORMAT'
            | 'CODEC_ERROR'
            | 'IO_ERROR'
            | 'STORAGE_PERMISSION_DENIED'
            | 'TASK_CANCELLED'
            | 'TASK_NOT_FOUND'
            | 'LIBRARY_MISSING'
            | 'PERMISSION_DENIED'
            /** A packaged application (AutoJs6 6.8.1 or later): processing is only available in AutoJs6. */
            | 'PACKAGED_APP_UNAVAILABLE'
            | 'INTERNAL_ERROR';

        /** `name` is `'MediaStudioError'`; `toString()` yields `MediaStudioError [CODE, task N]: message`; `message` is not enumerable. */
        interface MediaStudioError extends Error {
            readonly name: 'MediaStudioError';
            readonly code: ErrorCode | string;
            /** The plugin task, null when the call failed before a task started. */
            readonly taskId: number | null;
            /** A request the host refused for a capability (project.json or a Bun grant). */
            readonly capability?: string;
            readonly missingCapabilities?: string[];
        }

        interface MediaStudioErrorConstructor {
            (message?: string, code?: ErrorCode | string, taskId?: number | null): MediaStudioError;
            new(message?: string, code?: ErrorCode | string, taskId?: number | null): MediaStudioError;
            readonly prototype: MediaStudioError;
        }

        type Stage = 'queued' | 'probing' | 'decoding' | 'encoding' | 'muxing' | 'writing' | string;

        interface Progress {
            /** 0 - 100, never decreasing. */
            readonly percent: number;
            readonly stage: Stage;
            /** -1 when unknown. */
            readonly etaMillis: number;
            readonly taskId: number;
        }

        /**
         * Options of a processing call. `onProgress` runs on this runtime's JS thread; when it throws (or its Promise
         * rejects) it receives no more progress and the call rejects with that error, unless the task failed. The host
         * drops intermediate progress when more than 16 events are pending.
         */
        interface ProcessOptions {
            onProgress?: (progress: Progress) => unknown;
        }

        type VideoCodec = 'h264' | 'h265';

        interface VideoEncodingOptions extends ProcessOptions {
            /** Default h264; h265 needs an H.265 encoder (else UNSUPPORTED_FORMAT). */
            codec?: VideoCodec;
            /** Integer 100000 - 200000000 bps. Default: estimated from the size and frame rate. */
            bitRate?: number;
        }

        type AudioFormat = 'm4a' | 'wav' | 'flac' | 'ogg';

        /** ogg (Opus) takes 8000, 12000, 16000, 24000 or 48000. */
        type SampleRate = 8000 | 11025 | 12000 | 16000 | 22050 | 24000 | 32000 | 44100 | 48000;

        interface AudioOutputOptions extends ProcessOptions {
            /** Default: the output extension, else m4a. */
            format?: AudioFormat;
            /** Integer 8000 - 512000 bps. Not with flac / wav. */
            bitRate?: number;
            sampleRate?: SampleRate;
            channels?: 1 | 2;
        }

        type Fit = 'contain' | 'cover' | 'stretch';
        type Flip = 'none' | 'horizontal' | 'vertical' | 'both';
        type Anchor = 'center' | 'top-left' | 'top' | 'top-right' | 'left' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right';
        type ImageFormat = 'png' | 'jpg' | 'jpeg';
        /** `#RGB`, `#RRGGBB`, `#AARRGGBB`, a color name or an ARGB integer. */
        type Color = string | number;

        interface VersionInfo {
            readonly packageName: string;
            readonly versionName: string;
            readonly versionCode: number;
            readonly contractVersion: number;
            readonly ops: string[];
        }

        interface TaskInfo {
            readonly taskId: number;
            readonly op: string;
            readonly state: 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';
            readonly percent: number;
            readonly stage: Stage;
            readonly output?: string;
            /** `script` or `studio`. */
            readonly origin: string;
            /** Epoch milliseconds. */
            readonly submittedAt: number;
        }

        /** Audio outputs carry sampleRate / channels, video and image outputs width / height. */
        interface ProcessResult {
            readonly path: string;
            readonly durationMillis?: number;
            readonly width?: number;
            readonly height?: number;
            readonly sizeBytes: number;
            readonly mime?: string;
            readonly codec?: string;
            readonly sampleRate?: number;
            readonly channels?: number;
            /** OUTPUT_LARGE, DURATION_LONG, encoder or transition fallbacks, the scaling of a mix. */
            readonly warnings: string[];
            readonly taskId: number;
        }

        interface TrackInfo {
            readonly mime: string;
            readonly codec: string;
            readonly width?: number;
            readonly height?: number;
            readonly sampleRate?: number;
            readonly channels?: number;
            readonly bitRate?: number;
            readonly language?: string;
            readonly frameRate?: number;
            readonly durationMillis?: number;
        }

        /** Video keys only with a video track, audio keys only with an audio track. */
        interface MediaInfo {
            readonly path: string;
            readonly durationMillis: number;
            readonly sizeBytes: number;
            readonly mime?: string;
            readonly hasVideo: boolean;
            readonly hasAudio: boolean;
            readonly codec?: string;
            readonly bitRate?: number;
            readonly width?: number;
            readonly height?: number;
            readonly rotation?: number;
            readonly frameRate?: number;
            readonly videoCodec?: string;
            readonly audioCodec?: string;
            readonly sampleRate?: number;
            readonly channels?: number;
            readonly language?: string;
            readonly tracks: TrackInfo[];
        }

        interface TrimOptions extends ProcessOptions {
            /** Integer milliseconds. Default 0. */
            start?: number;
            /** Excludes duration. */
            end?: number;
            /** Excludes end. */
            duration?: number;
        }

        interface ConcatOptions extends VideoEncodingOptions {
            /** Integer 16 - 8192 px. */
            width?: number;
            height?: number;
            /** Default contain. */
            fit?: Fit;
        }

        interface SpeedOptions extends VideoEncodingOptions {
            /** 0.25 - 8. */
            factor: number;
            /** Default true. */
            keepPitch?: boolean;
        }

        interface TransformCrop {
            /** Default 0. */
            x?: number;
            /** Default 0. */
            y?: number;
            /** At least 16 px. */
            width: number;
            height: number;
        }

        interface TransformOptions extends VideoEncodingOptions {
            /** Integer 16 - 8192 px; width / height exclude scale. */
            width?: number;
            height?: number;
            /** Greater than 0, at most 8. */
            scale?: number;
            /** Degrees clockwise, a multiple of 90. */
            rotate?: number;
            crop?: TransformCrop | null;
            /** Default none. */
            flip?: Flip;
            /** Default contain. */
            fit?: Fit;
        }

        interface TranscodeAudio {
            /** Integer 8000 - 512000 bps. */
            bitRate?: number;
            sampleRate?: SampleRate;
            channels?: 1 | 2;
        }

        interface TranscodeOptions extends VideoEncodingOptions {
            width?: number;
            height?: number;
            fit?: Fit;
            /** 1 - 120 fps. */
            frameRate?: number;
            audio?: TranscodeAudio | null;
        }

        type ExtractAudioOptions = AudioOutputOptions;
        type OverlayOptions = VideoEncodingOptions;
        type ComposeOptions = VideoEncodingOptions;

        interface OverlayPlacement {
            /** Pixels or a percentage string such as `"50%"`. Default "50%". */
            x?: number | string;
            y?: number | string;
            /** Default center. */
            anchor?: Anchor;
            /** Milliseconds. Default 0. */
            from?: number;
            /** Milliseconds. Default: the end. */
            to?: number;
            /** 0 - 1. Default 1. */
            alpha?: number;
        }

        interface TextStyle {
            /** `sans-serif` (default), `serif`, `monospace` or an absolute font file path. */
            font?: string;
            fontSize?: number;
            bold?: boolean;
            italic?: boolean;
            /** Default "#FFFFFF". */
            color?: Color;
            stroke?: Color;
            strokeWidth?: number;
            shadow?: Color;
            shadowRadius?: number;
            shadowDx?: number;
            shadowDy?: number;
        }

        interface TextOverlay extends TextStyle, OverlayPlacement {
            type: 'text';
            /** 1 - 1000 characters. */
            text: string;
            /** Default center. */
            align?: 'left' | 'center' | 'right';
        }

        interface ImageOverlay extends OverlayPlacement {
            type: 'image';
            /** Absolute path of an image. */
            src: string;
            /** Excludes width / height. */
            scale?: number;
            /** Pixels or a percentage of the frame. */
            width?: number | string;
            height?: number | string;
        }

        type Overlay = TextOverlay | ImageOverlay;

        interface ImageEncodingOptions extends ProcessOptions {
            format?: ImageFormat;
            /** Integer 1 - 100, only with jpg / jpeg. */
            quality?: number;
            /** Integer 16 - 8192 px; the height follows the aspect ratio. */
            width?: number;
        }

        interface FramesOptions extends ImageEncodingOptions {
            /** One of at, times, or every / count (with start / end). */
            at?: number;
            /** Up to 1000 times. */
            times?: number[];
            every?: number;
            /** Integer 1 - 1000. */
            count?: number;
            start?: number;
            end?: number;
        }

        type FrameOptions = ImageEncodingOptions;

        interface ThumbnailOptions extends ImageEncodingOptions {
            /** Default: a third of the duration. */
            at?: number;
        }

        interface GifOptions extends ProcessOptions {
            start?: number;
            end?: number;
            /** Integer 1 - 50. Default 10. */
            fps?: number;
            /** Default 480. */
            width?: number;
            /** true (default) forever, false once, or a loop count 0 - 65535. */
            loop?: boolean | number;
            /** Floyd-Steinberg dithering. Default false. */
            dither?: boolean;
        }

        type SubtitleFormat = 'srt' | 'ass';

        interface SubtitleWriteOptions extends ProcessOptions {
            format: SubtitleFormat;
        }

        interface SubtitleCue {
            /** Milliseconds. */
            start: number;
            end: number;
            text: string;
        }

        /** The style of burnSubtitles (with codec / bitRate) and of a timeline's subtitles (without). */
        interface SubtitleStyle extends TextStyle, VideoEncodingOptions {
            /** A box behind each line. */
            background?: Color;
            /** Default bottom. */
            align?: Anchor;
            /** Pixels or a percentage "0%" - "50%". Default "5%". */
            marginV?: number | string;
            marginH?: number | string;
        }

        type TransitionType = 'cut' | 'fade' | 'dissolve' | 'slide' | 'wipe' | 'zoom' | 'blur';

        interface TimelineTransition {
            type: TransitionType;
            /** 100 - 3000 ms. Default 500. */
            duration?: number;
            /** Only for slide and wipe. Default left. */
            direction?: 'left' | 'right' | 'up' | 'down';
        }

        interface TimelineTransform {
            scale?: number;
            rotate?: number;
            crop?: TransformCrop | null;
            flip?: Flip;
            fit?: Fit;
        }

        interface TimelineClip {
            /** Absolute path. */
            src: string;
            /** Source time, ms. */
            start?: number;
            end?: number;
            /** Timeline time, ms; default right after the previous clip. */
            at?: number;
            /** Linear 0 - 16. Default 1. */
            volume?: number;
        }

        interface TimelineVideoClip extends TimelineClip {
            speed?: number;
            transform?: TimelineTransform | null;
            transition?: TimelineTransition | null;
        }

        interface TimelineAudioClip extends TimelineClip {
            fadeIn?: number;
            fadeOut?: number;
        }

        interface Timeline {
            width?: number;
            height?: number;
            /** Integer 1 - 120. Default 30. */
            frameRate?: number;
            background?: Color;
            video?: {clips: TimelineVideoClip[]}[];
            audio?: {clips: TimelineAudioClip[]}[];
            overlays?: Overlay[];
            /** A file (src) or cues, and a style without codec / bitRate. */
            subtitles?: {src?: string, cues?: SubtitleCue[], style?: Omit<SubtitleStyle, 'codec' | 'bitRate' | 'onProgress'> | null} | null;
        }

        /** `"none"` / false / null (default), `"mic"` / `"microphone"` / true, `"playback"`, `"mixed"` or a track object. */
        type RecordAudio = boolean | null | 'none' | 'mic' | 'microphone' | 'playback' | 'mixed' | AudioTrack;

        interface AudioTrack {
            /** Default microphone. */
            source?: 'mic' | 'microphone' | 'playback' | 'mixed';
            /** 8000 - 192000 Hz. Default 48000. */
            sampleRate?: number;
            /** Default 1 for the microphone, 2 for playback / mixed. */
            channels?: 1 | 2;
            /** 16000 - 320000 bps. Default 128000 for the microphone, 192000 for playback / mixed. */
            bitRate?: number;
        }

        interface AudioTrackInfo {
            readonly source: 'microphone' | 'playback' | 'mixed';
            readonly sampleRate: number;
            readonly channels: number;
            readonly bitRate: number;
        }

        interface RecordOptions {
            audio?: RecordAudio;
            /**
             * Width and height go together (2 - 8192, even); the default is the capture size fitted to the H.264
             * encoders of the device (aligned down, scaled down within their limits).
             */
            width?: number;
            height?: number;
            /** 1 - 120. Default 30. */
            frameRate?: number;
            /** Default 8000000. */
            bitRate?: number;
            /** Milliseconds, 0 (default) for no limit, at most 24 hours. */
            maxDuration?: number;
            /** Runs once on this runtime's JS thread after the recording ended; the script stays alive until then. */
            onStop?: (info: RecordStopInfo<ScreenRecordResult>) => unknown;
        }

        type RecordingState = 'idle' | 'recording' | 'stopped' | 'cancelled' | 'failed';

        interface RecordingStatus {
            readonly id: string;
            readonly state: RecordingState;
            readonly path: string;
            readonly audio: AudioTrackInfo | null;
            readonly elapsedMillis: number;
            readonly maxDurationMillis: number;
            readonly error: string | null;
        }

        interface ScreenRecordingStatus extends RecordingStatus {
            readonly width: number;
            readonly height: number;
            readonly frameRate: number;
            readonly bitRate: number;
        }

        interface RecordResult {
            readonly id: string;
            readonly path: string;
            /** `stopped`, `max-duration`, `max-size` or `notification-stop`. */
            readonly reason: string;
            readonly sizeBytes: number;
            readonly durationMillis: number;
            readonly mime: string;
            readonly audio: AudioTrackInfo | null;
        }

        interface ScreenRecordResult extends RecordResult {
            readonly width: number;
            readonly height: number;
            readonly frameRate: number;
            readonly bitRate: number;
            readonly videoCodec: string;
            readonly audioCodec: string | null;
        }

        /** The result, or `{id, path, reason: 'recorder-error', error}` when the recording failed. */
        type RecordStopInfo<R extends RecordResult = RecordResult> = R | {readonly id: string, readonly path: string, readonly reason: string, readonly error: string | null};

        interface Recording<R extends RecordResult = RecordResult, S extends RecordingStatus = RecordingStatus> {
            readonly id: string;
            readonly path: string;
            /** Stops and saves the recording. */
            stop(): Promise<R>;
            /** Stops and deletes the file; answers whether a running recording was cancelled. */
            cancel(): Promise<boolean>;
            status(): Promise<S>;
        }

        interface ScreenRecording extends Recording<ScreenRecordResult, ScreenRecordingStatus> {
            /** The current screen frame of the recording; the script recycles the image. */
            capture(): Promise<ImageHandle>;
        }
  }

export namespace RuntimeAudio {
    interface API {
        readonly MediaStudioError: RuntimeVideo.MediaStudioErrorConstructor;
        /**
         * False in a packaged application (AutoJs6 6.8.1 or later), where version, tasks and the processing methods reject
         * with PACKAGED_APP_UNAVAILABLE and record still works.
         */
        isAvailable(): Promise<boolean>;
        version(): Promise<RuntimeVideo.VersionInfo>;
        /** The tasks of this script (video and audio). */
        tasks(): Promise<RuntimeVideo.TaskInfo[]>;
        /** 0 in a packaged application. */
        cancelAll(): Promise<number>;
        /**
         * Starts a sound recording (by AutoJs6, no plugin needed) and answers its handle: `microphone` (default),
         * `playback` (sound of other apps, Android 10+) or `mixed`; the last two need the screen capture session of
         * `images.requestScreenCapture` (else PERMISSION_DENIED). Without a path the file goes to
         * `Music/AutoJs6/audio-<yyyyMMdd-HHmmss>.<m4a|wav>`; an explicit path is absolute, ends with `.m4a` or `.wav` and
         * does not exist (unless `overwrite`). A cancelled or failed recording leaves no file; the execution end saves a
         * recording that is still running.
         */
        record(path?: string | null, options?: RecordOptions | null): Promise<AudioRecording>;
        record(options: RecordOptions | null, path?: string | null): Promise<AudioRecording>;

        /** Media information of a file with an audio track (else UNSUPPORTED_FORMAT). */
        probe(src: string): Promise<RuntimeVideo.MediaInfo>;
        probeAsync(src: string): Promise<RuntimeVideo.MediaInfo>;
        /** Give at least one of start, end or duration. */
        trim(src: string, options: TrimOptions, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        trim(src: string, output: RuntimeVideo.Output, options: TrimOptions): Promise<RuntimeVideo.ProcessResult>;
        trimAsync(src: string, options: TrimOptions, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        trimAsync(src: string, output: RuntimeVideo.Output, options: TrimOptions): Promise<RuntimeVideo.ProcessResult>;
        concat(sources: string[], output?: RuntimeVideo.Output, options?: ConcatOptions | null): Promise<RuntimeVideo.ProcessResult>;
        concat(sources: string[], options: ConcatOptions | null, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        concatAsync(sources: string[], output?: RuntimeVideo.Output, options?: ConcatOptions | null): Promise<RuntimeVideo.ProcessResult>;
        concatAsync(sources: string[], options: ConcatOptions | null, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        /** 2 - 16 inputs; when the sum would clip, the mix is scaled down to -1 dBFS and `warnings` report it. */
        mix(inputs: (string | MixInput)[], output?: RuntimeVideo.Output, options?: MixOptions | null): Promise<RuntimeVideo.ProcessResult>;
        mix(inputs: (string | MixInput)[], options: MixOptions | null, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        mixAsync(inputs: (string | MixInput)[], output?: RuntimeVideo.Output, options?: MixOptions | null): Promise<RuntimeVideo.ProcessResult>;
        mixAsync(inputs: (string | MixInput)[], options: MixOptions | null, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        /** Give at least one of gain, normalize, fadeIn or fadeOut. */
        volume(src: string, options: VolumeOptions, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        volume(src: string, output: RuntimeVideo.Output, options: VolumeOptions): Promise<RuntimeVideo.ProcessResult>;
        volumeAsync(src: string, options: VolumeOptions, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        volumeAsync(src: string, output: RuntimeVideo.Output, options: VolumeOptions): Promise<RuntimeVideo.ProcessResult>;
        /** To m4a, wav, flac or ogg; `format` may be left out when the output path ends with one of these extensions. */
        convert(src: string, options: ConvertOptions, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        convert(src: string, output: string, options?: Partial<ConvertOptions> | null): Promise<RuntimeVideo.ProcessResult>;
        convertAsync(src: string, options: ConvertOptions, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        convertAsync(src: string, output: string, options?: Partial<ConvertOptions> | null): Promise<RuntimeVideo.ProcessResult>;
        /** factor 0.25 - 8, keeping the pitch by default. */
        speed(src: string, options: SpeedOptions, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        speed(src: string, output: RuntimeVideo.Output, options: SpeedOptions): Promise<RuntimeVideo.ProcessResult>;
        speedAsync(src: string, options: SpeedOptions, output?: RuntimeVideo.Output): Promise<RuntimeVideo.ProcessResult>;
        speedAsync(src: string, output: RuntimeVideo.Output, options: SpeedOptions): Promise<RuntimeVideo.ProcessResult>;
    }

        interface TrimOptions extends RuntimeVideo.AudioOutputOptions {
            /** Integer milliseconds. Default 0. */
            start?: number;
            /** Excludes duration. */
            end?: number;
            /** Excludes end. */
            duration?: number;
        }

        type ConcatOptions = RuntimeVideo.AudioOutputOptions;
        /** Only the audio output keys; the settings of each input go into `inputs`. */
        type MixOptions = RuntimeVideo.AudioOutputOptions;

        interface MixInput {
            /** Path of an audio or video file. */
            src: string;
            /** Linear 0 - 16. Default 1. */
            volume?: number;
            /** Where the input starts in the mix, milliseconds. Default 0. */
            at?: number;
        }

        interface VolumeOptions extends RuntimeVideo.AudioOutputOptions {
            /** Linear 0 - 16 (0.5 is about -6 dB). Excludes normalize. */
            gain?: number;
            /** true (peak to -1 dBFS) or a target -60 - 0 dBFS. Excludes gain. */
            normalize?: boolean | number;
            /** Milliseconds. Default 0. */
            fadeIn?: number;
            fadeOut?: number;
        }

        interface ConvertOptions extends RuntimeVideo.AudioOutputOptions {
            format: RuntimeVideo.AudioFormat;
        }

        interface SpeedOptions extends RuntimeVideo.AudioOutputOptions {
            /** 0.25 - 8. */
            factor: number;
            /** Default true. */
            keepPitch?: boolean;
        }

        interface RecordOptions {
            /** Default microphone. */
            source?: 'mic' | 'microphone' | 'playback' | 'mixed';
            /** Default: the extension of the path, else m4a. */
            format?: 'm4a' | 'wav';
            /** 8000 - 192000 Hz. Default 48000. */
            sampleRate?: number;
            /** Default 1 for the microphone, 2 for playback / mixed. */
            channels?: 1 | 2;
            /** 16000 - 320000 bps (m4a). Default 128000 for the microphone, 192000 for playback / mixed. */
            bitRate?: number;
            /** Milliseconds, 0 (default) for no limit, at most 24 hours. */
            maxDuration?: number;
            /** Replace an existing file at the path. Default false. */
            overwrite?: boolean;
            /** Runs once on this runtime's JS thread after the recording ended; the script stays alive until then. */
            onStop?: (info: RuntimeVideo.RecordStopInfo<AudioRecordResult>) => unknown;
        }

        interface AudioRecordingStatus extends RuntimeVideo.RecordingStatus {
            readonly format: 'm4a' | 'wav';
            /** The time recorded so far, ms. */
            readonly recordedMillis: number;
        }

        interface AudioRecordResult extends RuntimeVideo.RecordResult {
            readonly format: 'm4a' | 'wav';
            /** The wall time from start to stop, ms. */
            readonly elapsedMillis: number;
        }

        type AudioRecording = RuntimeVideo.Recording<AudioRecordResult, AudioRecordingStatus>;
  }
// END GENERATED MEDIA STUDIO TYPES

// BEGIN GENERATED PDF TYPES
export namespace RuntimePdf {
    /** A call in progress: `cancel()` (or an abort of `options.signal`) answers true when it stopped a running call, which then rejects with CANCELLED. */
    type PdfPromise<T> = Promise<T> & { cancel(): boolean };

    /** `'1-3,5,8-'`, a page number (from 1) or a list of both. */
    type PageRange = string | number | Array<number | string>;

    /** `verifying`: `compress` checks the written file; `ocr`: `text` and `makeSearchable` recognize pages. */
    type ProgressStage = 'opening' | 'processing' | 'writing' | 'verifying' | 'ocr' | string;

    interface Progress {
        readonly opId: number;
        readonly percent: number;
        readonly stage: ProgressStage;
        readonly current: number;
        readonly total: number;
    }

    /** `AbortController#signal` or `AbortSignal.timeout(ms)`. */
    interface AbortSignalLike {
        readonly aborted: boolean;
        readonly reason?: unknown;
        addEventListener(type: 'abort', listener: () => void, options?: { once?: boolean }): void;
        removeEventListener(type: 'abort', listener: () => void): void;
    }

    /**
     * A throwing or rejecting `onProgress` cancels the call, which rejects with that error. An abort of `signal` is the
     * call's `cancel()`, and a signal aborted already rejects at once: both reject with CANCELLED whose `cause` is the
     * abort's reason. `timeoutMs` is `signal: AbortSignal.timeout(timeoutMs)` beside `signal`: whichever comes first
     * cancels the call, and an expired timeout rejects with CANCELLED whose `cause` is the TimeoutError DOMException of
     * `AbortSignal.timeout`. Both apply until the call settles (for `open` and `view`, until the document or the viewer is
     * ready); the methods of a viewer session leave both alone.
     */
    interface ProgressOptions {
        onProgress?: ((progress: Progress) => unknown) | null;
        signal?: AbortSignalLike | null;
        /** Milliseconds, more than 0 and at most 2147483647; a fraction rounds up. */
        timeoutMs?: number | null;
    }

    interface PasswordOptions extends ProgressOptions {
        password?: string;
    }

    /** The codes of the 3-Paper PDF contract (appendix C.3); a call without a declared capability rejects with ERR_AUTOJS6_CAPABILITY_NOT_DECLARED. */
    type ErrorCode =
        | 'PLUGIN_UNAVAILABLE'
        | 'PLUGIN_DISABLED'
        | 'PLUGIN_INCOMPATIBLE'
        | 'INVALID_ARGUMENT'
        | 'FILE_NOT_FOUND'
        | 'INVALID_PDF'
        | 'PASSWORD_REQUIRED'
        | 'WRONG_PASSWORD'
        | 'PERMISSION_DENIED'
        | 'PAGE_OUT_OF_RANGE'
        | 'LIMIT_EXCEEDED'
        | 'SESSION_CLOSED'
        | 'UI_REQUIRES_FOREGROUND'
        | 'OCR_UNAVAILABLE'
        | 'STORAGE_PERMISSION_DENIED'
        | 'CANCELLED'
        | 'TIMEOUT'
        | 'UNSUPPORTED'
        | 'IO_ERROR'
        | 'INTERNAL';

    /** `name` is `'PdfError'`; `toString()` yields `PdfError [CODE]: message`; only `code` is enumerable. */
    interface PdfError extends Error {
        readonly name: 'PdfError';
        readonly code: ErrorCode | string;
        readonly cause?: unknown;
    }

    interface PdfErrorConstructor {
        (message?: string, code?: ErrorCode | string, cause?: unknown): PdfError;
        new(message?: string, code?: ErrorCode | string, cause?: unknown): PdfError;
        readonly prototype: PdfError;
    }

    interface PageInfo {
        readonly width: number | null;
        readonly height: number | null;
        readonly rotation: number;
    }

    interface Permissions {
        readonly print: boolean;
        readonly copy: boolean;
        readonly modify: boolean;
        readonly annotate: boolean;
        readonly fillForms: boolean;
        readonly extractForAccessibility: boolean;
        readonly assemble: boolean;
        readonly printHighQuality: boolean;
    }

    interface PdfInfo {
        readonly pageCount: number;
        readonly pages: PageInfo[];
        readonly title: string | null;
        readonly author: string | null;
        readonly subject: string | null;
        readonly keywords: string | null;
        readonly creator: string | null;
        readonly producer: string | null;
        readonly creationDate: string | null;
        readonly modificationDate: string | null;
        readonly version: string | null;
        readonly encrypted: boolean;
        readonly permissions: Permissions;
        readonly sizeBytes: number | null;
        /** The number of form fields; 3-Paper PDF 1.1.0 or later. */
        readonly formFieldCount?: number;
        /** Only for a document with an XFA form, which `fillForm` does not fill; 3-Paper PDF 1.1.0 or later. */
        readonly xfa?: 'static' | 'dynamic';
    }

    /** The pages of the request in order, with whether each text came from the text layer or from OCR. */
    interface TextResult {
        readonly texts: string[];
        readonly pages: number[];
        readonly sources: Array<'text' | 'ocr'>;
    }

    interface OutlineItem {
        readonly title: string;
        /** Null when the entry has no page destination. */
        readonly page: number | null;
        readonly level: number;
        readonly children: OutlineItem[];
    }

    /**
     * The outline as a tree (an empty array when there is none), with the non-enumerable `truncated`: true when the
     * outline is larger than one answer of the plugin (about 320,000 characters, about 7,500 entries with short titles)
     * and only its first entries came back, false otherwise. A new array (`concat`, `slice`, `map`, a JSON round trip)
     * does not carry it; the array fits `setOutline` as it is.
     */
    type Outline = OutlineItem[] & { readonly truncated: boolean };

    /** `rect` is the union of `rects` (`[left, top, right, bottom]` in points); a hit that wraps lines has several rects. */
    interface SearchHit {
        readonly page: number;
        readonly rect: number[] | null;
        readonly rects: number[][];
        readonly context: string;
    }

    interface ImageInfo {
        readonly page: number;
        /** From 0 inside its page. */
        readonly index: number;
        readonly width: number;
        readonly height: number;
        readonly format: string | null;
    }

    /**
     * The stable code of a warning (3-Paper PDF 1.1.0 or later), to show a text of your own instead of the English one; a
     * later plugin may answer codes not listed here. `compress`: IMAGES_UNDECODABLE, IMAGES_TOO_LARGE,
     * OBJECT_STREAMS_NOT_USED, OUTPUT_NOT_SMALLER; `extract` / `delete` / `reorder` / `rotate` / `split` and `save` of a
     * document: OUTLINE_DAMAGED, OUTLINE_NOT_ADJUSTED; `encrypt`: OWNER_PASSWORD_RANDOM, USER_PASSWORD_IS_OWNER; `decrypt`:
     * NOT_ENCRYPTED; `fillForm`: FIELDS_IGNORED, FORM_SCRIPTS_NOT_RUN, SIGNATURES_INVALIDATED, XFA_REMOVED; `fromHtml`:
     * REMOTE_RESOURCES_BLOCKED; `fromText` / `fromHtml`: FIT_PAGE_SIZE_USED_A4; `fromImages`: IMAGE_DOWNSAMPLED; `setInfo`:
     * XMP_REMOVED; `addTextLayer` / `makeSearchable`: CHARACTERS_REPLACED.
     */
    type WarningCode = 'IMAGES_UNDECODABLE' | 'IMAGES_TOO_LARGE' | 'OBJECT_STREAMS_NOT_USED' | 'OUTPUT_NOT_SMALLER'
        | 'OUTLINE_DAMAGED' | 'OUTLINE_NOT_ADJUSTED' | 'OWNER_PASSWORD_RANDOM' | 'USER_PASSWORD_IS_OWNER' | 'NOT_ENCRYPTED'
        | 'FIELDS_IGNORED' | 'FORM_SCRIPTS_NOT_RUN' | 'SIGNATURES_INVALIDATED' | 'XFA_REMOVED' | 'REMOTE_RESOURCES_BLOCKED'
        | 'FIT_PAGE_SIZE_USED_A4' | 'IMAGE_DOWNSAMPLED' | 'XMP_REMOVED' | 'CHARACTERS_REPLACED' | string;

    /** A written PDF file. */
    interface PdfResult {
        readonly path: string;
        readonly pageCount: number;
        readonly sizeBytes: number | null;
        /** Notes of the plugin on the result, in English. */
        readonly warnings: string[];
        /** The code of each warning at the same index, null where there is none (3-Paper PDF 1.0.0 gives none). */
        readonly warningCodes: Array<WarningCode | null>;
    }

    interface PathsResult {
        readonly paths: string[];
        /** Notes of the plugin on the result, in English. */
        readonly warnings: string[];
        /** The code of each warning at the same index, null where there is none (3-Paper PDF 1.0.0 gives none). */
        readonly warningCodes: Array<WarningCode | null>;
    }

    interface RenderedFile {
        readonly path: string;
        readonly width: number;
        readonly height: number;
        readonly format: string;
        readonly sizeBytes: number | null;
    }

    /** `render` with `encoding: 'base64'`: the encoded image (at most 16 MiB, else LIMIT_EXCEEDED). */
    interface RenderedBase64 {
        readonly base64: string;
        readonly width: number;
        readonly height: number;
        readonly format: string;
        readonly sizeBytes: number;
    }

    type OcrMode = 'mlkit' | 'paddle' | 'rapid' | 'auto';

    /** The OCR engine of `ocr: true` / `'always'`; left out, any installed one. */
    interface OcrOptions {
        mode?: OcrMode;
        engineId?: string;
        engine?: string;
        variant?: string;
        profile?: string;
    }

    interface TextOptions extends PasswordOptions {
        pages?: PageRange;
        /** `'reading'` (default) sorts the text by position, `'raw'` keeps the content stream order. */
        layout?: 'reading' | 'raw';
        /** `true` recognizes pages without a text layer, `'always'` every page (needs the ocr capability). */
        ocr?: boolean | 'always';
        ocrDpi?: number;
        /** Needs `ocr` true or `'always'`. */
        ocrOptions?: OcrOptions;
    }

    interface SearchOptions extends PasswordOptions {
        pages?: PageRange;
        caseSensitive?: boolean;
        wholeWord?: boolean;
        limit?: number;
    }

    /** At most one of `dpi` (144 by default), `scale`, `width` and `height`. */
    interface RenderOptions extends PasswordOptions {
        /** 1 to 2400. */
        dpi?: number;
        /** Relative to 72 dpi (1 is one pixel per point); times 72 it is 1 to 2400 dpi (about 0.0139 to 33.33). */
        scale?: number;
        width?: number;
        height?: number;
        transparent?: boolean;
    }

    /**
     * `render` writes a PNG to `<cwd>/.pdf-render/` by default; `output` names the file, `encoding: 'base64'` answers the
     * image instead of writing it (the two exclude each other).
     */
    interface ModuleRenderOptions extends RenderOptions {
        output?: string;
        encoding?: 'base64';
    }

    interface RenderToFileOptions extends RenderOptions {
        format?: 'png' | 'jpeg' | 'jpg' | 'webp';
        quality?: number;
    }

    interface PagesOptions extends PasswordOptions {
        pages?: PageRange;
    }

    interface ExtractImagesOptions extends PagesOptions {
        /** Placeholders `{name}`, `{page}` and `{index}`. */
        namePattern?: string;
    }

    interface MergeOptions extends ProgressOptions {
        /** `'merge'` (default) gives the output one outline entry per input (see `displayNames`), `'none'` gives it none. */
        outline?: 'merge' | 'none';
        /** One per input, null for an input without a password. */
        passwords?: Array<string | null>;
        /**
         * One outline title per input, null for the file name without `.pdf` (what an absent option gives); a blank name
         * takes the document's title. Names past the size limit of the options reject with LIMIT_EXCEEDED.
         */
        displayNames?: Array<string | null>;
    }

    interface SplitOptions extends PasswordOptions {
        ranges?: PageRange[];
        every?: number;
        /** Placeholders `{name}` and `{index}`. */
        namePattern?: string;
    }

    interface RotateOptions extends PasswordOptions {
        pages?: PageRange;
    }

    /** `'fit'`, `'A4'` or `'Letter'` (any case), or `[width, height]` in points, 1 to 14400 each. */
    type PageSize = 'fit' | 'A4' | 'Letter' | string | [number, number];

    interface FromImagesOptions extends ProgressOptions {
        pageSize?: PageSize;
        /** Points, 0 to 10000. */
        margin?: number;
        fit?: 'contain' | 'cover';
        orientation?: 'auto' | 'portrait' | 'landscape';
        /** 1 to 100, or `'lossless'`. */
        quality?: number | 'lossless';
    }

    interface FromTextOptions extends ProgressOptions {
        pageSize?: PageSize;
        /** Points, 0 to 10000. */
        margin?: number;
        /** Points, more than 0 and at most 1000; default 12. */
        fontSize?: number;
        /** Times the line height, more than 0 and at most 10; default 1. */
        lineSpacing?: number;
        title?: string;
        fontPath?: string;
    }

    interface FromHtmlOptions extends ProgressOptions {
        pageSize?: PageSize;
        /** Points, 0 to 10000. */
        margin?: number;
        baseUrl?: string;
        timeout?: number;
        /** Whether the scripts of the page run (default true); remote requests stay unanswered either way. */
        javaScript?: boolean;
    }

    interface EncryptOptions extends PasswordOptions {
        userPassword?: string;
        ownerPassword?: string;
        /** Names of granted permissions, or `{ print: true, copy: false, ... }`. */
        permissions?: Array<keyof Permissions> | Partial<Record<keyof Permissions, boolean>>;
        keyLength?: 128 | 256;
    }

    interface SaveOptions extends PasswordOptions {
        pages?: PageRange;
        delete?: PageRange;
        order?: number[];
        rotate?: number | { degrees: number, pages?: PageRange };
    }

    interface ViewOptions extends ProgressOptions {
        page?: number;
        search?: string;
        password?: string;
    }

    type FormFieldType = 'text' | 'checkbox' | 'radio' | 'combo' | 'list' | 'button' | 'signature' | string;

    /** A form field value: text, a check state, the chosen values of a list, or null for none. */
    type FormValue = string | boolean | string[] | null;

    /** `[left, top, right, bottom]` in points on the displayed page, like search hits. */
    type Rect = [number, number, number, number];

    /**
     * A field of the document's form (`forms`). `page` and `rect` are null for a field without a widget on a page;
     * `options` comes with radio, combo and list fields (a choice without a label shows its value), `multiline`,
     * `password` and `maxLength` with text fields, `multiSelect` with list fields and `signed` with signature fields.
     */
    interface PdfFormField {
        /** The fully qualified name `fillForm` takes. */
        readonly name: string;
        readonly type: FormFieldType;
        readonly value: FormValue;
        readonly defaultValue: FormValue;
        readonly label: string | null;
        readonly readOnly: boolean;
        readonly required: boolean;
        readonly page: number | null;
        readonly rect: Rect | null;
        readonly widgets: Array<{ readonly page: number; readonly rect: Rect | null }>;
        readonly options?: Array<{ readonly value: string; readonly label: string }>;
        readonly multiline?: boolean;
        readonly password?: boolean;
        readonly maxLength?: number | null;
        readonly multiSelect?: boolean;
        readonly signed?: boolean;
    }

    /**
     * Fully qualified field names to a text, a check state, the chosen values, or null (back to the default value); a
     * finite number is taken as its text. A field called `signal` or `timeoutMs` stays a field here, while a field
     * called `onProgress` is read as the call's progress listener, as in Rhino.
     */
    type FormValues = Record<string, FormValue | number>;

    interface FillFormOptions extends PasswordOptions {
        /** `true` flattens every field, an array the fields it names; flattened fields are no longer editable. */
        flatten?: boolean | string[];
        /** Skips names the form does not have instead of rejecting with INVALID_ARGUMENT. */
        ignoreMissing?: boolean;
    }

    /** A written PDF file of `fillForm`, with the number of fields it filled. */
    interface FillFormResult extends PdfResult {
        readonly filled: number;
    }

    type StampPositionName = 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center' | 'center-right'
        | 'bottom-left' | 'bottom-center' | 'bottom-right';

    /** A position name or `[x, y]` in points, -14400 to 14400 each. */
    type StampPosition = StampPositionName | [number, number];

    /** `#RRGGBB` or `#AARRGGBB`. */
    type StampColor = string;

    /**
     * The keys of every stamp item. Numbers out of their range (the ceilings of the plugin engine; 14400 points are 200
     * inches) reject with INVALID_ARGUMENT, the option path in the message.
     */
    interface StampItemPlacement {
        pages?: PageRange;
        position?: StampPosition;
        /** Points to the right, -14400 to 14400. */
        offsetX?: number;
        /** Points down, -14400 to 14400. */
        offsetY?: number;
        /** Degrees counterclockwise, -36000 to 36000. */
        rotation?: number;
        /** 0 to 1. */
        opacity?: number;
        /** Repeats the item over the page, `gapX` / `gapY` points apart. */
        tile?: boolean;
        /** Points, 0 to 14400; default 72. */
        gapX?: number;
        /** Points, 0 to 14400; default 72. */
        gapY?: number;
        /** `'over'` the page content (default) or `'under'` it. */
        layer?: 'over' | 'under';
        /** Points from the page edges of a position name, 0 to 14400; default 36. */
        margin?: number;
    }

    /** Placeholders `{page}`, `{total}`, `{date}` and `{name}` (the source file name). */
    interface StampTextKeys {
        text: string;
        /** Points, more than 0 and at most 1000. */
        fontSize?: number;
        color?: StampColor;
        bold?: boolean;
        italic?: boolean;
    }

    /** `image` is a path; `width` / `height` in points, or `scale`. */
    interface StampImageKeys {
        image: string;
        /** Points, more than 0 and at most 14400. */
        width?: number;
        /** Points, more than 0 and at most 14400. */
        height?: number;
        /** Points per pixel, more than 0 and at most 100. */
        scale?: number;
    }

    /**
     * One of `text` and `image`. Text: counterclockwise 45 degrees, opacity 0.3 and grey by default, sized to half the
     * page width and centered; image: rotation 0 and opacity 0.3 by default. Keys of the other kind reject.
     */
    type WatermarkOptions = StampItemPlacement & PasswordOptions & (
        | (StampTextKeys & { fontPath?: string })
        | StampImageKeys);

    /** A complete stamp item of `stamp`'s `items`; `pageOffset` adds to the `{page}` it shows. */
    type StampItem = StampItemPlacement & (
        | ({ type: 'text', pageOffset?: number } & StampTextKeys)
        | ({ type: 'image' } & StampImageKeys));

    /**
     * The style keys of `pageNumbers`, `header` and `footer`, over the top-level defaults of `stamp`; the ranges are
     * those of the same keys of a stamp item.
     */
    interface StampTextStyle {
        pages?: PageRange;
        /** Points, more than 0 and at most 1000. */
        fontSize?: number;
        color?: StampColor;
        opacity?: number;
        bold?: boolean;
        italic?: boolean;
        /** Points, -14400 to 14400. */
        offsetX?: number;
        /** Points, -14400 to 14400. */
        offsetY?: number;
        /** Points, 0 to 14400. */
        margin?: number;
        layer?: 'over' | 'under';
    }

    interface PageNumbersOptions extends StampTextStyle {
        /** `'{page} / {total}'` by default. */
        format?: string;
        /** `'bottom-center'` by default. */
        position?: StampPosition;
        /** The number the first page they are drawn on shows (1 to 1000000); later pages count on from it. */
        start?: number;
    }

    /** A string is centered; an object names the `left`, `center` and `right` texts. */
    type StampRow = string | ({ left?: string, center?: string, right?: string } & StampTextStyle);

    /** At least one of `pageNumbers`, `header`, `footer` and a non-empty `items`; 64 items and 16 images at most. */
    interface StampOptions extends PasswordOptions {
        /** `true`: `'{page} / {total}'` at the bottom center. */
        pageNumbers?: boolean | PageNumbersOptions;
        header?: StampRow;
        footer?: StampRow;
        items?: StampItem[];
        /** Defaults of `pageNumbers`, `header` and `footer` (not of `items`); points, more than 0 and at most 1000, 10 by default. */
        fontSize?: number;
        color?: StampColor;
        /** Points, 0 to 14400; default 36. */
        margin?: number;
        pages?: PageRange;
        /** Draws every text of the call. */
        fontPath?: string;
    }

    /** `bounds` in pixels of the `width` x `height` image the lines were recognized on: `[l, t, r, b]` or an object. */
    interface TextLayerLine {
        text: string;
        bounds: [number, number, number, number] | { left: number, top: number, right: number, bottom: number };
    }

    interface TextLayerPage {
        page: number;
        width: number;
        height: number;
        lines: TextLayerLine[];
    }

    interface AddTextLayerOptions extends PasswordOptions {
        /** Also writes pages that have a text layer already (skipped by default). */
        force?: boolean;
    }

    /** A written PDF file with an invisible text layer: the pages and lines written and the pages skipped. */
    interface TextLayerResult extends PdfResult {
        readonly layerPages: number;
        readonly skippedPages: number;
        readonly lines: number;
    }

    /** `low` (96 dpi, quality 60), `medium` (default, 150 dpi, quality 75) or `high` (220 dpi, quality 85). */
    interface CompressOptions extends PasswordOptions {
        preset?: 'low' | 'medium' | 'high';
        /** 36 to 1200; before the preset's. */
        imageDpi?: number;
        /** 1 to 100; before the preset's. */
        imageQuality?: number;
        removeMetadata?: boolean;
        objectStreams?: boolean;
    }

    /** `sizeBytes` may exceed `sourceBytes`. */
    interface CompressResult extends PdfResult {
        readonly sourceBytes: number | null;
        readonly images: { readonly total: number; readonly recompressed: number; readonly skipped: number };
        readonly objectStreams: boolean;
    }

    /** Null clears an entry, a key left out keeps it; the producer and the dates are written by the plugin. */
    interface InfoFields {
        title?: string | null;
        author?: string | null;
        subject?: string | null;
        keywords?: string | null;
        creator?: string | null;
    }

    /** `outline` answers fit as they are (`level` is ignored); `page` null or 0 for an entry without a destination. */
    interface OutlineEntry {
        title: string;
        page?: number | null;
        children?: OutlineEntry[];
    }

    interface MakeSearchableOptions extends PasswordOptions {
        /** All pages by default. */
        pages?: PageRange;
        /** Also recognizes pages that have a text layer already (by default only pages without one). */
        force?: boolean;
        /** 1 to 2400, 300 by default. */
        ocrDpi?: number;
        ocrOptions?: OcrOptions;
    }

    /** A written PDF file of `makeSearchable`: the pages recognized, the pages and lines written, the pages skipped. */
    interface SearchableResult extends TextLayerResult {
        readonly ocrPages: number;
    }

    /** The options of a PdfDocument method: the document's password applies, `password` rejects. */
    type DocumentOptions<T> = T extends unknown ? Omit<T, 'password'> : never;

    /** The output argument may be left out (or null) for the default output. */
    type Output = string | null | undefined;

    interface API {
        readonly PdfError: PdfErrorConstructor;
        /** Whether the 3-Paper PDF plugin is installed, enabled and compatible. */
        isAvailable(): PdfPromise<boolean>;
        isAvailableAsync(): PdfPromise<boolean>;
        info(path: string, options?: PasswordOptions | null): PdfPromise<PdfInfo>;
        infoAsync(path: string, options?: PasswordOptions | null): PdfPromise<PdfInfo>;
        text(path: string, options?: TextOptions | null): PdfPromise<TextResult>;
        textAsync(path: string, options?: TextOptions | null): PdfPromise<TextResult>;
        outline(path: string, options?: PasswordOptions | null): PdfPromise<Outline>;
        outlineAsync(path: string, options?: PasswordOptions | null): PdfPromise<Outline>;
        search(path: string, keyword: string, options?: SearchOptions | null): PdfPromise<SearchHit[]>;
        searchAsync(path: string, keyword: string, options?: SearchOptions | null): PdfPromise<SearchHit[]>;
        render(path: string, page: number, options: ModuleRenderOptions & { encoding: 'base64' }): PdfPromise<RenderedBase64>;
        render(path: string, page: number, options?: ModuleRenderOptions | null): PdfPromise<RenderedFile>;
        renderAsync(path: string, page: number, options: ModuleRenderOptions & { encoding: 'base64' }): PdfPromise<RenderedBase64>;
        renderAsync(path: string, page: number, options?: ModuleRenderOptions | null): PdfPromise<RenderedFile>;
        renderToFile(path: string, page: number, output?: Output, options?: RenderToFileOptions | null): PdfPromise<RenderedFile>;
        renderToFileAsync(path: string, page: number, output?: Output, options?: RenderToFileOptions | null): PdfPromise<RenderedFile>;
        images(path: string, options?: PagesOptions | null): PdfPromise<ImageInfo[]>;
        imagesAsync(path: string, options?: PagesOptions | null): PdfPromise<ImageInfo[]>;
        extractImages(path: string, outputDir?: Output, options?: ExtractImagesOptions | null): PdfPromise<PathsResult>;
        extractImagesAsync(path: string, outputDir?: Output, options?: ExtractImagesOptions | null): PdfPromise<PathsResult>;
        merge(inputs: string[], output?: Output, options?: MergeOptions | null): PdfPromise<PdfResult>;
        mergeAsync(inputs: string[], output?: Output, options?: MergeOptions | null): PdfPromise<PdfResult>;
        split(path: string, outputDir: Output, options: SplitOptions): PdfPromise<PathsResult>;
        split(path: string, options: SplitOptions): PdfPromise<PathsResult>;
        splitAsync(path: string, outputDir: Output, options: SplitOptions): PdfPromise<PathsResult>;
        splitAsync(path: string, options: SplitOptions): PdfPromise<PathsResult>;
        extract(path: string, output: Output, pages: PageRange, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        extract(path: string, pages: PageRange, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        extractAsync(path: string, output: Output, pages: PageRange, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        extractAsync(path: string, pages: PageRange, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        delete(path: string, output: Output, pages: PageRange, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        delete(path: string, pages: PageRange, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        deleteAsync(path: string, output: Output, pages: PageRange, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        deleteAsync(path: string, pages: PageRange, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        reorder(path: string, output: Output, order: number[], options?: PasswordOptions | null): PdfPromise<PdfResult>;
        reorder(path: string, order: number[], options?: PasswordOptions | null): PdfPromise<PdfResult>;
        reorderAsync(path: string, output: Output, order: number[], options?: PasswordOptions | null): PdfPromise<PdfResult>;
        reorderAsync(path: string, order: number[], options?: PasswordOptions | null): PdfPromise<PdfResult>;
        /** `degrees` is a multiple of 90. */
        rotate(path: string, output: Output, degrees: number, options?: RotateOptions | null): PdfPromise<PdfResult>;
        rotate(path: string, degrees: number, options?: RotateOptions | null): PdfPromise<PdfResult>;
        rotateAsync(path: string, output: Output, degrees: number, options?: RotateOptions | null): PdfPromise<PdfResult>;
        rotateAsync(path: string, degrees: number, options?: RotateOptions | null): PdfPromise<PdfResult>;
        fromImages(images: string[], output?: Output, options?: FromImagesOptions | null): PdfPromise<PdfResult>;
        fromImagesAsync(images: string[], output?: Output, options?: FromImagesOptions | null): PdfPromise<PdfResult>;
        fromText(text: string, output?: Output, options?: FromTextOptions | null): PdfPromise<PdfResult>;
        fromTextAsync(text: string, output?: Output, options?: FromTextOptions | null): PdfPromise<PdfResult>;
        /** A string containing `<` is HTML, any other string a path; remote URLs are not loaded. */
        fromHtml(htmlOrPath: string, output?: Output, options?: FromHtmlOptions | null): PdfPromise<PdfResult>;
        fromHtmlAsync(htmlOrPath: string, output?: Output, options?: FromHtmlOptions | null): PdfPromise<PdfResult>;
        /** Needs `userPassword` or `ownerPassword`; AES-256 by default. */
        encrypt(path: string, output: Output, options: EncryptOptions): PdfPromise<PdfResult>;
        encrypt(path: string, options: EncryptOptions): PdfPromise<PdfResult>;
        encryptAsync(path: string, output: Output, options: EncryptOptions): PdfPromise<PdfResult>;
        encryptAsync(path: string, options: EncryptOptions): PdfPromise<PdfResult>;
        decrypt(path: string, output?: Output, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        decryptAsync(path: string, output?: Output, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        /** The fields of the document's form, empty without one; 3-Paper PDF 1.1.0 or later, like the methods below up to `makeSearchable`. */
        forms(path: string, options?: PasswordOptions | null): PdfPromise<PdfFormField[]>;
        formsAsync(path: string, options?: PasswordOptions | null): PdfPromise<PdfFormField[]>;
        /** Fills fields by their fully qualified names; an XFA form rejects with UNSUPPORTED. */
        fillForm(path: string, output: Output, values: FormValues, options?: FillFormOptions | null): PdfPromise<FillFormResult>;
        fillForm(path: string, values: FormValues, options?: FillFormOptions | null): PdfPromise<FillFormResult>;
        fillFormAsync(path: string, output: Output, values: FormValues, options?: FillFormOptions | null): PdfPromise<FillFormResult>;
        fillFormAsync(path: string, values: FormValues, options?: FillFormOptions | null): PdfPromise<FillFormResult>;
        /** One text or image on the pages. */
        watermark(path: string, output: Output, options: WatermarkOptions): PdfPromise<PdfResult>;
        watermark(path: string, options: WatermarkOptions): PdfPromise<PdfResult>;
        watermarkAsync(path: string, output: Output, options: WatermarkOptions): PdfPromise<PdfResult>;
        watermarkAsync(path: string, options: WatermarkOptions): PdfPromise<PdfResult>;
        /** Page numbers, a header, a footer and free items in one pass. */
        stamp(path: string, output: Output, options: StampOptions): PdfPromise<PdfResult>;
        stamp(path: string, options: StampOptions): PdfPromise<PdfResult>;
        stampAsync(path: string, output: Output, options: StampOptions): PdfPromise<PdfResult>;
        stampAsync(path: string, options: StampOptions): PdfPromise<PdfResult>;
        /** Writes recognized lines as an invisible text layer, for example from `ocr` results. */
        addTextLayer(path: string, output: Output, layers: TextLayerPage[], options?: AddTextLayerOptions | null): PdfPromise<TextLayerResult>;
        addTextLayer(path: string, layers: TextLayerPage[], options?: AddTextLayerOptions | null): PdfPromise<TextLayerResult>;
        addTextLayerAsync(path: string, output: Output, layers: TextLayerPage[], options?: AddTextLayerOptions | null): PdfPromise<TextLayerResult>;
        addTextLayerAsync(path: string, layers: TextLayerPage[], options?: AddTextLayerOptions | null): PdfPromise<TextLayerResult>;
        /** Downsamples and recompresses images and repacks objects; reports `verifying` progress. */
        compress(path: string, output?: Output, options?: CompressOptions | null): PdfPromise<CompressResult>;
        compress(path: string, options: CompressOptions): PdfPromise<CompressResult>;
        compressAsync(path: string, output?: Output, options?: CompressOptions | null): PdfPromise<CompressResult>;
        compressAsync(path: string, options: CompressOptions): PdfPromise<CompressResult>;
        setInfo(path: string, output: Output, info: InfoFields, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        setInfo(path: string, info: InfoFields, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        setInfoAsync(path: string, output: Output, info: InfoFields, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        setInfoAsync(path: string, info: InfoFields, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        /** Replaces the outline; null or an empty array removes it. */
        setOutline(path: string, output: Output, items: OutlineEntry[] | null, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        setOutline(path: string, items: OutlineEntry[] | null, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        setOutlineAsync(path: string, output: Output, items: OutlineEntry[] | null, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        setOutlineAsync(path: string, items: OutlineEntry[] | null, options?: PasswordOptions | null): PdfPromise<PdfResult>;
        /** Recognizes the pages with OCR and writes the text as an invisible layer; also needs ocr and an OCR engine. */
        makeSearchable(path: string, output?: Output, options?: MakeSearchableOptions | null): PdfPromise<SearchableResult>;
        makeSearchable(path: string, options: MakeSearchableOptions): PdfPromise<SearchableResult>;
        makeSearchableAsync(path: string, output?: Output, options?: MakeSearchableOptions | null): PdfPromise<SearchableResult>;
        makeSearchableAsync(path: string, options: MakeSearchableOptions): PdfPromise<SearchableResult>;
        /** Keeps the document open in the plugin until `close()` or the end of the execution (8 per script at most). */
        open(path: string, options?: PasswordOptions | null): PdfPromise<PdfDocument>;
        openAsync(path: string, options?: PasswordOptions | null): PdfPromise<PdfDocument>;
        /** Opens the plugin's viewer; an open session keeps the script alive until its `close` event. */
        view(path: string, options?: ViewOptions | null): PdfPromise<PdfViewSession>;
        viewAsync(path: string, options?: ViewOptions | null): PdfPromise<PdfViewSession>;
    }

    /** Calls after `close()` reject with SESSION_CLOSED. */
    interface PdfDocument {
        readonly path: string;
        readonly pageCount: number;
        readonly isClosed: boolean;
        info(): PdfPromise<PdfInfo>;
        infoAsync(): PdfPromise<PdfInfo>;
        pageSize(page: number): PdfPromise<PageInfo>;
        pageSizeAsync(page: number): PdfPromise<PageInfo>;
        text(pagesOrOptions?: PageRange | TextOptions | null): PdfPromise<TextResult>;
        textAsync(pagesOrOptions?: PageRange | TextOptions | null): PdfPromise<TextResult>;
        outline(): PdfPromise<Outline>;
        outlineAsync(): PdfPromise<Outline>;
        search(keyword: string, options?: SearchOptions | null): PdfPromise<SearchHit[]>;
        searchAsync(keyword: string, options?: SearchOptions | null): PdfPromise<SearchHit[]>;
        render(page: number, options: ModuleRenderOptions & { encoding: 'base64' }): PdfPromise<RenderedBase64>;
        render(page: number, options?: ModuleRenderOptions | null): PdfPromise<RenderedFile>;
        renderAsync(page: number, options: ModuleRenderOptions & { encoding: 'base64' }): PdfPromise<RenderedBase64>;
        renderAsync(page: number, options?: ModuleRenderOptions | null): PdfPromise<RenderedFile>;
        renderToFile(page: number, output?: Output, options?: RenderToFileOptions | null): PdfPromise<RenderedFile>;
        renderToFileAsync(page: number, output?: Output, options?: RenderToFileOptions | null): PdfPromise<RenderedFile>;
        images(options?: PagesOptions | null): PdfPromise<ImageInfo[]>;
        imagesAsync(options?: PagesOptions | null): PdfPromise<ImageInfo[]>;
        extractImages(outputDir?: Output, options?: ExtractImagesOptions | null): PdfPromise<PathsResult>;
        extractImagesAsync(outputDir?: Output, options?: ExtractImagesOptions | null): PdfPromise<PathsResult>;
        /** Applies `pages`, `delete`, `order` and `rotate` in one write. */
        save(output?: Output, options?: SaveOptions | null): PdfPromise<PdfResult>;
        saveAsync(output?: Output, options?: SaveOptions | null): PdfPromise<PdfResult>;
        /** The module methods of contract version 2 on the open document, with the password it was opened with. */
        forms(): PdfPromise<PdfFormField[]>;
        formsAsync(): PdfPromise<PdfFormField[]>;
        fillForm(output: Output, values: FormValues, options?: DocumentOptions<FillFormOptions> | null): PdfPromise<FillFormResult>;
        fillForm(values: FormValues, options?: DocumentOptions<FillFormOptions> | null): PdfPromise<FillFormResult>;
        fillFormAsync(output: Output, values: FormValues, options?: DocumentOptions<FillFormOptions> | null): PdfPromise<FillFormResult>;
        fillFormAsync(values: FormValues, options?: DocumentOptions<FillFormOptions> | null): PdfPromise<FillFormResult>;
        watermark(output: Output, options: DocumentOptions<WatermarkOptions>): PdfPromise<PdfResult>;
        watermark(options: DocumentOptions<WatermarkOptions>): PdfPromise<PdfResult>;
        watermarkAsync(output: Output, options: DocumentOptions<WatermarkOptions>): PdfPromise<PdfResult>;
        watermarkAsync(options: DocumentOptions<WatermarkOptions>): PdfPromise<PdfResult>;
        stamp(output: Output, options: DocumentOptions<StampOptions>): PdfPromise<PdfResult>;
        stamp(options: DocumentOptions<StampOptions>): PdfPromise<PdfResult>;
        stampAsync(output: Output, options: DocumentOptions<StampOptions>): PdfPromise<PdfResult>;
        stampAsync(options: DocumentOptions<StampOptions>): PdfPromise<PdfResult>;
        addTextLayer(output: Output, layers: TextLayerPage[], options?: DocumentOptions<AddTextLayerOptions> | null): PdfPromise<TextLayerResult>;
        addTextLayer(layers: TextLayerPage[], options?: DocumentOptions<AddTextLayerOptions> | null): PdfPromise<TextLayerResult>;
        addTextLayerAsync(output: Output, layers: TextLayerPage[], options?: DocumentOptions<AddTextLayerOptions> | null): PdfPromise<TextLayerResult>;
        addTextLayerAsync(layers: TextLayerPage[], options?: DocumentOptions<AddTextLayerOptions> | null): PdfPromise<TextLayerResult>;
        compress(output?: Output, options?: DocumentOptions<CompressOptions> | null): PdfPromise<CompressResult>;
        compress(options: DocumentOptions<CompressOptions>): PdfPromise<CompressResult>;
        compressAsync(output?: Output, options?: DocumentOptions<CompressOptions> | null): PdfPromise<CompressResult>;
        compressAsync(options: DocumentOptions<CompressOptions>): PdfPromise<CompressResult>;
        /** No options argument, as in Rhino. */
        setInfo(output: Output, info: InfoFields): PdfPromise<PdfResult>;
        setInfo(info: InfoFields): PdfPromise<PdfResult>;
        setInfoAsync(output: Output, info: InfoFields): PdfPromise<PdfResult>;
        setInfoAsync(info: InfoFields): PdfPromise<PdfResult>;
        setOutline(output: Output, items: OutlineEntry[] | null): PdfPromise<PdfResult>;
        setOutline(items: OutlineEntry[] | null): PdfPromise<PdfResult>;
        setOutlineAsync(output: Output, items: OutlineEntry[] | null): PdfPromise<PdfResult>;
        setOutlineAsync(items: OutlineEntry[] | null): PdfPromise<PdfResult>;
        makeSearchable(output?: Output, options?: DocumentOptions<MakeSearchableOptions> | null): PdfPromise<SearchableResult>;
        makeSearchable(options: DocumentOptions<MakeSearchableOptions>): PdfPromise<SearchableResult>;
        makeSearchableAsync(output?: Output, options?: DocumentOptions<MakeSearchableOptions> | null): PdfPromise<SearchableResult>;
        makeSearchableAsync(options: DocumentOptions<MakeSearchableOptions>): PdfPromise<SearchableResult>;
        /** Idempotent: the same Promise on every call; it never rejects. */
        close(): Promise<void>;
        toString(): string;
    }

    interface PageEvent {
        readonly page: number;
        readonly pageCount: number;
    }

    /**
     * `closed`: the user or the system closed the viewer; `replaced`: another `view` took the viewer; `timeout`: the viewer
     * never claimed the session; `host`: `close()`; `finished`: `close({finish: true})`; `overflow`: the script stopped
     * taking events; `error`: the plugin process died or the bridge failed.
     */
    type CloseReason = 'closed' | 'replaced' | 'timeout' | 'host' | 'finished' | 'overflow' | 'error' | string;

    interface CloseEvent {
        readonly reason: CloseReason;
    }

    interface ViewState {
        readonly page: number;
        readonly pageCount: number;
        readonly zoom: number | null;
        readonly token: string | null;
        readonly visible: boolean;
    }

    /** Events wait (32 per name at most) until a listener is added. */
    interface PdfViewSession {
        readonly path: string;
        readonly page: number;
        readonly pageCount: number;
        readonly isClosed: boolean;
        readonly reason: CloseReason | null;
        addListener(event: 'page', listener: (this: PdfViewSession, event: PageEvent) => void): this;
        addListener(event: 'close', listener: (this: PdfViewSession, event: CloseEvent) => void): this;
        on(event: 'page', listener: (this: PdfViewSession, event: PageEvent) => void): this;
        on(event: 'close', listener: (this: PdfViewSession, event: CloseEvent) => void): this;
        once(event: 'page', listener: (this: PdfViewSession, event: PageEvent) => void): this;
        once(event: 'close', listener: (this: PdfViewSession, event: CloseEvent) => void): this;
        removeListener(event: 'page' | 'close', listener: (...args: any[]) => void): this;
        off(event: 'page' | 'close', listener: (...args: any[]) => void): this;
        removeAllListeners(event?: 'page' | 'close'): this;
        listenerCount(event: 'page' | 'close'): number;
        goTo(page: number): Promise<PdfViewSession>;
        state(): PdfPromise<ViewState>;
        /** `finish: true` also closes the viewer screen; a closed session answers at once. */
        close(options?: { finish?: boolean } | null): Promise<PdfViewSession>;
        toString(): string;
    }
  }
// END GENERATED PDF TYPES

// BEGIN GENERATED XLSX TYPES
export namespace RuntimeXlsx {
    /** A call in progress: `cancel()` answers true when it stopped a running call, which then rejects with CANCELLED. */
    type XlsxPromise<T> = Promise<T> & { cancel(): boolean };

    /** A path; null or undefined for the default output (`/sdcard/Documents/3-Tally Sheet/<source>-<operation>-<time>.<ext>`). */
    type Output = string | null | undefined;

    type Format = 'xlsx' | 'xlsm' | 'xls' | 'csv' | 'tsv' | 'ods';

    /** A cell value: strings, numbers, booleans, dates (Date) and null for an empty cell; an error cell reads as its text (`'#DIV/0!'`). */
    type CellValue = string | number | boolean | Date | null;

    /** A cell to write with a formula (`f`, without `=`) or a style (an id from `createStyle`, or a spec). */
    interface CellObject {
        v?: CellValue;
        f?: string | null;
        style?: number | StyleSpec | null;
    }

    type CellInput = CellValue | CellObject;

    /** Cells in column order, or an object keyed by header name or column letters. */
    type Row = CellInput[] | { [column: string]: CellInput };

    type Rows = Row[];

    /** A sheet by name or by its index from 1. */
    type SheetRef = string | number;

    /** A column by number (from 1) or by letters (`'C'`). */
    type ColumnRef = number | string;

    interface Progress {
        readonly opId: number;
        /** 0 to 100. */
        readonly percent: number;
        readonly stage: string;
        readonly current: number;
        readonly total: number;
    }

    /** A throwing or rejecting `onProgress` cancels the call, which rejects with that error. */
    interface ProgressOptions {
        onProgress?: ((progress: Progress) => unknown) | null;
    }

    interface PasswordOptions {
        /** Opens an encrypted input. */
        password?: string | null;
    }

    /** The codes of the 3-Tally Sheet contract (appendix C.3); a call without a declared capability rejects with ERR_AUTOJS6_CAPABILITY_NOT_DECLARED. */
    type ErrorCode =
        | 'PLUGIN_UNAVAILABLE'
        | 'PLUGIN_DISABLED'
        | 'PLUGIN_INCOMPATIBLE'
        | 'INVALID_ARGUMENT'
        | 'FILE_NOT_FOUND'
        | 'INVALID_FILE'
        | 'UNSUPPORTED_FORMAT'
        | 'PASSWORD_REQUIRED'
        | 'WRONG_PASSWORD'
        | 'SHEET_NOT_FOUND'
        | 'RANGE_INVALID'
        | 'LIMIT_EXCEEDED'
        | 'TOO_MANY_HANDLES'
        | 'READ_ONLY'
        | 'FORMULA_ERROR'
        | 'SESSION_CLOSED'
        | 'UI_REQUIRES_FOREGROUND'
        | 'STORAGE_PERMISSION_DENIED'
        | 'CANCELLED'
        | 'TIMEOUT'
        | 'UNSUPPORTED'
        | 'IO_ERROR'
        | 'INTERNAL';

    /** `name` is `'XlsxError'`; `toString()` yields `XlsxError [CODE]: message`; `message` is not enumerable. */
    interface XlsxError extends Error {
        readonly name: 'XlsxError';
        readonly code: ErrorCode | string;
        /** The text of the underlying failure when there is one. */
        readonly cause?: string;
        /** The sheet the failure concerns, when known. */
        readonly sheet?: string;
        /** The cell or range the failure concerns, when known. */
        readonly ref?: string;
        /**
         * LIMIT_EXCEEDED of a render beyond the ceilings of one image: the largest `scale` (0.25 to 4, in hundredths) at which it
         * fits, absent when even 0.25 does not fit (3-Tally Sheet 1.1.0 with host 6.8.1).
         */
        readonly maxScale?: number;
    }

    interface XlsxErrorConstructor {
        (message?: string, code?: ErrorCode | string): XlsxError;
        new(message?: string, code?: ErrorCode | string): XlsxError;
        readonly prototype: XlsxError;
    }

    interface SheetSummary {
        readonly name: string;
        readonly index: number;
        readonly rows: number;
        readonly cols: number;
        readonly dimension: string | null;
        readonly hidden: boolean;
    }

    interface SheetFileInfo {
        readonly format: Format | string;
        readonly sheets: SheetSummary[];
        readonly sizeBytes: number;
        readonly encrypted: boolean;
        readonly encoding: string | null;
        readonly delimiter: string | null;
        readonly hasBom: boolean | null;
        readonly dateSystem: string | null;
    }

    interface SheetResult {
        readonly path: string;
        readonly format: Format | string;
        readonly sheets: Array<{ readonly name: string, readonly rows: number, readonly cols: number }>;
        readonly sizeBytes: number;
        readonly warnings: string[];
        /** `dedupe` only: the rows removed. */
        readonly removed?: number;
    }

    interface SplitOutput {
        readonly name: string;
        readonly format: Format | string;
        readonly sheets: Array<{ readonly name: string, readonly rows: number, readonly cols: number }>;
        readonly sizeBytes: number;
        readonly warnings: string[];
    }

    interface SplitResult {
        readonly paths: string[];
        readonly outputs: SplitOutput[];
        readonly warnings: string[];
    }

    /** `Workbook.recalc()`: formulas found and evaluated. */
    interface RecalcSummary {
        readonly formulas: number;
        readonly evaluated: number;
        readonly warnings: string[];
    }

    /** A cell with `cells: true`: `t` is n(umber), s(tring), b(oolean), d(ate), e(rror) or z (empty). */
    interface CellDetail {
        readonly v: CellValue;
        /** The formula (without `=`); only on a formula cell. */
        readonly f?: string;
        readonly t: 'n' | 's' | 'b' | 'd' | 'e' | 'z';
        readonly text: string;
        /** The style id, 0 for the default style. */
        readonly style: number;
        readonly ref: string;
        /** The merged range holding the cell; only from `Sheet.cell` with `cells: true` on a merged cell. */
        readonly merged?: string;
    }

    interface SniffResult {
        readonly format: Format | string;
        readonly encoding: string | null;
        readonly delimiter: string | null;
        readonly hasBom: boolean;
        /** 0 to 1. */
        readonly confidence: number;
    }

    type BorderStyle =
        | 'none' | 'thin' | 'medium' | 'thick' | 'dashed' | 'dotted' | 'double' | 'hair'
        | 'mediumDashed' | 'dashDot' | 'mediumDashDot' | 'dashDotDot' | 'mediumDashDotDot' | 'slantedDashDot';

    interface BorderSide {
        style?: BorderStyle;
        /** `'#RRGGBB'`. */
        color?: string;
    }

    interface FontSpec {
        name?: string;
        size?: number;
        bold?: boolean;
        italic?: boolean;
        underline?: boolean | 'none' | 'single' | 'double' | 'singleAccounting' | 'doubleAccounting';
        strike?: boolean;
        /** `'#RRGGBB'`. */
        color?: string;
    }

    /** Appendix B.7; properties left out keep the cell's current values when a spec is laid over existing cells. */
    interface StyleSpec {
        font?: FontSpec;
        /** `'#RRGGBB'` or `'none'`. */
        fill?: string;
        border?: BorderStyle | { top?: BorderStyle | BorderSide, bottom?: BorderStyle | BorderSide, left?: BorderStyle | BorderSide, right?: BorderStyle | BorderSide };
        align?: 'general' | 'left' | 'center' | 'right' | 'fill' | 'justify' | 'centerAcross' | 'distributed';
        valign?: 'top' | 'middle' | 'bottom' | 'justify' | 'distributed';
        wrap?: boolean;
        /** An Excel number format, such as `'0.00%'` or `'yyyy-mm-dd'`. */
        numFmt?: string;
        indent?: number;
        /** -90 to 90, or 255 for vertical text. */
        rotation?: number;
    }

    /** The width of a column in characters (at most 255), or `'auto'` to fit the content. */
    type ColumnWidth = number | 'auto';

    /** How an input is opened. */
    interface SourceOptions extends PasswordOptions {
        /** The input's format when its extension does not say it. */
        format?: Format;
        /** csv / tsv: detected by default. */
        encoding?: string;
        delimiter?: string;
        /** csv / tsv: numeric text becomes numbers (default true). */
        parseNumbers?: boolean;
        parseBooleans?: boolean;
    }

    interface OpenOptions extends SourceOptions {
        /** `'auto'` (default), `'full'` (LIMIT_EXCEEDED over 1,000,000 cells) or `'stream'` (read-only). */
        mode?: 'auto' | 'full' | 'stream';
    }

    interface SheetReadOptions {
        range?: string;
        from?: number;
        to?: number;
        /** Object rows keyed by the first row. */
        header?: boolean;
        /** {@link CellDetail} cells instead of values. */
        cells?: boolean;
        formatted?: boolean;
        /** Default true for array rows, false for object rows. */
        blankRows?: boolean;
        trim?: boolean;
        /** At most this many rows; 0 for none. */
        limit?: number;
    }

    interface ReadOptions extends OpenOptions, SheetReadOptions {
        /** The first sheet by default. */
        sheet?: SheetRef;
    }

    interface ReadAllOptions extends OpenOptions, SheetReadOptions {
    }

    /** Layout of the written block, applied after its rows (csv and tsv take none). */
    interface LayoutOptions {
        /** Specs for the header row, the body rows, and columns keyed by letters or numbers. */
        styles?: { header?: StyleSpec, body?: StyleSpec, columns?: { [column: string]: StyleSpec } };
        /** `'auto'` for every written column, an array by column (null skips one), or an object keyed by column. */
        columnWidths?: 'auto' | Array<ColumnWidth | null> | { [column: string]: ColumnWidth };
        /** Points (at most 409), keyed by row number. */
        rowHeights?: { [row: number]: number };
        merges?: string | string[];
        /** Rows to freeze, or `{ rows, cols }`. */
        freeze?: number | { rows?: number, cols?: number };
        /** `true` (or `'*'`) for the written block, or an A1 range. */
        autoFilter?: true | string;
    }

    interface WriteAllOptions extends LayoutOptions {
        /** An array writes the header row and orders the keys of object rows; false writes none. */
        header?: boolean | string[];
        /** The extension by default. */
        format?: Format;
        encoding?: string;
        delimiter?: string;
        bom?: boolean;
        /** Encrypts the output (workbooks only). */
        password?: string | null;
        /** Default `'yyyy-mm-dd hh:mm:ss'`. */
        dateFormat?: string;
        /** Strings starting with `=` become formulas; default false. */
        formulas?: boolean;
        /** Default true. */
        evaluate?: boolean;
    }

    interface WriteOptions extends WriteAllOptions {
        /** Default `'Sheet1'`. */
        sheet?: string;
    }

    /** `password: null` or `''` removes the encryption when saving; left out, the password of the file stays. */
    interface AppendOptions extends LayoutOptions {
        sheet?: SheetRef;
        /** Used when the append creates the file. */
        header?: boolean | string[];
        createIfMissing?: boolean;
        password?: string | null;
        dateFormat?: string;
        formulas?: boolean;
        encoding?: string;
        delimiter?: string;
    }

    interface ConvertOptions extends PasswordOptions {
        /** The sheet to write into csv / tsv; the first by default. */
        sheet?: SheetRef;
        /** The target format; the output's extension by default. */
        format?: Format;
        sourceFormat?: Format;
        encoding?: string;
        /** The encoding of a csv / tsv source (detected by default). */
        sourceEncoding?: string;
        delimiter?: string;
        bom?: boolean;
        parseNumbers?: boolean;
        formatted?: boolean;
    }

    interface ToCsvOptions extends PasswordOptions {
        sheet?: SheetRef;
        /** Default UTF-8. */
        encoding?: string;
        sourceEncoding?: string;
        delimiter?: string;
        bom?: boolean;
        formatted?: boolean;
    }

    interface MergeOptions {
        mode?: 'sheets' | 'rows';
        header?: boolean;
        /** One sheet name per input. */
        sheetNames?: string[];
        /** One per input, null for an input without a password. */
        passwords?: Array<string | null>;
        /**
         * Encrypts an xlsx, xlsm or xls output with this password; `null` or `''` writes it unencrypted. Left out, the
         * password of the first input opened with one encrypts the output, with a warning. Not available for a csv or tsv
         * output.
         */
        outputPassword?: string | null;
        /** The output's extension or the first input by default. */
        format?: Format;
    }

    interface SplitOptions extends PasswordOptions {
        by?: 'sheet' | { rows: number } | { column: ColumnRef };
        /** Placeholders `{name}`, `{index}` and `{value}`. */
        namePattern?: string;
        /** The sheet to split by rows or by column; the first by default. */
        sheet?: SheetRef;
        /** false: row 1 is a data row, not a header repeated atop every output of a split by rows or by column. */
        header?: boolean;
    }

    interface DedupeOptions extends PasswordOptions {
        sheet?: SheetRef;
        /** All columns by default. */
        columns?: ColumnRef | ColumnRef[];
        keep?: 'first' | 'last';
        header?: boolean;
    }

    interface RecalcOptions extends PasswordOptions {
        output?: string;
    }

    interface CryptOptions {
        password: string;
    }

    interface CreateOptions {
        /** Default `'xlsx'`. */
        format?: Format;
        /** The name of the first sheet; default `'Sheet1'`. */
        sheet?: string;
    }

    interface WriterSheetOptions {
        /** `true` / null (default): the first row (or the keys of the first object row) is the header; false: none; names: the header row. */
        header?: boolean | string[] | null;
        columnWidths?: LayoutOptions['columnWidths'];
        freeze?: LayoutOptions['freeze'];
        autoFilter?: true | string;
    }

    interface WriterOptions extends WriterSheetOptions {
        sheet?: string;
        /** The extension by default; xls rejects with UNSUPPORTED_FORMAT. */
        format?: Format;
        encoding?: string;
        delimiter?: string;
        bom?: boolean;
        /** Encrypts the output (xlsx / xlsm). */
        password?: string | null;
    }

    interface ViewColumn {
        /** A column number, letters, or a header name. */
        key: number | string;
        title?: string;
        /** In dp. */
        width?: number;
        align?: 'left' | 'center' | 'right';
    }

    interface ViewOptions {
        title?: string;
        sheet?: SheetRef;
        header?: boolean;
        columns?: ColumnRef[] | ViewColumn[];
        /** true is 'row', false 'none' (the default); 'cell' selects single cells, `col` of the select event names the column. */
        selectable?: boolean | 'row' | 'cell' | 'none';
        password?: string | null;
        format?: Format;
        encoding?: string;
        delimiter?: string;
    }

    /** `fill`: the template syntax is that of the 3-Tally Sheet documentation (`{{path}}`, blocks, images). */
    interface FillOptions {
        /** The password of the template. */
        password?: string | null;
        /** Left out, the output keeps the template's encryption; null or '' writes it plain; a string encrypts it. */
        outputPassword?: string | null;
        /** A missing path: 'blank' (the default) leaves the cell empty, 'keep' keeps the placeholder, 'error' rejects; each is listed in `warnings`. */
        missing?: 'blank' | 'keep' | 'error';
        /** Recalculates the formulas after filling. */
        evaluate?: boolean;
        /** The format of dates mixed with text. */
        dateFormat?: string;
        /** The output format (xlsx, xlsm, xls or ods; csv and tsv reject with UNSUPPORTED_FORMAT); it wins over the output's extension. */
        format?: 'xlsx' | 'xlsm' | 'xls' | 'ods';
    }

    /** `pages` of a render: a tall range becomes several images (an output is needed). */
    interface RenderPages {
        /** Rows per page, from 1. */
        maxRows?: number;
        /** The height of a page in pixels, 1 to 16384. */
        maxHeight?: number;
        /** The first rows repeated on every page, from 0. */
        repeatRows?: number;
    }

    interface SheetRenderOptions {
        /** An A1 range; from A1 to the last used cell when left out. */
        range?: string;
        /** 0.25 to 4 (1 by default). */
        scale?: number;
        /** Draws the row numbers and column letters. */
        headers?: boolean;
        gridLines?: boolean;
        /** '#RRGGBB' or '#AARRGGBB'. */
        background?: string;
        /** The image format of an output; an image without an output is png. */
        format?: 'png' | 'jpg' | 'webp';
        /** 0 to 100, for jpg and webp. */
        quality?: number;
        pages?: boolean | RenderPages;
    }

    interface RenderOptions extends SheetRenderOptions {
        /** A file source: the sheet to draw. */
        sheet?: SheetRef;
        /** A file source: its password. */
        password?: string | null;
        /** A rows source: as `view`. */
        title?: string;
        columns?: ColumnRef[] | ViewColumn[];
        header?: boolean;
    }

    /** A render with an output that is not paged. */
    interface RenderResult {
        readonly path: string;
        readonly format: string;
        readonly range: string;
        readonly width: number;
        readonly height: number;
        readonly sizeBytes: number;
        readonly warnings: string[];
    }

    /** A paged render. */
    interface PagedRenderResult {
        readonly paths: string[];
        readonly format: string;
        readonly pages: Array<{ readonly index: number, readonly path: string, readonly range: string, readonly width: number, readonly height: number, readonly sizeBytes: number }>;
        readonly warnings: string[];
    }

    type ChartType = 'column' | 'bar' | 'line' | 'pie' | 'doughnut' | 'area' | 'scatter' | 'radar' | 'bubble';

    interface ChartSeries {
        /** A cell reference or literal text. */
        name?: string;
        /** An A1 range (a sheet name may lead it). */
        values?: string;
        /** scatter and bubble: the x values. */
        x?: string;
        /** bubble: the sizes. */
        size?: string;
        /** '#RRGGBB'; the Office palette by default. */
        color?: string;
    }

    interface ChartAxis {
        title?: string;
        min?: number;
        max?: number;
    }

    /** A chart (xlsx, xlsm and ods; xls, csv and tsv reject with UNSUPPORTED). */
    interface ChartSpec {
        type: ChartType;
        title?: string;
        /** An A1 range; scatter and bubble use the `x` of their series instead. */
        categories?: string;
        /** 1 to 255 series. */
        series: ChartSeries[];
        /** An A1 range, or a top-left cell with a size in pixels; placed beside the data when left out. */
        anchor?: string | { from: string, width?: number, height?: number };
        /** column, bar, area and line. */
        stacked?: boolean | 'percent';
        legend?: 'right' | 'top' | 'bottom' | 'left' | false;
        dataLabels?: boolean;
        axes?: { x?: ChartAxis, y?: ChartAxis };
        smooth?: boolean;
        /** doughnut: 0 to 100. */
        holeSize?: number;
        varyColors?: boolean;
    }

    /** `addChart` / `updateChart`: the index (from 1, in the drawing order of the sheet) and the frame name. */
    interface ChartRef {
        readonly index: number;
        readonly name: string;
    }

    interface ChartInfo extends ChartRef {
        /** 'other' for a type the plugin cannot draw (`supported` is false). */
        readonly type: ChartType | 'other';
        /** A 3-D chart, drawn flat. */
        readonly threeD: boolean;
        readonly title: string | null;
        /** The A1 area it covers. */
        readonly anchor: string;
        readonly categories: string | null;
        readonly series: Array<{ readonly name: string | null, readonly values: string | null, readonly x: string | null, readonly size: string | null }>;
        readonly supported: boolean;
    }

    interface API {
        readonly XlsxError: XlsxErrorConstructor;
        /** Whether the 3-Tally Sheet plugin is installed, enabled and compatible. */
        isAvailable(): XlsxPromise<boolean>;
        info(path: string, options?: SourceOptions | null): XlsxPromise<SheetFileInfo>;
        infoAsync(path: string, options?: SourceOptions | null): XlsxPromise<SheetFileInfo>;
        sheetNames(path: string, options?: SourceOptions | null): XlsxPromise<string[]>;
        sheetNamesAsync(path: string, options?: SourceOptions | null): XlsxPromise<string[]>;
        /** More than 1,000,000 cells reject with LIMIT_EXCEEDED; `Sheet.eachRow` streams any size. */
        read(path: string, options?: ReadOptions | null): XlsxPromise<any[]>;
        readAsync(path: string, options?: ReadOptions | null): XlsxPromise<any[]>;
        readAll(path: string, options?: ReadAllOptions | null): XlsxPromise<Record<string, any[]>>;
        readAllAsync(path: string, options?: ReadAllOptions | null): XlsxPromise<Record<string, any[]>>;
        write(path: string, rows: Rows, options?: (WriteOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        writeAsync(path: string, rows: Rows, options?: (WriteOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        writeAll(path: string, sheets: Record<string, Rows>, options?: (WriteAllOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        writeAllAsync(path: string, sheets: Record<string, Rows>, options?: (WriteAllOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        /** Layout options apply to the appended rows; an existing csv / tsv file takes none. */
        append(path: string, rows: Rows, options?: (AppendOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        appendAsync(path: string, rows: Rows, options?: (AppendOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        convert(input: string, output: Output, options?: (ConvertOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        convert(input: string, options?: ConvertOptions & ProgressOptions): XlsxPromise<SheetResult>;
        convertAsync(input: string, output: Output, options?: (ConvertOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        convertAsync(input: string, options?: ConvertOptions & ProgressOptions): XlsxPromise<SheetResult>;
        toCsv(input: string, output: Output, options?: (ToCsvOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        toCsv(input: string, options?: ToCsvOptions & ProgressOptions): XlsxPromise<SheetResult>;
        toCsvAsync(input: string, output: Output, options?: (ToCsvOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        toCsvAsync(input: string, options?: ToCsvOptions & ProgressOptions): XlsxPromise<SheetResult>;
        /** 2 to 64 inputs. */
        merge(inputs: string[], output: Output, options?: (MergeOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        merge(inputs: string[], options?: MergeOptions & ProgressOptions): XlsxPromise<SheetResult>;
        mergeAsync(inputs: string[], output: Output, options?: (MergeOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        mergeAsync(inputs: string[], options?: MergeOptions & ProgressOptions): XlsxPromise<SheetResult>;
        /** At most 256 outputs in `outputDir` (a new directory by default). */
        split(path: string, outputDir: Output, options?: (SplitOptions & ProgressOptions) | null): XlsxPromise<SplitResult>;
        split(path: string, options?: SplitOptions & ProgressOptions): XlsxPromise<SplitResult>;
        splitAsync(path: string, outputDir: Output, options?: (SplitOptions & ProgressOptions) | null): XlsxPromise<SplitResult>;
        splitAsync(path: string, options?: SplitOptions & ProgressOptions): XlsxPromise<SplitResult>;
        dedupe(path: string, output: Output, options?: (DedupeOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        dedupe(path: string, options?: DedupeOptions & ProgressOptions): XlsxPromise<SheetResult>;
        dedupeAsync(path: string, output: Output, options?: (DedupeOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        dedupeAsync(path: string, options?: DedupeOptions & ProgressOptions): XlsxPromise<SheetResult>;
        recalc(path: string, options?: (RecalcOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        recalcAsync(path: string, options?: (RecalcOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        encrypt(path: string, output: Output, options: CryptOptions & ProgressOptions): XlsxPromise<SheetResult>;
        encrypt(path: string, options: CryptOptions & ProgressOptions): XlsxPromise<SheetResult>;
        encryptAsync(path: string, output: Output, options: CryptOptions & ProgressOptions): XlsxPromise<SheetResult>;
        encryptAsync(path: string, options: CryptOptions & ProgressOptions): XlsxPromise<SheetResult>;
        /** `password` opens the input. */
        decrypt(path: string, output: Output, options: CryptOptions & ProgressOptions): XlsxPromise<SheetResult>;
        decrypt(path: string, options: CryptOptions & ProgressOptions): XlsxPromise<SheetResult>;
        decryptAsync(path: string, output: Output, options: CryptOptions & ProgressOptions): XlsxPromise<SheetResult>;
        decryptAsync(path: string, options: CryptOptions & ProgressOptions): XlsxPromise<SheetResult>;
        sniff(path: string, options?: ProgressOptions | null): XlsxPromise<SniffResult>;
        sniffAsync(path: string, options?: ProgressOptions | null): XlsxPromise<SniffResult>;
        /** Keeps the workbook open in the plugin until `close()` or the end of the execution (16 per script at most). */
        open(path: string, options?: OpenOptions | null): XlsxPromise<Workbook>;
        openAsync(path: string, options?: OpenOptions | null): XlsxPromise<Workbook>;
        /** A workbook in memory; `save(output)` writes it. */
        create(options?: CreateOptions | null): XlsxPromise<Workbook>;
        createAsync(options?: CreateOptions | null): XlsxPromise<Workbook>;
        /** A streaming writer (xlsx, xlsm, csv or tsv); the end of the execution discards an unfinished file. */
        createWriter(output: string, options?: WriterOptions | null): XlsxPromise<Writer>;
        createWriterAsync(output: string, options?: WriterOptions | null): XlsxPromise<Writer>;
        /**
         * Opens the plugin's viewer on a file or on rows; an open session keeps the script alive until its `close` event.
         * While the viewer shows the previous session of the same thread (the main thread or one Worker), the new one replaces it in place (AutoJs6 need not be
         * in the foreground) and the previous session ends with reason 'replaced'.
         */
        view(pathOrRows: string | Rows, options?: ViewOptions | null): XlsxPromise<SheetViewSession>;
        viewAsync(pathOrRows: string | Rows, options?: ViewOptions | null): XlsxPromise<SheetViewSession>;
        /**
         * Fills a template with `data` into `output` (xlsx, xlsm, xls or ods: `format`, else the output's extension, else the template's format);
         * `onProgress` may also ride on `data` when no options follow.
         */
        fill(template: string, output: Output, data: object, options?: (FillOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        fillAsync(template: string, output: Output, data: object, options?: (FillOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        /** Draws a range of a file or rows as an image file; without an output, an image handle of the runtime (single page, png). */
        renderImage(source: string | Rows, output: string, options?: (RenderOptions & ProgressOptions) | null): XlsxPromise<RenderResult | PagedRenderResult>;
        renderImage(source: string | Rows, options?: (RenderOptions & ProgressOptions) | null): XlsxPromise<ImageHandle>;
        renderImageAsync(source: string | Rows, output: string, options?: (RenderOptions & ProgressOptions) | null): XlsxPromise<RenderResult | PagedRenderResult>;
        renderImageAsync(source: string | Rows, options?: (RenderOptions & ProgressOptions) | null): XlsxPromise<ImageHandle>;
    }

    interface WorkbookProperties {
        readonly format: Format | string;
        readonly mode: 'full' | 'stream' | string | null;
        readonly isClosed: boolean;
    }

    interface SaveOptions {
        /** A string encrypts the output; `null` or `''` removes the encryption; left out, the file keeps its own. */
        password?: string | null;
        /** The output's extension by default. */
        format?: Format;
        /** Default true. */
        evaluate?: boolean;
    }

    /** Calls after `close()` reject with SESSION_CLOSED; a `mode: 'stream'` workbook answers READ_ONLY to edits. */
    interface Workbook {
        readonly format: Format | string;
        /** null for a workbook made by `create`. */
        readonly mode: 'full' | 'stream' | string | null;
        readonly isClosed: boolean;
        info(): XlsxPromise<SheetFileInfo>;
        infoAsync(): XlsxPromise<SheetFileInfo>;
        sheetNames(): XlsxPromise<string[]>;
        sheetNamesAsync(): XlsxPromise<string[]>;
        sheet(nameOrIndex: SheetRef): XlsxPromise<Sheet>;
        sheetAsync(nameOrIndex: SheetRef): XlsxPromise<Sheet>;
        addSheet(name: string, options?: { index?: number } | null): XlsxPromise<Sheet>;
        addSheetAsync(name: string, options?: { index?: number } | null): XlsxPromise<Sheet>;
        removeSheet(nameOrIndex: SheetRef): XlsxPromise<void>;
        removeSheetAsync(nameOrIndex: SheetRef): XlsxPromise<void>;
        renameSheet(nameOrIndex: SheetRef, name: string): XlsxPromise<void>;
        renameSheetAsync(nameOrIndex: SheetRef, name: string): XlsxPromise<void>;
        copySheet(nameOrIndex: SheetRef, name: string): XlsxPromise<Sheet>;
        copySheetAsync(nameOrIndex: SheetRef, name: string): XlsxPromise<Sheet>;
        moveSheet(nameOrIndex: SheetRef, index: number): XlsxPromise<void>;
        moveSheetAsync(nameOrIndex: SheetRef, index: number): XlsxPromise<void>;
        setSheetHidden(nameOrIndex: SheetRef, hidden: boolean): XlsxPromise<void>;
        setSheetHiddenAsync(nameOrIndex: SheetRef, hidden: boolean): XlsxPromise<void>;
        /** Answers a style id for `Sheet.setStyle` and the `style` of cells and rows. */
        createStyle(spec: StyleSpec): XlsxPromise<number>;
        createStyleAsync(spec: StyleSpec): XlsxPromise<number>;
        recalc(): XlsxPromise<RecalcSummary>;
        recalcAsync(): XlsxPromise<RecalcSummary>;
        /** Without `output` saves back to the opened file (not for streams or workbooks in memory). */
        save(output: Output, options?: (SaveOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        save(options?: SaveOptions & ProgressOptions): XlsxPromise<SheetResult>;
        saveAsync(output: Output, options?: (SaveOptions & ProgressOptions) | null): XlsxPromise<SheetResult>;
        saveAsync(options?: SaveOptions & ProgressOptions): XlsxPromise<SheetResult>;
        properties(): XlsxPromise<WorkbookProperties>;
        /** Idempotent: the same Promise on every call, after the calls before it; it never rejects. */
        close(): Promise<void>;
        closeAsync(): Promise<void>;
        toString(): string;
    }

    interface SheetProperties {
        readonly name: string;
        readonly index: number;
        readonly rows: number;
        readonly cols: number;
        readonly dimension: string | null;
    }

    interface EachRowOptions {
        /** Rows per chunk, 1 to 1000; default 1000. */
        batch?: number;
        from?: number;
        to?: number;
        range?: string;
        header?: boolean;
        cells?: boolean;
        formatted?: boolean;
        blankRows?: boolean;
        trim?: boolean;
    }

    interface RowChunk {
        readonly rows: any[];
        readonly startRow: number;
    }

    /** A `for await` loop's `break` (or `cancel()`) stops the reader. */
    interface RowIterator extends AsyncIterableIterator<RowChunk> {
        cancel(): boolean;
    }

    interface FindOptions {
        regex?: boolean;
        caseSensitive?: boolean;
        range?: string;
        /** 1 to 1000; default 100. */
        limit?: number;
        offset?: number;
    }

    interface FindHit {
        readonly sheet: string;
        readonly ref: string;
        readonly row: number;
        readonly col: number;
        readonly text: string;
    }

    /** `'min'`, `'max'`, or a threshold of a color scale, data bar or icon set. */
    type RulePoint = 'min' | 'max' | { type: 'num' | 'percent' | 'percentile' | 'formula', value: number | string, gte?: boolean };

    /** Rule styles take only `font.color`, `font.bold`, `font.italic`, `fill`, `border` and `numFmt`. */
    interface RuleBase {
        priority?: number;
        stopIfTrue?: boolean;
    }

    /** A rule read back by `conditionalFormats()` / `validations()`. */
    interface RuleEntry<R> {
        /** The ranges of the rule, separated by spaces. */
        readonly range: string;
        readonly rule: R;
    }

    type CellIsOperator = 'between' | 'notBetween' | 'eq' | 'ne' | 'gt' | 'lt' | 'ge' | 'le' | string;

    /** Appendix B.7 (xls supports only cellIs and expression); a rule read back without a mapping is `{ type: 'unknown', description }`. */
    type ConditionalFormatRule =
        | RuleBase & { type: 'cellIs', operator?: CellIsOperator, value: number | string, value2?: number | string, style?: StyleSpec }
        | RuleBase & { type: 'expression', formula: string, style?: StyleSpec }
        | RuleBase & { type: 'top10', rank?: number, bottom?: boolean, percent?: boolean, style?: StyleSpec }
        | RuleBase & { type: 'duplicateValues' | 'uniqueValues', style?: StyleSpec }
        | RuleBase & { type: 'colorScale', colors: string[], points?: RulePoint[] }
        | RuleBase & { type: 'dataBar', color?: string, showValue?: boolean, points?: RulePoint[] }
        | RuleBase & { type: 'iconSet', set?: string, reverse?: boolean, showValue?: boolean, points?: RulePoint[] }
        | RuleBase & { type: 'unknown', readonly description: string };

    interface ValidationBase {
        /** Default true. */
        allowBlank?: boolean;
        prompt?: { title?: string, text?: string } | false;
        error?: { title?: string, text?: string, style?: 'stop' | 'warning' | 'info' } | false;
    }

    /** Appendix B.7 (csv / tsv none). */
    type ValidationRule =
        | ValidationBase & { type: 'list', values?: string[], formula?: string, showDropdown?: boolean }
        | ValidationBase & { type: 'whole' | 'decimal' | 'date' | 'time' | 'textLength', operator?: CellIsOperator, min?: number | string | Date, max?: number | string | Date, value?: number | string | Date }
        | ValidationBase & { type: 'custom', formula: string }
        | ValidationBase & { type: 'any' }
        | ValidationBase & { type: 'unknown', readonly description: string };

    /** `name` follows renames; `properties()` answers every live figure at once. */
    interface Sheet {
        readonly name: string;
        /**
         * As the Rhino live properties, each read of `index` / `rows` / `cols` / `dimension` asks the plugin again after the
         * calls before it; in Node.js and Bun the read answers a Promise of the figure.
         */
        readonly index: XlsxPromise<number>;
        readonly rows: XlsxPromise<number>;
        readonly cols: XlsxPromise<number>;
        readonly dimension: XlsxPromise<string | null>;
        read(options?: SheetReadOptions | null): XlsxPromise<any[]>;
        readAsync(options?: SheetReadOptions | null): XlsxPromise<any[]>;
        cell(ref: string, options?: { cells?: boolean, formatted?: boolean } | null): XlsxPromise<CellValue | CellDetail>;
        cell(row: number, col: ColumnRef, options?: { cells?: boolean, formatted?: boolean } | null): XlsxPromise<CellValue | CellDetail>;
        cellAsync(ref: string, options?: { cells?: boolean, formatted?: boolean } | null): XlsxPromise<CellValue | CellDetail>;
        cellAsync(row: number, col: ColumnRef, options?: { cells?: boolean, formatted?: boolean } | null): XlsxPromise<CellValue | CellDetail>;
        set(ref: string, value: CellInput): XlsxPromise<void>;
        setAsync(ref: string, value: CellInput): XlsxPromise<void>;
        /** Answers the rows written. */
        setRows(startRow: number, rows: Rows, options?: { style?: number | StyleSpec, dateFormat?: string, formulas?: boolean } | null): XlsxPromise<number>;
        setRowsAsync(startRow: number, rows: Rows, options?: { style?: number | StyleSpec, dateFormat?: string, formulas?: boolean } | null): XlsxPromise<number>;
        /** Writes rows after the last row; answers the rows written. */
        append(rows: Rows): XlsxPromise<number>;
        appendAsync(rows: Rows): XlsxPromise<number>;
        insertRows(at: number, count?: number): XlsxPromise<void>;
        insertRowsAsync(at: number, count?: number): XlsxPromise<void>;
        deleteRows(at: number, count?: number): XlsxPromise<void>;
        deleteRowsAsync(at: number, count?: number): XlsxPromise<void>;
        insertColumns(at: ColumnRef, count?: number): XlsxPromise<void>;
        insertColumnsAsync(at: ColumnRef, count?: number): XlsxPromise<void>;
        deleteColumns(at: ColumnRef, count?: number): XlsxPromise<void>;
        deleteColumnsAsync(at: ColumnRef, count?: number): XlsxPromise<void>;
        /** Clears the values of a range, or of the whole sheet. */
        clear(range?: string | null): XlsxPromise<void>;
        clearAsync(range?: string | null): XlsxPromise<void>;
        /** Lays a spec over the cells' styles (or replaces them with a style id); answers the style id. */
        setStyle(range: string, style: number | StyleSpec): XlsxPromise<number>;
        setStyleAsync(range: string, style: number | StyleSpec): XlsxPromise<number>;
        setColumnWidth(col: ColumnRef, width: ColumnWidth): XlsxPromise<void>;
        setColumnWidthAsync(col: ColumnRef, width: ColumnWidth): XlsxPromise<void>;
        setRowHeight(row: number, height: number): XlsxPromise<void>;
        setRowHeightAsync(row: number, height: number): XlsxPromise<void>;
        merge(range: string): XlsxPromise<void>;
        mergeAsync(range: string): XlsxPromise<void>;
        unmerge(range: string): XlsxPromise<void>;
        unmergeAsync(range: string): XlsxPromise<void>;
        merges(): XlsxPromise<string[]>;
        mergesAsync(): XlsxPromise<string[]>;
        /** `freeze(0)` unfreezes. */
        freeze(rows: number, cols?: number): XlsxPromise<void>;
        freezeAsync(rows: number, cols?: number): XlsxPromise<void>;
        /** An A1 range, or `true` / `'*'` for the used range. */
        autoFilter(range: true | string): XlsxPromise<void>;
        autoFilterAsync(range: true | string): XlsxPromise<void>;
        setHyperlink(ref: string, url: string, options?: { label?: string } | null): XlsxPromise<void>;
        setHyperlinkAsync(ref: string, url: string, options?: { label?: string } | null): XlsxPromise<void>;
        setComment(ref: string, text: string, options?: { author?: string } | null): XlsxPromise<void>;
        setCommentAsync(ref: string, text: string, options?: { author?: string } | null): XlsxPromise<void>;
        addImage(path: string, options: { from: string, to?: string, width?: number, height?: number }): XlsxPromise<void>;
        addImageAsync(path: string, options: { from: string, to?: string, width?: number, height?: number }): XlsxPromise<void>;
        addConditionalFormat(range: string, rule: ConditionalFormatRule): XlsxPromise<void>;
        addConditionalFormatAsync(range: string, rule: ConditionalFormatRule): XlsxPromise<void>;
        conditionalFormats(): XlsxPromise<RuleEntry<ConditionalFormatRule>[]>;
        conditionalFormatsAsync(): XlsxPromise<RuleEntry<ConditionalFormatRule>[]>;
        addValidation(range: string, rule: ValidationRule): XlsxPromise<void>;
        addValidationAsync(range: string, rule: ValidationRule): XlsxPromise<void>;
        validations(): XlsxPromise<RuleEntry<ValidationRule>[]>;
        validationsAsync(): XlsxPromise<RuleEntry<ValidationRule>[]>;
        /** Removes the conditional formats and validations touching a range; answers how many. */
        clearRules(range: string): XlsxPromise<number>;
        clearRulesAsync(range: string): XlsxPromise<number>;
        find(keyword: string, options?: FindOptions | null): XlsxPromise<FindHit[]>;
        findAsync(keyword: string, options?: FindOptions | null): XlsxPromise<FindHit[]>;
        sort(col: ColumnRef, options?: { desc?: boolean, hasHeader?: boolean, range?: string } | null): XlsxPromise<void>;
        sortAsync(col: ColumnRef, options?: { desc?: boolean, hasHeader?: boolean, range?: string } | null): XlsxPromise<void>;
        /**
         * Streams the sheet: with a callback, answers the rows delivered (a callback answering false stops, a Promise it
         * answers is awaited); without one, an async iterator of chunks that starts at its first `next()`. A consumer two
         * chunks behind pauses the reader.
         */
        eachRow(callback: (rows: any[], startRow: number) => unknown, options?: EachRowOptions | null): XlsxPromise<number>;
        eachRow(options?: EachRowOptions | null): RowIterator;
        eachRowAsync(callback: (rows: any[], startRow: number) => unknown, options?: EachRowOptions | null): XlsxPromise<number>;
        eachRowAsync(options?: EachRowOptions | null): RowIterator;
        properties(): XlsxPromise<SheetProperties>;
        /** Draws the sheet as it is in memory (unsaved changes included); without an output, an image handle of the runtime. */
        renderImage(output: string, options?: (SheetRenderOptions & ProgressOptions) | null): XlsxPromise<RenderResult | PagedRenderResult>;
        renderImage(options?: (SheetRenderOptions & ProgressOptions) | null): XlsxPromise<ImageHandle>;
        renderImageAsync(output: string, options?: (SheetRenderOptions & ProgressOptions) | null): XlsxPromise<RenderResult | PagedRenderResult>;
        renderImageAsync(options?: (SheetRenderOptions & ProgressOptions) | null): XlsxPromise<ImageHandle>;
        addChart(spec: ChartSpec): XlsxPromise<ChartRef>;
        addChartAsync(spec: ChartSpec): XlsxPromise<ChartRef>;
        /** A workbook opened for streaming reads rejects with UNSUPPORTED. */
        charts(): XlsxPromise<ChartInfo[]>;
        chartsAsync(): XlsxPromise<ChartInfo[]>;
        /** The charts after it move up by one. */
        removeChart(index: number): XlsxPromise<void>;
        removeChartAsync(index: number): XlsxPromise<void>;
        /** The keys given replace those of the chart; a chart that is not `supported` rejects with UNSUPPORTED. */
        updateChart(index: number, spec: Partial<ChartSpec>): XlsxPromise<ChartRef>;
        updateChartAsync(index: number, spec: Partial<ChartSpec>): XlsxPromise<ChartRef>;
        toString(): string;
    }

    /**
     * Rows of `addRow` without options leave in chunks of 1000; `rowCount` counts the rows added so far (header rows not
     * counted). A call that fails keeps the rows the plugin did not take: the next call sends them first, and `rowCount`
     * counts them once (a host without that count keeps every row of the failed call). Wait for a call before retrying it.
     * Calls not awaited keep the script order: after a failed or cancelled send the later calls wait for the host to tell
     * the rows it took. A cancelled send rejects with CANCELLED once the host answered; the rows the plugin took before
     * the cancel stay counted and are not sent again (a host without that count is given up after 30 s as if it took none).
     * After `close()` (whether it succeeds or not) or `abort()`, every call but `abort()` rejects with SESSION_CLOSED and
     * `rowCount` stays. A csv / tsv target has one sheet.
     */
    interface Writer {
        readonly format: Format | string;
        readonly rowCount: number;
        /** Starts a new sheet (workbooks only). */
        addSheet(name: string, options?: WriterSheetOptions | null): XlsxPromise<void>;
        addSheetAsync(name: string, options?: WriterSheetOptions | null): XlsxPromise<void>;
        /** A row with its own `style` is sent alone. */
        addRow(values: CellInput[] | { [column: string]: CellInput }, options?: { style?: StyleSpec } | null): XlsxPromise<void>;
        addRowAsync(values: CellInput[] | { [column: string]: CellInput }, options?: { style?: StyleSpec } | null): XlsxPromise<void>;
        addRows(rows: Rows): XlsxPromise<void>;
        addRowsAsync(rows: Rows): XlsxPromise<void>;
        close(options?: ProgressOptions | null): XlsxPromise<SheetResult>;
        closeAsync(options?: ProgressOptions | null): XlsxPromise<SheetResult>;
        /** Discards the file; idempotent. */
        abort(): XlsxPromise<void>;
        abortAsync(): XlsxPromise<void>;
        /** A chart on the current sheet (xlsx / xlsm); the rows waiting here are sent first, so its ranges see them. */
        addChart(spec: ChartSpec): XlsxPromise<ChartRef>;
        addChartAsync(spec: ChartSpec): XlsxPromise<ChartRef>;
        toString(): string;
    }

    interface SelectEvent {
        readonly sheet: string;
        readonly row: number;
        /** 0 when a whole row was selected. */
        readonly col: number;
        readonly values: CellValue[];
    }

    /** `finished` after `close({finish: true})`, `overflow` when the script stopped taking events, `error` when the bridge failed. */
    type CloseReason = 'closed' | 'finished' | 'replaced' | 'timeout' | 'overflow' | 'error' | string;

    interface CloseEvent {
        readonly reason: CloseReason;
    }

    interface ViewState {
        readonly sheet: string | null;
        readonly row: number;
        readonly col: number;
        readonly rows: number;
        readonly cols: number;
        readonly token: string | null;
        /** Whether the viewer is on screen. */
        readonly visible: boolean;
    }

    type ViewListener = (this: SheetViewSession, ...args: any[]) => void;

    /**
     * The viewer's `select` / `close` events wait (32 per name at most) until a listener is added. The listener members
     * follow AutoJs6's EventEmitter: `emitSticky` keeps its arguments for the later `on` / `addListener` / `once` (called
     * at once; a `once` listener is then not added), at most `getMaxListeners()` listeners of a name (10, 0 for no limit),
     * `newListener` / `removeListener` events, and `getTimer()` is `null`.
     */
    interface SheetViewSession {
        readonly isClosed: boolean;
        readonly reason: CloseReason | null;
        addListener(event: 'select', listener: (this: SheetViewSession, event: SelectEvent) => void): this;
        addListener(event: 'close', listener: (this: SheetViewSession, event: CloseEvent) => void): this;
        addListener(event: string, listener: ViewListener): this;
        on(event: 'select', listener: (this: SheetViewSession, event: SelectEvent) => void): this;
        on(event: 'close', listener: (this: SheetViewSession, event: CloseEvent) => void): this;
        on(event: string, listener: ViewListener): this;
        once(event: 'select', listener: (this: SheetViewSession, event: SelectEvent) => void): this;
        once(event: 'close', listener: (this: SheetViewSession, event: CloseEvent) => void): this;
        once(event: string, listener: ViewListener): this;
        /** Adds before the other listeners of the name; sticky arguments are not applied. */
        prependListener(event: 'select', listener: (this: SheetViewSession, event: SelectEvent) => void): this;
        prependListener(event: 'close', listener: (this: SheetViewSession, event: CloseEvent) => void): this;
        prependListener(event: string, listener: ViewListener): this;
        prependOnceListener(event: 'select', listener: (this: SheetViewSession, event: SelectEvent) => void): this;
        prependOnceListener(event: 'close', listener: (this: SheetViewSession, event: CloseEvent) => void): this;
        prependOnceListener(event: string, listener: ViewListener): this;
        removeListener(event: string, listener: (...args: any[]) => void): this;
        off(event: string, listener: (...args: any[]) => void): this;
        removeAllListeners(event?: string): this;
        /** Calls the listeners of the name in order with these arguments; whether there was one. */
        emit(event: string, ...args: any[]): boolean;
        /** Emits, then keeps the arguments for the listeners added later with `on` / `addListener` / `once`. */
        emitSticky(event: string, ...args: any[]): boolean;
        /** The names that had a listener, until `removeAllListeners`. */
        eventNames(): string[];
        listenerCount(event: string): number;
        listeners(event: string): Array<(...args: any[]) => void>;
        getMaxListeners(): number;
        setMaxListeners(maxListeners: number): this;
        /** Always `null`: the session has no timer of its own. */
        getTimer(): null;
        update(rowsOrPath: string | Rows): XlsxPromise<SheetViewSession>;
        /** Moves the selection to a row (from 1) without a `select` event. */
        select(row: number): XlsxPromise<SheetViewSession>;
        state(): XlsxPromise<ViewState>;
        /** `finish: true` also closes the viewer screen; a closed session answers at once. */
        close(options?: { finish?: boolean } | null): XlsxPromise<SheetViewSession>;
        toString(): string;
    }
  }
// END GENERATED XLSX TYPES

export interface HostClient {
  readonly ai: RuntimeAi.API;
  readonly flow: RuntimeFlow.API;
  readonly mail: RuntimeMail.API;
  readonly epub: RuntimeEpub.API;
  readonly gallery: RuntimeGallery.API;
  /** Rhino's camera through 3-Prism Camera; needs camera.control only, frames are recycled with it (Q31 (b)). */
  readonly camera: RuntimeCamera.API;
  /** Rhino's video / audio: recording by AutoJs6, processing by 3-Slate Studio; needs mediastudio.control, and recording
   *  screen.capture with screen.record (sound: screen.record.microphone or screen.record.playback). */
  readonly video: RuntimeVideo.API;
  readonly audio: RuntimeAudio.API;
  /** Rhino's pdf through 3-Paper PDF; needs pdf.control, and a text with ocr true or 'always' also ocr.control. */
  readonly pdf: RuntimePdf.API;
  /** Rhino's xlsx through 3-Tally Sheet; needs xlsx.control for every operation, reading, writing and the viewer. */
  readonly xlsx: RuntimeXlsx.API;
  readonly speech: RuntimeSpeech.API;
  readonly tts: RuntimeTts.API;
  readonly java: RuntimeJava.API;
  /** AutoJs6 util / species / global data functions / s13n / cvt / fmt / jsox, computed locally as in Rhino; util.java, s13n.point / throwable and morse vibration use the Java facade (java.interop). */
  readonly util: RuntimeUtil.UtilModule;
  readonly species: RuntimeSpecies.SpeciesModule;
  /** Rhino's global functions: the data functions of the JS tools core and the system functions (current*, waitFor*, exit / stop, requires*, setScreenMetrics, WIDTH / HEIGHT, getClip / setClip, sleep / wait), the toast family's (toastLog and the rest, isUiThread) and the automation family's (AutomationGlobals). */
  readonly global: RuntimeGlobal.GlobalModule & RuntimeSystem.SystemModule & ToastGlobals & AutomationGlobals & UiFamilyGlobals & {
    /**
     * Puts the system functions, R, the toast globals (ToastGlobals), the automation globals (AutomationGlobals) and the web globals with ComposeError (UiFamilyGlobals) on target (globalThis by default) as Rhino's globals, for the calling thread (call
     * it in each Worker too): accessors over these members, assigning one replaces it; names target already has are left
     * alone. Returns the installed names. Not enumerable on host.global.
     */
    install(target?: object): readonly string[];
  };
  readonly s13n: RuntimeS13n.S13nModule;
  readonly cvt: RuntimeConverter.ConverterModule;
  readonly fmt: RuntimeFormatter.FormatterModule;
  readonly jsox: RuntimeJsox.JsoxModule;
  readonly android: RuntimeAndroid.AndroidModule;
  /** Rhino's colors and Color, computed locally (the shared JS tools core); the Paint / theme helpers use android.objects, the Java array forms the Java facade. */
  readonly colors: RuntimeColors.ColorsModule;
  /** Rhino's zip (zip4j in the host) over the Java facade (java.interop); relative paths resolve against the host's script directory (files.control). */
  readonly zip: RuntimeZip.ZipModule;
  /** Rhino's mime, computed locally. */
  readonly mime: RuntimeMime.MimeModule;
  /** Rhino's timing recorder, computed locally per thread (the Node runtime's audio recorder members are not in Bun). */
  readonly recorder: ((key?: unknown, timestamp?: unknown) => number) & Omit<RuntimeRecorder.RecorderModule, "getStatus" | "start" | "stop">;
  readonly tasks: RuntimeTasks.TasksModule;
  /**
   * Rhino's system information family (api-coverage P4.1b). The version fields are synchronous (the host info snapshot);
   * the rest asks the host: autojs.control (setRootMode / restart / exit also autojs.manage), installer.control
   * (install / uninstall / setDefault / sessions also installer.mutate), memory.control (dumpHeap also memory.dump),
   * settings.control (setEnabled also settings.write, export files.control), sysprops.control, device.control and
   * device.power for powerManager. A call whose grants are off rejects NOT_GRANTED with missingCapabilities.
   */
  readonly autojs: RuntimeAutojs.AutojsModule;
  readonly installer: RuntimeInstaller.InstallerModule;
  readonly memory: RuntimeMemory.MemoryModule;
  readonly settings: RuntimeSettings.SettingsModule;
  readonly sysprops: RuntimeSysprops.SyspropsModule;
  readonly powerManager: RuntimePowerManager.PowerManagerModule;
  /** Rhino's engines as the host sees its executions (engines.control; execScript* also engines.exec). myEngine is this execution. */
  readonly engines: RuntimeEngines.EnginesModule;
  /** Rhino's plugins.extend* (the built-ins of this thread) and plugins.tools (plugintools.control; USER_GRANTED providers included as in Rhino). */
  readonly plugins: RuntimePlugins.PluginsModule;
  readonly events: RuntimeEvents.EventsModule;
  readonly notifications: RuntimeNotifications.NotificationsModule;
  readonly shell: RuntimeShell.ShellModule;
  readonly shizuku: RuntimeShell.ShizukuModule;
  readonly sensors: RuntimeSensors.SensorsModule;
  readonly database: RuntimeDatabase.DatabaseModule;
  readonly sqlite: RuntimeSqlite.SQLiteModule;
  readonly files: RuntimeFiles.FilesModule;
  /** Node's mediainfo module (MediaInfo plugin), with Rhino's snapshot and schema constants; needs mediainfo.control. */
  readonly mediainfo: RuntimeMediainfo.MediainfoModule;
  readonly storage: RuntimeStorage.StorageModule;
  readonly storages: RuntimeStorage.StorageModule;
  readonly app: RuntimeApp.AppModule;
  readonly accessibility: RuntimeAccessibility.AccessibilityModule;
  readonly clipboard: RuntimeClipboard.ClipboardModule;
  readonly sdkVersion: 1;
  readonly bridgeVersion: 1;
  readonly capabilities: readonly string[];
  readonly limits: Readonly<{
    maxRequestBytes: number; maxResultBytes: number; maxCallsPerExecution: number;
    maxConcurrentCalls: number; callTimeoutMillis: number;
  }>;
  hasCapability(capability: string): boolean;
  /** Raw calls still obey the same host grants and method validation. No generic Node bridge is exposed. */
  call(capability: string, payload?: { readonly [key: string]: JsonValue }): Promise<{ [key: string]: JsonValue }>;
  readonly toast: HostToast;
  /**
   * Async device methods; info() preserves the original small snapshot, getInfo() returns the full live snapshot. The
   * snapshot members are synchronous with device.info (DeviceSnapshotFields).
   */
  readonly device: Omit<RuntimeDevice.DeviceModule, "info" | "roms" | DeviceSnapshotMember> & DeviceSnapshotFields & { info(): Promise<DeviceInfo> };
  /** Rhino's media module and the playback sessions (MediaModule). */
  readonly media: MediaModule;
  readonly dialogs: RuntimeDialogs.DialogsModule;
  readonly ui: RuntimeUi.UiModule;
  readonly compose: RuntimeCompose.Api;
  /**
   * Rhino's floaty (AutoJs6 api-coverage P4.3, Q173 (a)): floaty.control, rawWindow also floaty.raw, RawWindow.setTouchable
   * floaty.touch; the views of a window are its own (ui.layout is not needed); getClip needs clipboard.control.
   */
  readonly floaty: RuntimeFloaty.FloatyModule;
  /**
   * Rhino's web (Q174 (a)): newWebSocket and ByteString run here (Bun's WebSocket, no grant); the injectable WebView and client
   * are ui.layout views.
   */
  readonly web: RuntimeWeb.WebModule;
  /** Rhino's terminal (terminal.control, Q3 (a)): exec / waitFor wait at most 15 min per call. */
  readonly terminal: RuntimeTerminal.TerminalModule;
  /** Rhino's key codes (KeysApi), local values. */
  readonly keys: KeysApi;
  /**
   * Rhino's automation family (api-coverage P4.4): automator and auto need accessibility.control (press / swipe / gesture*
   * also accessibility.gesture, auto.start / stop / enable / disable / launchSettings / clearCache accessibility.service,
   * automator.captureScreen screen.capture); threads, continuation, timers and the selector functions are local; yolo needs
   * yolo.control, ocr ocr.control, barcode and qrcode barcode.control. A call whose grants are off rejects NOT_GRANTED with
   * missingCapabilities.
   */
  readonly automator: RuntimeAutomator.AutomatorModule;
  readonly auto: RuntimeAuto.AutoModule;
  readonly threads: RuntimeThreads.ThreadsModule;
  readonly continuation: RuntimeContinuation.ContinuationModule;
  readonly timers: RuntimeTimers.RhinoTimersModule;
  readonly yolo: RuntimeYolo.YoloModule;
  readonly selector: RuntimeSelector.SelectorModule;
  readonly ocr: RuntimeOcr.OcrModule;
  readonly barcode: RuntimeBarcode.BarcodeModule;
  /** Rhino's qrcode: barcode limited to QR codes. */
  readonly qrcode: RuntimeBarcode.BarcodeModule;
  readonly pinyin: PinyinApi;
  readonly pinyin4j: Pinyin4jApi;
  readonly opencc: OpenccApi;
  readonly images: ImagesApi;
  readonly screenRecorder: ScreenRecorderApi;
  readonly coordinates: CoordinateApi;
  readonly console: HostConsole;
}
export interface HostClientOptions {
  readonly socket?: string;
  /** A Bun-compatible fetch, including its unix option; useful for transport adapters. */
  readonly fetch?: (url: string, init: {
    unix: string; signal: AbortSignal; method?: string; headers?: { "Content-Type": string }; body?: string;
  }) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;
}
export declare function createHostClient(options?: HostClientOptions): Promise<HostClient>;

// BEGIN GENERATED UI FAMILY TYPES
export namespace RuntimeFloaty {
    type NativeViewHandle = RuntimeUi.NativeViewHandle;
    type NativeViewToken = RuntimeUi.NativeViewToken;
    export interface WindowOptions extends RuntimeUi.UiBridgeCallOptions {}
    interface WindowBase {
      readonly id: string;
      readonly rootView: NativeViewHandle | null;
      readonly closed: boolean;
      findView(id: string): NativeViewHandle | null;
      /** Pixels; each read queries the host (a new Promise). */
      readonly x: Promise<number>;
      readonly y: Promise<number>;
      readonly width: Promise<number>;
      readonly height: Promise<number>;
      setPosition(x: number, y: number): Promise<void>;
      setSize(width: number, height: number): Promise<void>;
      requestFocus(): Promise<void>;
      disableFocus(): Promise<void>;
      /** Ends the execution when the window closes (the user's close button or close()). */
      exitOnClose(): void;
      close(): Promise<void>;
      readonly [id: string]: unknown;
    }
    export interface FloatyWindow extends WindowBase {
      isAdjustEnabled(): Promise<boolean>;
      setAdjustEnabled(enabled?: boolean): Promise<void>;
    }
    export interface RawWindow extends WindowBase {
      setTouchable(touchable?: boolean): Promise<void>;
    }
    export interface FloatyModule {
      window(layout: string | NativeViewToken, options?: WindowOptions): Promise<FloatyWindow>;
      rawWindow(layout: string | NativeViewToken, options?: WindowOptions): Promise<RawWindow>;
      /** Closes this execution's floaty windows; resolves with their count. */
      closeAll(): Promise<number>;
      hasPermission(): Promise<boolean>;
      checkPermission(): Promise<boolean>;
      /** Opens the system settings page; the user grants the permission there. */
      requestPermission(): Promise<void>;
      /** Resolves when granted, else opens the settings page and rejects (code ERR_AUTOJS6_FLOATY_PERMISSION). */
      ensurePermission(): Promise<void>;
      getClip(maxDelayAfterWindowReady?: number): Promise<string>;
    }
  }
export namespace RuntimeWeb {
    type NativeViewHandle = RuntimeUi.NativeViewHandle;
    export interface ByteString {
      utf8(): string;
      string(charset?: string): string;
      hex(): string;
      base64(): string;
      base64Url(): string;
      size(): number;
      getSize(): number;
      getByte(index: number): number;
      toByteArray(): Uint8Array;
      toAsciiLowercase(): ByteString;
      toAsciiUppercase(): ByteString;
      substring(begin?: number, end?: number): ByteString;
      startsWith(prefix: string | ByteString): boolean;
      endsWith(suffix: string | ByteString): boolean;
      indexOf(other: string | ByteString, fromIndex?: number): number;
      equals(other: unknown): boolean;
      toString(): string;
    }
    export interface ByteStringConstructor {
      readonly prototype: ByteString;
      of(...bytes: number[]): ByteString;
      encodeUtf8(text: string): ByteString;
      encodeString(text: string, charset?: string): ByteString;
      decodeHex(hex: string): ByteString;
      decodeBase64(base64: string): ByteString | null;
      from(value: string | ArrayBuffer | ArrayBufferView | readonly number[] | ByteString): ByteString;
    }
    export interface WebSocketOptions {
      headers?: Readonly<Record<string, string>>;
      protocols?: readonly string[];
      timeoutMs?: number;
    }
    type Listener = (...args: any[]) => void;
    export interface WebSocket {
      readonly url: string;
      /** Rhino's OkHttpClient; always null in Node. */
      readonly client: null;
      request(): { readonly url: string; readonly method: "GET"; readonly headers: Readonly<Record<string, string>> };
      /** Queues a text or binary message; false once closed. */
      send(data: string | ByteString | Uint8Array): boolean;
      close(code?: number, reason?: string): boolean;
      close(reason: string): boolean;
      cancel(): void;
      /** Bytes queued and not yet sent. */
      queueSize(): number;
      /** Cancels and reconnects (at most `maxRebuildTimes` times; then emits max_rebuilds). */
      rebuild(maxRebuildTimes?: number): void;
      /** Ends the execution when the socket closes (after `timeout` ms). */
      exitOnClose(exitOnCloseOrTimeout?: boolean | number): void;
      /** The timers of this thread (Rhino: the event thread's timer). */
      getTimer(): { setTimeout: typeof setTimeout; clearTimeout: typeof clearTimeout; setInterval: typeof setInterval; clearInterval: typeof clearInterval };
      /** Emits and remembers the arguments: a listener added later receives them at once. */
      emitSticky(event: string, ...args: unknown[]): boolean;
      on(event: string, listener: Listener): this;
      addListener(event: string, listener: Listener): this;
      once(event: string, listener: Listener): this;
      prependListener(event: string, listener: Listener): this;
      prependOnceListener(event: string, listener: Listener): this;
      off(event: string, listener: Listener): this;
      removeListener(event: string, listener: Listener): this;
      removeAllListeners(event?: string): this;
      setMaxListeners(count: number): this;
      emit(event: string, ...args: unknown[]): boolean;
      listeners(event: string): Function[];
      listenerCount(event: string): number;
      eventNames(): string[];
      getMaxListeners(): number;
    }
    /** A WebView native View handle with inject. */
    export type InjectableWebView = NativeViewHandle & {
      /** Evaluates the script in the page (after the first page finished); the callback and the Promise get the result as JSON text. */
      inject(script: string, callback?: (value: string | null) => void): Promise<string | null>;
    };
    /** A WebView client for setWebViewClient whose inject waits for the first page finished. */
    export interface InjectableWebClient {
      onPageFinished(this: NativeViewHandle, event: unknown): void;
      inject(script: string, callback?: (value: string | null) => void): Promise<string | null>;
      injectAndWait(script: string): Promise<string | null>;
    }
    export interface WebModule {
      readonly ByteString: ByteStringConstructor;
      newWebSocket(url: string, options?: WebSocketOptions): WebSocket;
      newInjectableWebView(url?: string): Promise<InjectableWebView>;
      newInjectableWebView(context: unknown, url?: string): Promise<InjectableWebView>;
      newInjectableWebClient(): InjectableWebClient;
    }
  }
export namespace RuntimeTerminal {
    export interface TerminalError extends Error {
      readonly name: "TerminalError";
      code: string;
      sessionId?: string;
    }
    export interface TerminalErrorConstructor {
      new(message?: string, code?: string, sessionId?: string): TerminalError;
      (message?: string, code?: string, sessionId?: string): TerminalError;
      readonly prototype: TerminalError;
    }
    export interface OpenOptions {
      cwd?: string;
      show?: boolean;
      [key: string]: unknown;
    }
    export interface ExecOptions {
      cwd?: string;
      timeout?: number;
      show?: boolean;
      [key: string]: unknown;
    }
    export interface TerminalSession {
      readonly id: string;
      readonly cwd?: string;
      readonly state?: string;
      readonly exitCode?: number | null;
      readonly [field: string]: unknown;
      isAlive(): Promise<boolean>;
      isAliveAsync(): Promise<boolean>;
      write(text: string): Promise<this>;
      writeAsync(text: string): Promise<this>;
      waitFor(pattern: string | RegExp, timeout?: number): Promise<string>;
      waitForAsync(pattern: string | RegExp, timeout?: number): Promise<string>;
      transcript(maxBytes?: number): Promise<string>;
      transcriptAsync(maxBytes?: number): Promise<string>;
      show(): Promise<this>;
      showAsync(): Promise<this>;
      close(): Promise<boolean>;
      closeAsync(): Promise<boolean>;
    }
    export interface TerminalModule {
      readonly TerminalError: TerminalErrorConstructor;
      open(options?: OpenOptions): Promise<TerminalSession>;
      openAsync(options?: OpenOptions): Promise<TerminalSession>;
      sessions(): Promise<TerminalSession[]>;
      sessionsAsync(): Promise<TerminalSession[]>;
      session(id: string): Promise<TerminalSession | null>;
      close(session: string | TerminalSession): Promise<boolean>;
      closeAsync(session: string | TerminalSession): Promise<boolean>;
      closeAll(): Promise<number>;
      closeAllAsync(): Promise<number>;
      show(session?: string | TerminalSession): Promise<void>;
      showAsync(session?: string | TerminalSession): Promise<void>;
      /** "available" | "not_installed" | "disabled" | "incompatible" | "unavailable" */
      state(): Promise<string>;
      isAvailable(): Promise<boolean>;
      isAvailableAsync(): Promise<boolean>;
      exec(command: string, options?: ExecOptions): Promise<unknown>;
      execAsync(command: string, options?: ExecOptions): Promise<unknown>;
      env(): Promise<Record<string, unknown>>;
      envAsync(): Promise<Record<string, unknown>>;
      readonly npm: {
        run(script: string, dir?: string | null, options?: ExecOptions): Promise<unknown>;
        runAsync(script: string, dir?: string | null, options?: ExecOptions): Promise<unknown>;
      };
    }
  }
export namespace RuntimeConsole {
  export interface ConsoleConfigurator {
    setSize(width: number, height: number): this;
    setPosition(x: number, y: number): this;
    setGravity(gravity?: number | null): this;
    setTitle(title?: unknown): this;
    setTitleTextSize(size: number): this;
    setTitleTextColor(color: unknown): this;
    setTitleBackgroundColor(color: unknown): this;
    setTitleBackgroundTint(color: unknown): this;
    setTitleBackgroundAlpha(alpha?: number | null): this;
    setTitleIconsTint(color: unknown): this;
    setContentTextSize(size: number): this;
    setContentTextColors(...colors: unknown[]): this;
    setContentBackgroundColor(color: unknown): this;
    setContentBackgroundTint(color: unknown): this;
    setContentBackgroundAlpha(alpha?: number | null): this;
    setTextSize(size: number): this;
    setTextColor(color: unknown): this;
    setBackgroundColor(color: unknown): this;
    setBackgroundTint(color: unknown): this;
    setBackgroundAlpha(alpha?: number | null): this;
    setExitOnClose(exitOnCloseOrTimeout?: boolean | number): this;
    setTouchable(touchable?: boolean): this;
    setTouchThrough(touchThrough?: boolean): this;
    setTimeVisible(visible?: boolean): this;
    setTimeFormat(pattern?: string | null): this;
    setColorful(colorful?: boolean): this;
    setAvoidStatusBar(avoid?: boolean): this;
    setInputVisible(visible?: boolean): this;
    readonly size: { readonly width: number; readonly height: number } | null;
    readonly position: { readonly x: number; readonly y: number } | null;
    readonly gravity: number | null;
    readonly title: string | null;
    readonly titleTextSize: number | null;
    readonly titleTextColor: unknown;
    readonly titleBackgroundColor: unknown;
    readonly titleBackgroundTint: unknown;
    readonly titleBackgroundAlpha: number | null;
    readonly titleIconsTint: unknown;
    readonly contentTextSize: number | null;
    readonly contentTextColors: readonly unknown[] | null;
    readonly contentBackgroundColor: unknown;
    readonly contentBackgroundTint: unknown;
    readonly contentBackgroundAlpha: number | null;
    readonly exitOnCloseTimeout: number | null;
    readonly timeFormat: string | null;
    isTouchable(): boolean | null;
    isExitOnClose(): boolean | null;
    isTimeVisible(): boolean | null;
    isColorful(): boolean | null;
    isAvoidStatusBar(): boolean | null;
    isInputVisible(): boolean | null;
    /** The record as console.configure options. */
    toOptions(): Record<string, unknown>;
    show(isReset?: boolean): Promise<void>;
  }
}
// END GENERATED UI FAMILY TYPES

export namespace RuntimeUi {
    export interface UiBridgeCallOptions { timeoutMs?: number; signal?: AbortSignal }
    export type XmlTagName = "vertical" | "horizontal" | "frame" | "compose" | "text" | "button" | "input" | "img" | "image" | "scroll" | "list" | "switch" | "checkbox" | "progressbar" | "tabs" | "tab" | "linear" | "hscroll" | "space" | "relative" | "card" | "spinner" | "seekbar" | "ratingbar" | "radiogroup" | "radio" | "toggle" | "checkedtext" | "numberpicker" | "webview" | "drawer" | "toolbar" | "viewpager";
    export type XmlAttributeName = "text" | "hint" | "textSize" | "textColor" | "textStyle" | "singleLine" | "maxLines" | "inputType" | "checked" | "enabled" | "visible" | "visibility" | "alpha" | "contentDescription" | "clickable" | "focusable" | "width" | "height" | "padding" | "margin" | "backgroundColor" | "gravity" | "layoutGravity" | "weight" | "orientation" | "min" | "max" | "progress" | "indeterminate" | "rating" | "numStars" | "stepSize" | "isIndicator" | "items" | "selectedIndex" | "checkedId" | "textOn" | "textOff" | "value" | "wrapSelectorWheel" | "displayedValues" | "cardCornerRadius" | "cardElevation" | "src" | "scaleType" | "adjustViewBounds" | "id" | "w" | "h" | "bg" | "entries" | "checkedButton" | "layout_width" | "layout_height" | "layout_weight" | "layout_gravity" | "layout_margin" | "below" | "above" | "toLeftOf" | "toRightOf" | "toStartOf" | "toEndOf" | "alignTop" | "alignBottom" | "alignStart" | "alignEnd" | "alignParentTop" | "alignParentBottom" | "alignParentStart" | "alignParentEnd" | "centerInParent" | "centerHorizontal" | "centerVertical" | "url" | "html" | "javaScriptEnabled" | "domStorageEnabled" | "title" | "subtitle" | "navigationIcon" | "navigationContentDescription" | "menu" | "drawerLockMode" | "currentItem" | "offscreenPageLimit";

    export type LayoutType =
      | "WebView" | "Drawer" | "DrawerLayout" | "Toolbar" | "ViewPager" | "webview" | "drawer" | "toolbar" | "viewpager"
      | "HorizontalScrollView" | "Space" | "RelativeLayout" | "Card" | "Spinner" | "SeekBar" | "RatingBar" | "RadioGroup" | "RadioButton" | "ToggleButton" | "CheckedTextView" | "NumberPicker" | "vertical" | "horizontal" | "frame" | "compose" | "text" | "button" | "input" | "img" | "image" | "scroll" | "list" | "switch" | "checkbox" | "progressbar" | "tabs" | "tab" | "linear" | "hscroll" | "space" | "relative" | "card" | "spinner" | "seekbar" | "ratingbar" | "radiogroup" | "radio" | "toggle" | "checkedtext" | "numberpicker"
      | "Text" | "Button" | "Input" | "Image" | "ScrollView" | "List" | "Switch" | "Checkbox" | "CheckBox" | "Progress" | "ProgressBar" | "Tabs" | "Tab"
      | "Frame" | "FrameLayout" | "Compose" | "TextView" | "EditText"
      | "LinearLayout" | "Vertical" | "Horizontal" | "Column" | "Row"
      | "text" | "button" | "input" | "image" | "scrollView" | "list" | "switch" | "checkbox" | "checkBox" | "progress" | "progressBar" | "tabs" | "tab"
      | "linearLayout" | "vertical" | "horizontal" | "column" | "row";

    export interface Binding<T extends JsonValue = JsonValue> {
      readonly __autojs6UiBinding?: string;
    }

    export type BindableValue<T extends JsonValue = JsonValue> = T | Binding<T>;

    export interface UiState<T extends Record<string, JsonValue> = Record<string, JsonValue>> {
      get<K extends keyof T & string>(key: K): T[K] | undefined;
      set<K extends keyof T & string>(key: K, value: T[K]): this;
      update(values: Partial<T>): this;
      snapshot(): Readonly<T>;
      subscribe(callback: (event: { readonly keys: readonly string[]; readonly snapshot: Readonly<T> }) => void): () => void;
    }

    export interface LayoutNode {
      readonly type: LayoutType | string;
      readonly id?: string;
      readonly text?: BindableValue<string>;
      readonly hint?: BindableValue<string>;
      readonly value?: BindableValue;
      readonly checked?: BindableValue<boolean>;
      readonly enabled?: BindableValue<boolean>;
      readonly progress?: BindableValue<number>;
      readonly max?: BindableValue<number>;
      readonly selectedIndex?: BindableValue<number>;
      readonly items?: readonly JsonValue[];
      readonly tabs?: readonly LayoutNode[];
      readonly content?: LayoutNode;
      readonly children?: readonly LayoutNode[];
      readonly [key: string]: JsonValue | Binding | readonly JsonValue[] | readonly LayoutNode[] | LayoutNode | undefined;
    }

    export type LayoutDescriptor = LayoutNode;

    export interface LayoutPatch {
      readonly id?: string;
      readonly [key: string]: JsonValue | undefined;
    }

    export interface UiShowOptions extends UiBridgeCallOptions {
      drainIntervalMs?: number;
    }

    export interface UiEventOptions extends UiBridgeCallOptions {
      drainIntervalMs?: number;
    }

    export interface UiEvent {
      readonly type: string;
      readonly id?: string;
      readonly value?: JsonValue;
      readonly text?: string;
      readonly checked?: boolean;
      readonly index?: number;
      readonly selectedIndex?: number;
      readonly tabId?: string;
      readonly handleId?: string;
      readonly progress?: number;
      readonly rating?: number;
      readonly fromUser?: boolean;
      readonly checkedId?: string | null;
      readonly oldValue?: number;
      readonly message?: string;
      readonly url?: string; readonly title?: string; readonly mainFrame?: boolean;
      readonly errorCode?: number; readonly statusCode?: number; readonly didCrash?: boolean;
      readonly itemId?: string; readonly drawerId?: string | null; readonly side?: 'start' | 'end';
      readonly position?: number; readonly pageId?: string | null; readonly offset?: number; readonly offsetPixels?: number; readonly state?: number;
      readonly [key: string]: JsonValue | undefined;
    }

    export interface UiHandle {
      readonly closed: boolean;
      readonly subscriptionId?: string;
      readonly id: string;
      on(event: string, callback: (event: UiEvent) => void, options?: UiEventOptions): () => void;
      once(event: string, callback: (event: UiEvent) => void, options?: UiEventOptions): () => void;
      off(event: string, callback: (event: UiEvent) => void): void;
      update(patch: LayoutPatch, options?: UiBridgeCallOptions): Promise<void>;
      batchUpdate(patches: readonly LayoutPatch[], options?: UiBridgeCallOptions): Promise<void>;
      close(options?: UiBridgeCallOptions): Promise<void>;
    }

    /** Serializable identity. Rehydrate a structured-cloned token with ui.view(). */
    export interface NativeViewToken { readonly __autojs6ViewHandle: string }
    export interface UiContextToken {
      readonly __autojs6UiContext: string;
      readonly density: number; readonly scaledDensity: number;
      readonly packageName: string; readonly runtimeVersionCode: number; readonly applicationVersionCode: number;
    }
    export interface UiContext extends UiContextToken {
      inflate(layout: string | LayoutDescriptor): Promise<NativeViewHandle>;
      createView(type: LayoutType | (string & {}), props?: NativeViewCreateOptions): Promise<NativeViewHandle>;
    }
    /** Layout values default to dp; native geometry and inset snapshots are physical pixels. */
    export type NativeDimension = number | `${number}dp` | `${number}px` | '*' | 'match_parent' | 'wrap_content' | 'auto';
    export type NativeInsets = NativeDimension | readonly [NativeDimension, NativeDimension] | readonly [NativeDimension, NativeDimension, NativeDimension, NativeDimension];
    export type NativeImageSource = {readonly __autojs6ImageHandle: string} | `@drawable/${string}` | `@android:drawable/${string}`;
    export type NativeDrawable = `@drawable/${string}` | `@android:drawable/${string}`;
    export interface ToolbarMenuItem {
      readonly id: string; readonly title: string; readonly icon?: NativeDrawable;
      readonly showAsAction?: 'never' | 'ifRoom' | 'always'; readonly enabled?: boolean; readonly visible?: boolean;
    }
    /** Widget-specific attributes reject unsupported widgets at runtime. */
    export interface NativeViewPatch {
      text?: string;
      hint?: string;
      textSize?: number | `${number}sp` | `${number}px`;
      textColor?: string | number | RuntimeAndroid.ColorStateListSnapshot;
      textStyle?: 'normal' | 'bold' | 'italic' | 'bold|italic';
      singleLine?: boolean;
      maxLines?: number;
      inputType?: number | 'text' | 'textPassword' | 'number' | 'numberDecimal' | 'phone' | 'textEmailAddress';
      checked?: boolean;
      enabled?: boolean;
      visible?: boolean;
      visibility?: 'visible' | 'invisible' | 'gone';
      alpha?: number;
      contentDescription?: string | null;
      clickable?: boolean;
      focusable?: boolean;
      width?: NativeDimension;
      height?: NativeDimension;
      padding?: NativeInsets;
      margin?: NativeInsets;
      backgroundColor?: number | string;
      gravity?: number | string;
      layoutGravity?: number | string;
      weight?: number;
      orientation?: 'horizontal' | 'vertical';
      min?: number;
      max?: number;
      progress?: number;
      indeterminate?: boolean;
      rating?: number;
      numStars?: number;
      stepSize?: number;
      isIndicator?: boolean;
      items?: readonly JsonValue[] | string;
      selectedIndex?: number;
      checkedId?: string | null;
      textOn?: string;
      textOff?: string;
      value?: JsonValue;
      wrapSelectorWheel?: boolean;
      displayedValues?: readonly string[] | null;
      cardCornerRadius?: NativeDimension;
      cardElevation?: NativeDimension;
      src?: NativeImageSource | null;
      scaleType?: 'matrix' | 'fitXY' | 'fitStart' | 'fitCenter' | 'fitEnd' | 'center' | 'centerCrop' | 'centerInside' | 'MATRIX' | 'FIT_XY' | 'FIT_START' | 'FIT_CENTER' | 'FIT_END' | 'CENTER' | 'CENTER_CROP' | 'CENTER_INSIDE';
      adjustViewBounds?: boolean;
      url?: string;
      html?: string;
      javaScriptEnabled?: boolean;
      domStorageEnabled?: boolean;
      title?: string;
      subtitle?: string;
      navigationIcon?: NativeDrawable | null;
      navigationContentDescription?: string;
      menu?: readonly ToolbarMenuItem[];
      drawerLockMode?: 'unlocked' | 'lockedClosed' | 'lockedOpen';
      currentItem?: number;
      offscreenPageLimit?: number;
    }

    /** Child trees are accepted during creation; set() only changes scalar/component properties. */
    export interface NativeViewCreateOptions extends NativeViewPatch {
      id?: string;
      children?: readonly LayoutDescriptor[];
      tabs?: readonly LayoutDescriptor[];
      content?: LayoutDescriptor;
    }

    export interface NativeViewSnapshot {
      readonly id: string | null; readonly type: string; readonly width: number; readonly height: number;
      readonly enabled: boolean; readonly visible: boolean; readonly attached: boolean;
      readonly contentDescription: string | null; readonly text?: string; readonly checked?: boolean;
      readonly hint?: string;
      readonly textSize?: number;
      readonly textColor?: number;
      readonly textStyle?: 'normal' | 'bold' | 'italic' | 'bold|italic';
      readonly singleLine?: boolean;
      readonly maxLines?: number;
      readonly inputType?: number;
      readonly visibility?: 'visible' | 'invisible' | 'gone';
      readonly alpha?: number;
      readonly clickable?: boolean;
      readonly focusable?: boolean;
      readonly padding?: readonly [number, number, number, number];
      readonly margin?: readonly [number, number, number, number];
      readonly backgroundColor?: number | null;
      readonly gravity?: number;
      readonly layoutGravity?: number;
      readonly weight?: number;
      readonly orientation?: 'horizontal' | 'vertical';
      readonly min?: number;
      readonly max?: number;
      readonly progress?: number;
      readonly indeterminate?: boolean;
      readonly rating?: number;
      readonly numStars?: number;
      readonly stepSize?: number;
      readonly isIndicator?: boolean;
      readonly items?: readonly JsonValue[];
      readonly selectedIndex?: number;
      readonly checkedId?: string | null;
      readonly textOn?: string;
      readonly textOff?: string;
      readonly value?: JsonValue;
      readonly wrapSelectorWheel?: boolean;
      readonly displayedValues?: readonly string[] | null;
      readonly cardCornerRadius?: number;
      readonly cardElevation?: number;
      readonly src?: NativeImageSource | null;
      readonly scaleType?: string;
      readonly adjustViewBounds?: boolean;
      readonly layoutWidth?: number;
      readonly layoutHeight?: number;
      readonly drawableWidth?: number;
      readonly drawableHeight?: number;
      readonly url?: string | null;
      readonly html?: string | null;
      readonly javaScriptEnabled?: boolean;
      readonly domStorageEnabled?: boolean;
      readonly title?: string | null;
      readonly subtitle?: string;
      readonly navigationIcon?: NativeDrawable | null;
      readonly navigationContentDescription?: string;
      readonly menu?: readonly ToolbarMenuItem[];
      readonly drawerLockMode?: 'unlocked' | 'lockedClosed' | 'lockedOpen';
      readonly currentItem?: number;
      readonly offscreenPageLimit?: number;
      readonly canGoBack?: boolean;
      readonly canGoForward?: boolean;
      readonly drawerOpenStart?: boolean;
      readonly drawerOpenEnd?: boolean;
      readonly pageCount?: number;
    }
    export type WebCallback<T, R = void> = (this: NativeViewHandle, event: Readonly<T>) => R | Promise<R>;
    export interface WebPageEvent { url: string | null; title?: string | null; message?: string | null }
    export interface WebRequest {
      url: string; method: string; mainFrame: boolean; hasGesture: boolean; redirect: boolean;
      headers: Readonly<Record<string, string>>;
    }
    export type WebRequestMatch = ({url: string; urlPrefix?: string} | {url?: string; urlPrefix: string}) & {method?: string; mainFrame?: boolean};
    export type WebNavigationRule = WebRequestMatch & {action: 'allow' | 'block'};
    export interface WebResourceResponse {
      mimeType?: string; encoding?: string; statusCode?: number; reasonPhrase?: string;
      headers?: Readonly<Record<string, string>>;
      /** Use body or bodyBase64, not both. Rules are published before requests run. */
      body?: string; bodyBase64?: string;
    }
    export type WebResourceRule = WebRequestMatch & {response: WebResourceResponse};
    /** Native evaluation deadline, 100..120000 ms; default 30000. Result delivery uses short event reads. */
    export interface WebEvaluationOptions { timeoutMs?: number }
    export interface WebViewClientOptions {
      callbackTimeoutMs?: number;
      navigationRules?: readonly WebNavigationRule[];
      resourceRules?: readonly WebResourceRule[];
      blockedKeyCodes?: readonly number[];
    }
    export interface WebViewClient {
      onPageStarted?: WebCallback<WebPageEvent>;
      onPageFinished?: WebCallback<WebPageEvent>;
      onPageCommitVisible?: WebCallback<WebPageEvent>;
      onLoadResource?: WebCallback<WebPageEvent>;
      doUpdateVisitedHistory?: WebCallback<WebPageEvent & {reload: boolean}>;
      onScaleChanged?: WebCallback<{oldScale: number; newScale: number}>;
      onReceivedError?: WebCallback<WebRequest & {errorCode: number; message: string}>;
      onReceivedHttpError?: WebCallback<WebRequest & {statusCode: number; reasonPhrase: string; mimeType: string; responseHeaders: Readonly<Record<string,string>>}>;
      onReceivedLoginRequest?: WebCallback<{realm?: string; account?: string; args?: string}>;
      /** Notification of the decision from navigationRules; returning a decision is rejected. */
      shouldOverrideUrlLoading?: WebCallback<WebRequest & {blocked: boolean}>;
      /** Notification of resourceRules; returning a resource from this callback is rejected. */
      shouldInterceptRequest?: WebCallback<WebRequest & {intercepted: boolean}>;
      /** Notification of blockedKeyCodes; Android's main thread never waits for a script response. */
      shouldOverrideKeyEvent?: WebCallback<{keyCode: number; action: number; blocked: boolean}>;
      onUnhandledKeyEvent?: WebCallback<{keyCode: number; action: number}>;
      onFormResubmission?: WebCallback<WebPageEvent, boolean | null>;
      onReceivedHttpAuthRequest?: WebCallback<{host: string; realm: string}, {username: string; password: string} | null>;
      /** Defaults to cancellation. Only an explicit 'proceed' changes that decision. */
      onReceivedSslError?: WebCallback<WebPageEvent & {primaryError: number}, 'cancel' | 'proceed' | null>;
      onReceivedClientCertRequest?: WebCallback<{host: string; port: number; keyTypes: readonly string[]; principals: readonly string[]}, {alias: string} | 'ignore' | 'cancel' | null>;
      onSafeBrowsingHit?: WebCallback<WebRequest & {threatType: number}, 'backToSafety' | 'proceed' | 'showInterstitial' | null>;
      /** Notification; the host always releases the exited renderer's WebView. */
      onRenderProcessGone?: WebCallback<{didCrash: boolean; rendererPriorityAtExit: number}>;
    }
    export interface WebFileChooserOptions {
      acceptTypes?: readonly string[]; multiple?: boolean;
      mode?: 'open' | 'multiple' | 'directory' | 'save' | 0 | 1 | 2 | 3;
      /** Capture image/video with the system camera or audio as a foreground AAC/M4A recording. */
      captureEnabled?: boolean;
      /** Override an ambiguous acceptTypes family when captureEnabled is true. */
      captureKind?: 'image' | 'video' | 'audio';
      /** System-camera hint: 0 low quality, 1 high quality. Only applies to video. */
      videoQuality?: 0 | 1;
      /** Positive integer seconds, up to 2147483. Camera hint; enforced by the native audio recorder. */
      durationLimitSeconds?: number;
      /** Positive safe-integer byte limit. Camera hint; audio may finish after the final encoded frame. */
      sizeLimitBytes?: number;
      /** Chooser wait, 100..2147483647 ms; default 120000. Execution and callback budgets also apply. */
      timeoutMs?: number;
      /** Save filename; Android creates a new document instead of overwriting an existing one. */
      fileName?: string;
      /** Defaults to true for directory/save. Save always needs write access. */
      writable?: boolean;
      /** Android API 37+ native chooser permission mode: 0 read, 1 read/write. */
      permissionMode?: 0 | 1;
      /** Android API 26+ document-picker starting location. */
      initialUri?: string;
    }
    export interface WebFileChooserRequest extends WebFileChooserOptions {
      acceptTypes: readonly string[]; multiple: boolean; mode: 0 | 1 | 2 | 3;
      captureEnabled: boolean; title: string | null; filenameHint: string | null;
    }
    export interface WebDialogRequest {url: string | null; title: string | null; message: string; defaultValue: string | null}
    export interface WebPermissionRequest {origin: string; resources: readonly string[]}
    export interface WebBackgroundRecordingOptions {
      /** Native Android camera ID takes precedence over facing. Default facing is back. */
      cameraId?: string; facing?: 'back' | 'front';
      /** Preferred size/rate; actual supported values are returned. Defaults 1280 x 720, 30 fps. */
      width?: number; height?: number; frameRate?: number; bitRate?: number;
      /** Record microphone AAC, default false. */
      audio?: boolean;
      durationLimitSeconds?: number; sizeLimitBytes?: number; timeoutMs?: number;
    }
    export interface WebBackgroundRecordingActive {
      id: string; state: 'recording'; cameraId: string; width: number; height: number; frameRate: number; audio: boolean;
    }
    export interface WebBackgroundRecordingResult extends Omit<WebBackgroundRecordingActive, 'state'> {
      state: 'stopped'; reason: 'stopped' | 'limit' | 'notification-stop';
      /** Temporary content URI owned by this View. Read/copy it before disposal. */
      uri: string; mimeType: 'video/mp4'; durationMs: number; size: number;
    }
    export type WebBackgroundRecordingStatus = WebBackgroundRecordingActive | WebBackgroundRecordingResult | {state: 'idle' | 'starting' | 'cancelled' | 'failed'; id?: string; reason?: string; error?: string};
    export interface WebDisplayCaptureOptions {
      /** Exact trusted HTTP(S) origin of the loaded page. Secure context and visible-page user activation are required. */
      origin: string;
      /** Maximum encoded dimensions, default 1280 x 720. Aspect ratio is preserved. */
      maxWidth?: number; maxHeight?: number;
      /** Maximum frame rate, integer 1..60, default 5. Actual rate depends on device load. */
      frameRate?: number;
      /** Android consent timeout, 100..120000 ms; default 120000. */
      timeoutMs?: number;
    }
    export interface WebDisplayCaptureRegistration { readonly id: string; readonly installed: true; readonly source: "android-media-projection"; readonly audio: false }
    export interface WebPermissionResponse {
      /** Explicit subset of this request's resources, selected after checking its origin. */
      resources: readonly string[];
      /** Request missing CAMERA/RECORD_AUDIO permissions through Android. Default false. Declare them in the app manifest; Chromium audio also requires the normal MODIFY_AUDIO_SETTINGS permission. */
      requestAndroidPermissions?: boolean;
      /** Explicit foreground-service lease started while visible, requiring matching manifest permissions. WebView may still mute hidden camera tracks; use startBackgroundRecording for native camera files. Navigation/window close/stopMediaCapture releases this lease. */
      backgroundCapture?: boolean;
    }
    export interface WebChromeClientOptions {
      /** 100..2147483647 ms. Default 15000, or 120000 for file selection, including its default native picker. */
      callbackTimeoutMs?: number;
      consumeConsoleMessages?: boolean;
      fullscreen?: boolean;
      allowAutomaticWindows?: boolean;
    }
    export interface WebChromeClient {
      onProgressChanged?: WebCallback<{progress: number}>;
      onReceivedTitle?: WebCallback<{title: string | null}>;
      /** PNG thumbnail, at most 64x64, not an Android Bitmap reference. */
      onReceivedIcon?: WebCallback<{width?: number; height?: number; pngBase64?: string}>;
      onReceivedTouchIconUrl?: WebCallback<WebPageEvent & {precomposed: boolean}>;
      /** Notification; use consumeConsoleMessages to set Android's synchronous return value. */
      onConsoleMessage?: WebCallback<{message: string; sourceId: string; lineNumber: number; level: 'tip' | 'log' | 'warning' | 'error' | 'debug'}>;
      onJsAlert?: WebCallback<WebDialogRequest, boolean | null>;
      onJsConfirm?: WebCallback<WebDialogRequest, boolean | null>;
      onJsPrompt?: WebCallback<WebDialogRequest, string | null>;
      onJsBeforeUnload?: WebCallback<WebDialogRequest, boolean | null>;
      /** Select requested resources after checking origin. Arrays require existing Android permissions; object replies may explicitly request missing media permissions. */
      onPermissionRequest?: WebCallback<WebPermissionRequest, readonly string[] | WebPermissionResponse | null>;
      onPermissionRequestCanceled?: WebCallback<WebPermissionRequest>;
      onGeolocationPermissionsShowPrompt?: WebCallback<{origin: string}, boolean | {allow: boolean; retain?: boolean} | null>;
      onGeolocationPermissionsHidePrompt?: WebCallback<Record<string, never>>;
      /** Return readable document content URIs or null. this.chooseFiles(event) opens the system picker. */
      onShowFileChooser?: WebCallback<WebFileChooserRequest, readonly string[] | null>;
      /** Return a different execution-owned WebView that has not navigated, or null to cancel. */
      onCreateWindow?: WebCallback<WebPageEvent & {dialog: boolean; userGesture: boolean}, NativeViewToken | null>;
      onCloseWindow?: WebCallback<Record<string, never>>;
      onRequestFocus?: WebCallback<Record<string, never>>;
      onShowCustomView?: WebCallback<Record<string, never>>;
      onHideCustomView?: WebCallback<Record<string, never>>;
      getVisitedHistory?: WebCallback<Record<string, never>, readonly string[] | null>;
    }
    export interface WebDownloadEvent {
      url: string; userAgent?: string; contentDisposition?: string; mimeType?: string;
      contentLength: number; suggestedFileName: string;
    }
    export type WebDownloadId = number | `web:${string}`;
    export interface WebDownloadOptions {
      /** HTTP(S), data:, same-page blob:, or a readable selected content: URI. */
      url: string; fileName?: string; title?: string; mimeType?: string; contentDisposition?: string;
      userAgent?: string; includeCookies?: boolean; headers?: Readonly<Record<string, string>>;
      /** An empty writable document from chooseFiles({mode:'save'}); mutually exclusive with directoryUri. */
      destinationUri?: string;
      /** A writable tree from chooseFiles({mode:'directory'}); creates a child named fileName. */
      directoryUri?: string;
      /** Local/page/SAF transfers only. Default 120000; 100..2147483647 ms. */
      timeoutMs?: number;
    }
    export interface WebDownload {id: WebDownloadId; url: string; fileName: string}
    export interface WebDownloadState {
      id: WebDownloadId; url: string; status: 'pending' | 'running' | 'paused' | 'successful' | 'failed';
      reason: number; bytesDownloaded: number; totalBytes: number;
      localUri: string | null; contentUri: string | null; mimeType: string | null;
      /** Local transfers report details on failure. */
      error?: string; fileName?: string;
      /** False for explicitly chosen SAF outputs: removing a completed job preserves the user's document. */
      managed?: boolean;
    }

    export interface NativeViewHandle extends NativeViewToken {
      readonly id: string; readonly type: string; readonly context: UiContext;
      // Property reads return Promises. Assignment effects are ordered; await a read or flush().
      get text(): Promise<string>;
      set text(value: string);
      get hint(): Promise<string>;
      set hint(value: string);
      get textSize(): Promise<number>;
      set textSize(value: number | `${number}sp` | `${number}px`);
      get textColor(): Promise<number>;
      set textColor(value: string | number | RuntimeAndroid.ColorStateListSnapshot);
      get textStyle(): Promise<'normal' | 'bold' | 'italic' | 'bold|italic'>;
      set textStyle(value: 'normal' | 'bold' | 'italic' | 'bold|italic');
      get singleLine(): Promise<boolean>;
      set singleLine(value: boolean);
      get maxLines(): Promise<number>;
      set maxLines(value: number);
      get inputType(): Promise<number>;
      set inputType(value: number | 'text' | 'textPassword' | 'number' | 'numberDecimal' | 'phone' | 'textEmailAddress');
      get checked(): Promise<boolean>;
      set checked(value: boolean);
      get enabled(): Promise<boolean>;
      set enabled(value: boolean);
      get visible(): Promise<boolean>;
      set visible(value: boolean);
      get visibility(): Promise<'visible' | 'invisible' | 'gone'>;
      set visibility(value: 'visible' | 'invisible' | 'gone');
      get alpha(): Promise<number>;
      set alpha(value: number);
      get contentDescription(): Promise<string | null>;
      set contentDescription(value: string | null);
      get clickable(): Promise<boolean>;
      set clickable(value: boolean);
      get focusable(): Promise<boolean>;
      set focusable(value: boolean);
      get width(): Promise<number>;
      set width(value: NativeDimension);
      get height(): Promise<number>;
      set height(value: NativeDimension);
      get padding(): Promise<readonly [number, number, number, number]>;
      set padding(value: NativeInsets);
      get margin(): Promise<readonly [number, number, number, number]>;
      set margin(value: NativeInsets);
      get backgroundColor(): Promise<number | null>;
      set backgroundColor(value: number | string);
      get gravity(): Promise<number>;
      set gravity(value: number | string);
      get layoutGravity(): Promise<number>;
      set layoutGravity(value: number | string);
      get weight(): Promise<number>;
      set weight(value: number);
      get orientation(): Promise<'horizontal' | 'vertical'>;
      set orientation(value: 'horizontal' | 'vertical');
      get min(): Promise<number>;
      set min(value: number);
      get max(): Promise<number>;
      set max(value: number);
      get progress(): Promise<number>;
      set progress(value: number);
      get indeterminate(): Promise<boolean>;
      set indeterminate(value: boolean);
      get rating(): Promise<number>;
      set rating(value: number);
      get numStars(): Promise<number>;
      set numStars(value: number);
      get stepSize(): Promise<number>;
      set stepSize(value: number);
      get isIndicator(): Promise<boolean>;
      set isIndicator(value: boolean);
      get items(): Promise<readonly JsonValue[]>;
      set items(value: readonly JsonValue[] | string);
      get selectedIndex(): Promise<number>;
      set selectedIndex(value: number);
      get checkedId(): Promise<string | null>;
      set checkedId(value: string | null);
      get textOn(): Promise<string>;
      set textOn(value: string);
      get textOff(): Promise<string>;
      set textOff(value: string);
      get value(): Promise<JsonValue>;
      set value(value: JsonValue);
      get wrapSelectorWheel(): Promise<boolean>;
      set wrapSelectorWheel(value: boolean);
      get displayedValues(): Promise<readonly string[] | null>;
      set displayedValues(value: readonly string[] | null);
      get cardCornerRadius(): Promise<number>;
      set cardCornerRadius(value: NativeDimension);
      get cardElevation(): Promise<number>;
      set cardElevation(value: NativeDimension);
      get src(): Promise<NativeImageSource | null>;
      set src(value: NativeImageSource | null);
      get scaleType(): Promise<string>;
      set scaleType(value: 'matrix' | 'fitXY' | 'fitStart' | 'fitCenter' | 'fitEnd' | 'center' | 'centerCrop' | 'centerInside' | 'MATRIX' | 'FIT_XY' | 'FIT_START' | 'FIT_CENTER' | 'FIT_END' | 'CENTER' | 'CENTER_CROP' | 'CENTER_INSIDE');
      get adjustViewBounds(): Promise<boolean>;
      set adjustViewBounds(value: boolean);
      readonly attached: Promise<boolean>;
      readonly layoutWidth: Promise<number>;
      readonly layoutHeight: Promise<number>;
      readonly drawableWidth: Promise<number>;
      readonly drawableHeight: Promise<number>;
      readonly xmlId: Promise<string | null>;
      get url(): Promise<string | null>;
      set url(value: string);
      get html(): Promise<string | null>;
      set html(value: string);
      get javaScriptEnabled(): Promise<boolean>;
      set javaScriptEnabled(value: boolean);
      get domStorageEnabled(): Promise<boolean>;
      set domStorageEnabled(value: boolean);
      get title(): Promise<string | null>;
      set title(value: string);
      get subtitle(): Promise<string>;
      set subtitle(value: string);
      get navigationIcon(): Promise<NativeDrawable | null>;
      set navigationIcon(value: NativeDrawable | null);
      get navigationContentDescription(): Promise<string>;
      set navigationContentDescription(value: string);
      get menu(): Promise<readonly ToolbarMenuItem[]>;
      set menu(value: readonly ToolbarMenuItem[]);
      get drawerLockMode(): Promise<'unlocked' | 'lockedClosed' | 'lockedOpen'>;
      set drawerLockMode(value: 'unlocked' | 'lockedClosed' | 'lockedOpen');
      get currentItem(): Promise<number>;
      set currentItem(value: number);
      get offscreenPageLimit(): Promise<number>;
      set offscreenPageLimit(value: number);
      readonly canGoBack: Promise<boolean>;
      readonly canGoForward: Promise<boolean>;
      readonly drawerOpenStart: Promise<boolean>;
      readonly drawerOpenEnd: Promise<boolean>;
      readonly pageCount: Promise<number>;
      /** Commands and assignments run in call order. Loading resolves when requested; observe pageFinished for completion. */
      loadUrl(url: string): Promise<void>;
      loadHtml(html: string, baseUrl?: string | null): Promise<void>;
      /** Requires javaScriptEnabled. Returns decoded JSON. UI operations may continue after submission while a dialog is pending. */
      evaluateJavascript(source: string, options?: WebEvaluationOptions): Promise<JsonValue>;
      /** Await a page expression/Promise and return its JSON result. DOM objects stay in the page. Default timeout 30000 ms, range 100..2147483647. Rejection, navigation, disposal and Worker exit reject the task. Timeout does not abort arbitrary page code. */
      evaluateJavascriptAsync(source: string, options?: WebEvaluationOptions): Promise<JsonValue>;
      /** Install an opt-in getDisplayMedia adapter in this page when the native method is absent. Produces real canvas MediaStream video backed by MediaProjection. Screen audio is unavailable. */
      enableDisplayCapture(options: WebDisplayCaptureOptions): Promise<WebDisplayCaptureRegistration>;
      /** Stop pending/active sharing and remove this page adapter. An optional registration ID prevents clearing a replacement. */
      disableDisplayCapture(id?: string): Promise<boolean>;
      /** End page media, foreground leases and display sharing, then navigate to about:blank. Reload before reuse. */
      stopMediaCapture(): Promise<boolean>;
      /** Native Camera2/MediaRecorder file capture, independent of WebView camera-track visibility. Start while visible; explicitly requests declared Android camera/microphone permissions and a foreground service. */
      startBackgroundRecording(options?: WebBackgroundRecordingOptions): Promise<WebBackgroundRecordingActive>;
      getBackgroundRecording(): Promise<WebBackgroundRecordingStatus>;
      stopBackgroundRecording(): Promise<WebBackgroundRecordingResult>;
      cancelBackgroundRecording(id?: string): Promise<boolean>;

      goBack(): Promise<void>; goForward(): Promise<void>; reload(): Promise<void>; stopLoading(): Promise<void>;
      openDrawer(side?: 'start' | 'end', animate?: boolean): Promise<void>;
      closeDrawer(side?: 'start' | 'end', animate?: boolean): Promise<void>;
      setCurrentItem(index: number, smoothScroll?: boolean): Promise<void>;
      showOverflowMenu(): Promise<boolean>; hideOverflowMenu(): Promise<boolean>;
      /** Installs local callbacks plus precomputed synchronous policies. Null resets that client. */
      setWebViewClient(client: WebViewClient | null, options?: WebViewClientOptions): Promise<void>;
      setWebChromeClient(client: WebChromeClient | null, options?: WebChromeClientOptions): Promise<void>;
      setDownloadListener(listener: ((this: NativeViewHandle, event: Readonly<WebDownloadEvent>) => unknown) | null): Promise<void>;
      /** Uses SAF open/multiple/save/tree selection, system photo/video capture or foreground audio recording. Resolves null on cancellation. */
      chooseFiles(options?: WebFileChooserOptions): Promise<readonly string[] | null>;
      cancelFileChooser(): Promise<void>;
      exitFullscreen(): Promise<boolean>;
      /** Starts an HTTP(S) DownloadManager task or a staged blob/data/content/SAF transfer. */
      download(options: WebDownloadOptions): Promise<WebDownload>;
      getDownload(id: WebDownloadId): Promise<WebDownloadState | null>;
      /** Cancels/removes a job. Completed explicit SAF output remains the user's document. */
      cancelDownload(id: WebDownloadId): Promise<boolean>;
      /** Reads a completed download, at most 32768 bytes per call. */
      readDownload(id: WebDownloadId, offset?: number, length?: number): Promise<Uint8Array>;
      /** Read up to 32768 bytes from a granted document or this View's temporary media capture. */
      readDocument(uri: string, offset?: number, length?: number): Promise<Uint8Array>;
      get(): Promise<NativeViewSnapshot>;
      get<K extends keyof NativeViewSnapshot>(name: K): Promise<NativeViewSnapshot[K]>;
      set(patch: NativeViewPatch): Promise<NativeViewSnapshot>;
      /** Waits for preceding assignments and rejects deferred native write errors. */
      flush(): Promise<void>;
      findView(id: string): Promise<NativeViewHandle | null>;
      /** Only the inflated root may be disposed, after all borrowing sessions close. */
      dispose(): Promise<void>;
      on(event: string, callback: (this: NativeViewHandle, event: UiEvent) => void): () => void;
      once(event: string, callback: (this: NativeViewHandle, event: UiEvent) => void): () => void;
      off(event: string, callback: (this: NativeViewHandle, event: UiEvent) => void): void;
    }
    export interface NativeUiHandle extends UiHandle {
      readonly rootView: NativeViewHandle;
      findView(id: string): Promise<NativeViewHandle | null>;
    }

    export interface UiModule {
      context(): Promise<UiContext>;
      inflate(layout: string | LayoutDescriptor, context?: UiContextToken): Promise<NativeViewHandle>;
      createView(type: LayoutType | (string & {}), props?: NativeViewCreateOptions, context?: UiContextToken): Promise<NativeViewHandle>;
      view(token: NativeViewToken): NativeViewHandle;
      findView(root: NativeViewToken | string, id: string): Promise<NativeViewHandle | null>;
      showLayout(layout: string | NativeViewToken, options?: UiShowOptions): Promise<NativeUiHandle>;
      showLayout(layoutJson: LayoutDescriptor, options?: UiShowOptions): Promise<UiHandle>;
      state<T extends Record<string, JsonValue>>(initial: T): UiState<T>;
      bind<T extends Record<string, JsonValue>, K extends keyof T & string>(state: UiState<T>, key: K): Binding<T[K]>;

      // Rhino's content view and window members (api-coverage P3.3, Q164 (a)). One content window per execution (the
      // Activity of showLayout); layout / layoutFile / setContentView replace its root. XML ids resolve when the Promise
      // settles, so root / findById / findByStringId answer synchronously with native View handles.
      layout(xml: string): Promise<void>;
      /** Reads the XML file (relative to the working directory) and calls layout. */
      layoutFile(path: string): Promise<void>;
      setContentView(view: NativeViewToken): Promise<void>;
      /** Closes the content window. */
      finish(): Promise<void>;
      readonly root: NativeViewHandle | null;
      findById(id: string): NativeViewHandle | null;
      /** A view of the content window by XML id, when it is `view` or one of its descendants. */
      findByStringId(view: NativeViewToken, id: string): NativeViewHandle | null;
      /** create / resume / pause / stop / destroy / back_pressed of the content window; a back_pressed listener that leaves
       * `event.consumed` false lets the window close. */
      readonly emitter: UiEmitter;
      /** Runs the action on this thread now (view operations are queued to the UI thread by the host). */
      run<T>(action: () => T | PromiseLike<T>): Promise<T>;
      post(action: () => void, delay?: number): true;
      /** Always false: a Node thread is never the Android UI thread. */
      isUiThread(): false;
      /** A custom XML tag expanded here: render() returns its XML, attribute setters and the hooks receive native View handles. */
      registerWidget(name: string, widget: new () => Widget): void;
      readonly Widget: WidgetConstructor;
      /** Recorded for Rhino scripts; the Node XML reader does not distinguish Android layout semantics. */
      useAndroidLayout(enabled?: boolean | null): void;
      /** Resource references as strings (`ui.R.drawable.icon` is "@drawable/icon"), not Rhino's integer ids. */
      readonly R: Readonly<Record<string, Readonly<Record<string, string>>>>;
      /** The scope `{{expression}}` attributes are evaluated in before a layout goes to the host (default globalThis). */
      bindingContext: object;
      // Window members act on the content window; set before it opens, they apply when it does.
      keepScreenOn(): Promise<void>;
      backgroundColor(color: string | number): Promise<void>;
      statusBarColor(color: string | number): Promise<void>;
      statusBarIconLight(isLight?: boolean): Promise<void>;
      statusBarIconLightBy(backgroundColor: string | number): Promise<void>;
      navigationBarColor(color: string | number): Promise<void>;
      navigationBarIconLight(isLight?: boolean): Promise<void>;
      navigationBarIconLightBy(backgroundColor: string | number): Promise<void>;
      getStatusBarHeight(options?: BarHeightOptions): Promise<number>;
      getVisibleStatusBarHeight(options?: BarHeightOptions): Promise<number>;
      getNavigationBarHeight(options?: BarHeightOptions): Promise<number>;
      getVisibleNavigationBarHeight(options?: BarHeightOptions): Promise<number>;
      /** Each read queries the host (a new Promise). */
      readonly statusBarHeight: Promise<number>;
      readonly visibleStatusBarHeight: Promise<number>;
      readonly navigationBarHeight: Promise<number>;
      readonly visibleNavigationBarHeight: Promise<number>;
    }

    export interface BarHeightOptions { withComputed?: boolean; withDimen?: boolean; ignoreVisibility?: boolean }
    export interface UiEmitter {
      on(event: string, listener: (...args: any[]) => void): this;
      addListener(event: string, listener: (...args: any[]) => void): this;
      prependListener(event: string, listener: (...args: any[]) => void): this;
      once(event: string, listener: (...args: any[]) => void): this;
      prependOnceListener(event: string, listener: (...args: any[]) => void): this;
      off(event: string, listener: (...args: any[]) => void): this;
      removeListener(event: string, listener: (...args: any[]) => void): this;
      removeAllListeners(event?: string): this;
      emit(event: string, ...args: unknown[]): boolean;
      listeners(event: string): Function[];
      rawListeners(event: string): Function[];
      listenerCount(event: string): number;
      eventNames(): string[];
      setMaxListeners(count: number): this;
      getMaxListeners(): number;
    }
    export interface Widget {
      render(): string;
      defineAttr(name: string, alias?: string, applier?: (view: NativeViewHandle, name: string, value: string, defineSetter: () => void) => unknown): void;
      defineAttr(name: string, applier: (view: NativeViewHandle, name: string, value: string, defineSetter: () => void) => unknown): void;
      defineAttr(name: string, getter: (view: NativeViewHandle, name: string) => unknown, setter: (view: NativeViewHandle, name: string, value: string, defineSetter: () => void) => unknown): void;
      hasAttr(name: string): boolean;
      getAttr(view: NativeViewHandle, name: string, ...args: unknown[]): unknown;
      setAttr(view: NativeViewHandle, name: string, value: string): unknown;
      onViewCreated?(view: NativeViewHandle): unknown;
      onFinishInflation?(view: NativeViewHandle): unknown;
    }
    export interface WidgetConstructor {
      new(): Widget;
      (): Widget;
      readonly prototype: Widget;
    }
}

export namespace RuntimeCompose {
    type ComposeColorInput = string | number;
    type ComposeDpInput = number | `${number}dp`;
    type ComposeSpInput = number | `${number}sp`;
    type ComposeImageInput = { readonly __autojs6ImageHandle: string } | `@drawable/${string}`;
    type ComposeIconNameInput = string;
    type ComposeShapeInput = 'rectangle' | 'rounded' | 'circle' | { shape: 'rectangle' | 'rounded' | 'circle'; radius?: ComposeDpInput };
    interface ComposeTextStyleInput { fontFamily?: string; fontSize?: ComposeSpInput; fontWeight?: number; italic?: boolean; lineHeight?: ComposeSpInput; letterSpacing?: ComposeSpInput }
    type ComposePaddingInput = ComposeDpInput | readonly ComposeDpInput[];
    type ComposeBoxAlignment = 'topStart' | 'topCenter' | 'topEnd' | 'centerStart' | 'center' | 'centerEnd' | 'bottomStart' | 'bottomCenter' | 'bottomEnd';
    type NativeViewToken = RuntimeUi.NativeViewToken;
    interface ViewFactoryContext extends importContext {
        inflate(layout: string | RuntimeUi.LayoutDescriptor): Promise<NativeViewToken>;
        createView(type: string, props?: RuntimeUi.LayoutPatch): Promise<NativeViewToken>;
    }
    type importContext = RuntimeUi.UiContextToken;
    type ComponentName = ComposeCatalogNodeName | ComposeV2NodeName | "AndroidView";
    interface Catalog extends ComposeCatalogProps, ComposeV2CatalogProps {
        AndroidView: { view: NativeViewToken | ((context: ViewFactoryContext) => NativeViewToken | Promise<NativeViewToken>) };
    }
    interface Event { readonly type: string; readonly text?: string; readonly value?: number; readonly checked?: boolean; readonly editSeq?: number; readonly message?: string; readonly [key: string]: string | number | boolean | null | undefined }
    type Listener = (this: Node, event: Event) => void;
    type Child = Node | string | null | undefined | false | readonly Child[];
    interface Ref { current: Node | null }
    interface State<T> { value: T }
    interface SharedProps {
        key?: string | number; ref?: Ref; modifier?: Modifier; children?: Child;
        slots?: Readonly<Record<string, Child>>;
        w?: ComposeDpInput; h?: ComposeDpInput; padding?: ComposePaddingInput; bg?: ComposeColorInput;
        weight?: number; alpha?: number; testTag?: string; contentDescription?: string | null;
        [event: `on${string}`]: Listener | undefined;
    }
    type Props<N extends ComponentName> = Catalog[N] & SharedProps;
    interface Node<N extends ComponentName = ComponentName> {
        // Rhino ComposeNode's own members and shortcut accessors (api-coverage P3.3, Q104 / Q106); writing an accessor is set.
        readonly type: N; readonly key: string | number | null; readonly nodeId: number;
        /** The node this one was appended to (or a slot of), else null. */
        readonly parent: Node | null; readonly children: readonly Node[];
        w: ComposeDpInput | undefined; h: ComposeDpInput | undefined; padding: ComposePaddingInput | undefined; bg: ComposeColorInput | undefined;
        weight: number | undefined; alpha: number | undefined; testTag: string | undefined; contentDescription: string | null | undefined;
        toString(): string;
        set(value: Partial<Props<N>>): this;
        get<K extends keyof Props<N>>(name: K): Props<N>[K];
        append(value: Child): this; insert(index: number, value: Child): this; remove(value: Node | number): this;
        replace(value: Child): this; clear(): this; slot(name: string, value: Child): this;
        on(name: string, callback: Listener): this; off(name: string, callback?: Listener): this;
        focus(): Promise<void>; blur(): Promise<void>;
        scrollTo(target: number | { index?: number; offset?: number }): Promise<void>;
        edit(value: { text?: string; selection?: { start: number; end: number } }): Promise<void>;
    }
    /** Rhino's ComposeError (code INVALID_ARGUMENT for facade argument errors; plugin codes from the host). */
    interface ComposeError extends Error {
        readonly name: "ComposeError"; code: string; nodeId: number | null; prop: string | null; cause: unknown; retryable: boolean;
    }
    interface ComposeErrorConstructor {
        new(message?: string, code?: string, nodeId?: number | null, prop?: string | null, cause?: unknown): ComposeError;
        (message?: string, code?: string, nodeId?: number | null, prop?: string | null, cause?: unknown): ComposeError;
        readonly prototype: ComposeError;
    }
    interface Theme { seed?: ComposeColorInput; colors?: Readonly<Record<string, ComposeColorInput>>; dark?: boolean | 'system'; dynamicColor?: boolean; typography?: { fontFamily?: string; scale?: number } }
    interface Options { theme?: Theme }
    interface DialogOptions extends Options { type?: 'alert' | 'bottomSheet'; cancelable?: boolean }
    /** Floating dimensions/position use physical pixels; -1/-2 select match/wrap content. */
    interface FloatyOptions extends Options { width?: number; height?: number; x?: number; y?: number; focusable?: boolean; touchable?: boolean }
    interface Session {
        readonly id: string; readonly root: Node | null; isClosed(): boolean;
        update<T>(callback: () => T): T; flush(): Promise<void>;
        render(root: Node | (() => Node)): Promise<void>; setTheme(theme: Theme): Promise<void>;
        post(callback: () => void, delay?: number): void;
        on(event: string, callback: (event: Event) => void): this; off(event: string, callback: (event: Event) => void): this;
        close(): Promise<void>;
        /** Requires a Scaffold with the default snackbar host; delivers one terminal callback. */
        showSnackbar(message: string, options?: { actionLabel?: string; duration?: 'short' | 'long' | 'indefinite'; onAction?: () => void; onDismiss?: () => void }): Promise<void>;
    }
    interface FloatySession extends Session {
        readonly session: Session;
        setPosition(x: number, y: number): Promise<void>; setSize(width: number, height: number): Promise<void>;
        requestFocus(): Promise<void>; disableFocus(): Promise<void>; setTouchable(touchable: boolean): Promise<void>;
        getX(): Promise<number>; getY(): Promise<number>; getWidth(): Promise<number>; getHeight(): Promise<number>;
        /** No adjustment frame (as Rhino raw windows): false is a no-op, true rejects with ComposeError INVALID_ARGUMENT. */
        setAdjustEnabled(enabled: boolean): Promise<void>;
    }
    interface Modifier {
        padding(all: ComposeDpInput): Modifier;
        padding(horizontal: ComposeDpInput, vertical: ComposeDpInput): Modifier;
        padding(start: ComposeDpInput, top: ComposeDpInput, end: ComposeDpInput, bottom: ComposeDpInput): Modifier;
        size(size: ComposeDpInput): Modifier;
        size(width: ComposeDpInput, height: ComposeDpInput): Modifier;
        width(width: ComposeDpInput): Modifier;
        height(height: ComposeDpInput): Modifier;
        fillMaxWidth(fraction?: number): Modifier;
        fillMaxHeight(fraction?: number): Modifier;
        fillMaxSize(fraction?: number): Modifier;
        /** Requires a Column/Row parent. */
        weight(weight: number, fill?: boolean): Modifier;
        /** Requires a Box parent. */
        align(alignment: ComposeBoxAlignment): Modifier;
        background(color: ComposeColorInput, shape?: ComposeShapeInput): Modifier;
        border(width: ComposeDpInput, color: ComposeColorInput, shape?: ComposeShapeInput): Modifier;
        clip(shape: ComposeShapeInput): Modifier;
        alpha(alpha: number): Modifier;
        clickable(callback: Listener, enabled?: boolean): Modifier;
        verticalScroll(enabled?: boolean): Modifier;
        horizontalScroll(enabled?: boolean): Modifier;
        offset(x: ComposeDpInput, y: ComposeDpInput): Modifier;
        aspectRatio(ratio: number): Modifier;
        testTag(tag: string): Modifier;
        semantics(contentDescription: string | null): Modifier;
    }
    interface ComposeCatalogProps {
        /** @invocation NODE @children NONE @scope ANY */
        "AlertDialog": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "open"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children MANY @scope BOX */
        "Box": {
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"topStart"},"update":"SET_PROPS"} */
            "alignment"?: "bottomCenter" | "bottomEnd" | "bottomStart" | "center" | "centerEnd" | "centerStart" | "topCenter" | "topEnd" | "topStart";
            /** @aliasFor alignment */
            "contentAlignment"?: "bottomCenter" | "bottomEnd" | "bottomStart" | "center" | "centerEnd" | "centerStart" | "topCenter" | "topEnd" | "topStart";
        };
        /** @invocation NODE @children MANY @scope ANY */
        "Button": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "Card": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "color"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{"minimum":0.0},"default":null,"update":"SET_PROPS"} */
            "elevation"?: ComposeDpInput;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "Checkbox": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "checked"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "CircularProgressIndicator": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "color"?: ComposeColorInput | null;
            /** @catalog {"constraints":{"maximum":1.0,"minimum":0.0},"default":{"kind":"NULL","value":null},"update":"SET_PROPS"} */
            "progress"?: null | number;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "trackColor"?: ComposeColorInput | null;
        };
        /** @invocation NODE @children MANY @scope COLUMN_ROW */
        "Column": {
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"start"},"update":"SET_PROPS"} */
            "alignment"?: "center" | "end" | "start";
            /** @aliasFor alignment */
            "horizontalAlignment"?: "center" | "end" | "start";
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"top"},"update":"SET_PROPS"} */
            "arrangement"?: "bottom" | "center" | "spaceAround" | "spaceBetween" | "spaceEvenly" | "top";
            /** @aliasFor arrangement */
            "verticalArrangement"?: "bottom" | "center" | "spaceAround" | "spaceBetween" | "spaceEvenly" | "top";
            /** @catalog {"constraints":{"minimum":0.0},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "spacing"?: ComposeDpInput;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "ElevatedButton": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "FilledTonalButton": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "HorizontalDivider": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "color"?: ComposeColorInput | null;
            /** @catalog {"constraints":{"minimum":0.0},"default":{"kind":"DP","value":1.0},"update":"SET_PROPS"} */
            "thickness"?: ComposeDpInput;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "Icon": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "name": ComposeIconNameInput;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "tint"?: ComposeColorInput | null;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "IconButton": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "Image": {
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"fit"},"update":"SET_PROPS"} */
            "contentScale"?: "crop" | "fillBounds" | "fillHeight" | "fillWidth" | "fit" | "inside" | "none";
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "src": ComposeImageInput;
        };
        /** @invocation NODE @children LAZY_ITEMS @scope ANY */
        "LazyColumn": {
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"start"},"update":"SET_PROPS"} */
            "alignment"?: "center" | "end" | "start";
            /** @aliasFor alignment */
            "horizontalAlignment"?: "center" | "end" | "start";
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"top"},"update":"SET_PROPS"} */
            "arrangement"?: "bottom" | "center" | "spaceAround" | "spaceBetween" | "spaceEvenly" | "top";
            /** @aliasFor arrangement */
            "verticalArrangement"?: "bottom" | "center" | "spaceAround" | "spaceBetween" | "spaceEvenly" | "top";
            /** @catalog {"constraints":{"listKinds":["DP"],"listMaximum":4,"listMinimum":1},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "contentPadding"?: ComposeDpInput | ReadonlyArray<ComposeDpInput>;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "reverseLayout"?: boolean;
            /** @catalog {"constraints":{"minimum":0.0},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "spacing"?: ComposeDpInput;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "userScrollEnabled"?: boolean;
        };
        /** @invocation NODE @children LAZY_ITEMS @scope ANY */
        "LazyRow": {
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"top"},"update":"SET_PROPS"} */
            "alignment"?: "bottom" | "center" | "top";
            /** @aliasFor alignment */
            "verticalAlignment"?: "bottom" | "center" | "top";
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"start"},"update":"SET_PROPS"} */
            "arrangement"?: "center" | "end" | "spaceAround" | "spaceBetween" | "spaceEvenly" | "start";
            /** @aliasFor arrangement */
            "horizontalArrangement"?: "center" | "end" | "spaceAround" | "spaceBetween" | "spaceEvenly" | "start";
            /** @catalog {"constraints":{"listKinds":["DP"],"listMaximum":4,"listMinimum":1},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "contentPadding"?: ComposeDpInput | ReadonlyArray<ComposeDpInput>;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "reverseLayout"?: boolean;
            /** @catalog {"constraints":{"minimum":0.0},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "spacing"?: ComposeDpInput;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "userScrollEnabled"?: boolean;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "LinearProgressIndicator": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "color"?: ComposeColorInput | null;
            /** @catalog {"constraints":{"maximum":1.0,"minimum":0.0},"default":{"kind":"NULL","value":null},"update":"SET_PROPS"} */
            "progress"?: null | number;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "trackColor"?: ComposeColorInput | null;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "OutlinedButton": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "OutlinedTextField": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"default"},"update":"SET_PROPS"} */
            "imeAction"?: "default" | "done" | "go" | "next" | "none" | "previous" | "search" | "send";
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "isError"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"text"},"update":"SET_PROPS"} */
            "keyboardType"?: "ascii" | "decimal" | "email" | "number" | "numberPassword" | "password" | "phone" | "text" | "uri";
            /** @catalog {"constraints":{"integral":true,"maximum":2147483647.0,"minimum":1.0},"default":{"kind":"NUMBER","value":2147483647.0},"update":"SET_PROPS"} */
            "maxLines"?: number;
            /** @catalog {"constraints":{"integral":true,"maximum":2147483647.0,"minimum":1.0},"default":{"kind":"NUMBER","value":1.0},"update":"SET_PROPS"} */
            "minLines"?: number;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "readOnly"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "singleLine"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "style"?: "bodyLarge" | "bodyMedium" | "bodySmall" | "displayLarge" | "displayMedium" | "displaySmall" | "headlineLarge" | "headlineMedium" | "headlineSmall" | "labelLarge" | "labelMedium" | "labelSmall" | "titleLarge" | "titleMedium" | "titleSmall" | ComposeTextStyleInput;
            /** @catalog {"constraints":{},"default":{"kind":"STRING","value":""},"update":"EDIT_COMMAND"} */
            "text"?: string;
            /** @aliasFor text */
            "value"?: string;
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"none"},"update":"SET_PROPS"} */
            "visualTransformation"?: "none" | "password";
        };
        /** @invocation NODE @children NONE @scope ANY */
        "RadioButton": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "checked"?: boolean;
            /** @aliasFor checked */
            "selected"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
        };
        /** @invocation NODE @children MANY @scope COLUMN_ROW */
        "Row": {
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"top"},"update":"SET_PROPS"} */
            "alignment"?: "bottom" | "center" | "top";
            /** @aliasFor alignment */
            "verticalAlignment"?: "bottom" | "center" | "top";
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"start"},"update":"SET_PROPS"} */
            "arrangement"?: "center" | "end" | "spaceAround" | "spaceBetween" | "spaceEvenly" | "start";
            /** @aliasFor arrangement */
            "horizontalArrangement"?: "center" | "end" | "spaceAround" | "spaceBetween" | "spaceEvenly" | "start";
            /** @catalog {"constraints":{"minimum":0.0},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "spacing"?: ComposeDpInput;
        };
        /** @invocation NODE @children SINGLE @scope ANY */
        "Scaffold": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "Slider": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{"listKinds":["NUMBER"],"listMaximum":2,"listMinimum":2},"default":{"kind":"LIST","value":[{"kind":"NUMBER","value":0.0},{"kind":"NUMBER","value":1.0}]},"update":"SET_PROPS"} */
            "range"?: readonly [number, number];
            /** @catalog {"constraints":{"integral":true,"maximum":2147483647.0,"minimum":0.0},"default":{"kind":"NUMBER","value":0.0},"update":"SET_PROPS"} */
            "steps"?: number;
            /** @catalog {"constraints":{"maximum":3.4028234663852886e+38,"minimum":-3.4028234663852886e+38},"default":{"kind":"NUMBER","value":0.0},"update":"SET_PROPS"} */
            "value"?: number;
        };
        /** @invocation COMMAND @children NONE @scope ANY */
        "Snackbar": {
            /** @catalog {"constraints":{},"default":{"kind":"NULL","value":null},"update":"SET_PROPS"} */
            "actionLabel"?: null | string;
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"short"},"update":"SET_PROPS"} */
            "duration"?: "indefinite" | "long" | "short";
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "message": string;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "Spacer": {
        };
        /** @invocation NODE @children SINGLE @scope ANY */
        "Surface": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "color"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"SHAPE","value":{"radius":0.0,"shape":"RECTANGLE"}},"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
            /** @catalog {"constraints":{"minimum":0.0},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "tonalElevation"?: ComposeDpInput;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "Switch": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "checked"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "Text": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "color"?: ComposeColorInput | null;
            /** @catalog {"constraints":{"minimum":0.0,"minimumExclusive":true},"default":null,"update":"SET_PROPS"} */
            "fontSize"?: ComposeSpInput;
            /** @catalog {"constraints":{"integral":true,"maximum":1000.0,"minimum":1.0},"default":null,"update":"SET_PROPS"} */
            "fontWeight"?: number;
            /** @catalog {"constraints":{"integral":true,"maximum":2147483647.0,"minimum":1.0},"default":{"kind":"NUMBER","value":2147483647.0},"update":"SET_PROPS"} */
            "maxLines"?: number;
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"clip"},"update":"SET_PROPS"} */
            "overflow"?: "clip" | "ellipsis" | "visible";
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "selectable"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "style"?: "bodyLarge" | "bodyMedium" | "bodySmall" | "displayLarge" | "displayMedium" | "displaySmall" | "headlineLarge" | "headlineMedium" | "headlineSmall" | "labelLarge" | "labelMedium" | "labelSmall" | "titleLarge" | "titleMedium" | "titleSmall" | ComposeTextStyleInput;
            /** @catalog {"constraints":{},"default":{"kind":"STRING","value":""},"update":"SET_PROPS"} */
            "text"?: string;
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"start"},"update":"SET_PROPS"} */
            "textAlign"?: "center" | "end" | "justify" | "left" | "right" | "start";
        };
        /** @invocation NODE @children MANY @scope ANY */
        "TextButton": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "TextField": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"default"},"update":"SET_PROPS"} */
            "imeAction"?: "default" | "done" | "go" | "next" | "none" | "previous" | "search" | "send";
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "isError"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"text"},"update":"SET_PROPS"} */
            "keyboardType"?: "ascii" | "decimal" | "email" | "number" | "numberPassword" | "password" | "phone" | "text" | "uri";
            /** @catalog {"constraints":{"integral":true,"maximum":2147483647.0,"minimum":1.0},"default":{"kind":"NUMBER","value":2147483647.0},"update":"SET_PROPS"} */
            "maxLines"?: number;
            /** @catalog {"constraints":{"integral":true,"maximum":2147483647.0,"minimum":1.0},"default":{"kind":"NUMBER","value":1.0},"update":"SET_PROPS"} */
            "minLines"?: number;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "readOnly"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "singleLine"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "style"?: "bodyLarge" | "bodyMedium" | "bodySmall" | "displayLarge" | "displayMedium" | "displaySmall" | "headlineLarge" | "headlineMedium" | "headlineSmall" | "labelLarge" | "labelMedium" | "labelSmall" | "titleLarge" | "titleMedium" | "titleSmall" | ComposeTextStyleInput;
            /** @catalog {"constraints":{},"default":{"kind":"STRING","value":""},"update":"EDIT_COMMAND"} */
            "text"?: string;
            /** @aliasFor text */
            "value"?: string;
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"none"},"update":"SET_PROPS"} */
            "visualTransformation"?: "none" | "password";
        };
        /** @invocation NODE @children NONE @scope ANY */
        "TopAppBar": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
        };
    }
    interface ComposeV2CatalogProps {
        /** @invocation NODE @children NONE @scope ANY */
        "AssistChip": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
        };
        /** @invocation NODE @children SINGLE @scope ANY */
        "Badge": {
            /** @catalog {"constraints":{},"default":{"kind":"STRING","value":""},"update":"SET_PROPS"} */
            "text"?: string;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "visible"?: boolean;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "DatePicker": {
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"picker"},"update":"SET_PROPS"} */
            "displayMode"?: "input" | "picker";
            /** @catalog {"constraints":{"integral":true,"maximum":253402214400000.0,"minimum":-12212553600000.0},"default":{"kind":"NULL","value":null},"update":"SET_PROPS"} */
            "selectedDateMillis"?: null | number;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "showModeToggle"?: boolean;
            /** @catalog {"constraints":{"integral":true,"maximum":9999.0,"minimum":1583.0},"default":{"kind":"NUMBER","value":2100.0},"update":"SET_PROPS"} */
            "yearEnd"?: number;
            /** @catalog {"constraints":{"integral":true,"maximum":9999.0,"minimum":1583.0},"default":{"kind":"NUMBER","value":1900.0},"update":"SET_PROPS"} */
            "yearStart"?: number;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "DropdownMenu": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "open"?: boolean;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "DropdownMenuItem": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "FilterChip": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "selected"?: boolean;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "FloatingActionButton": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children LAZY_ITEMS @scope ANY */
        "HorizontalPager": {
            /** @catalog {"constraints":{"integral":true,"maximum":2147483647.0,"minimum":0.0},"default":{"kind":"NUMBER","value":0.0},"update":"SET_PROPS"} */
            "page"?: number;
            /** @catalog {"constraints":{"minimum":0.0},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "pageSpacing"?: ComposeDpInput;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "userScrollEnabled"?: boolean;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "InputChip": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "selected"?: boolean;
        };
        /** @invocation NODE @children LAZY_ITEMS @scope ANY */
        "LazyVerticalGrid": {
            /** @catalog {"constraints":{"integral":true,"maximum":64.0,"minimum":1.0},"default":{"kind":"NUMBER","value":2.0},"update":"SET_PROPS"} */
            "columns"?: number;
            /** @catalog {"constraints":{"listKinds":["DP"],"listMaximum":4,"listMinimum":1},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "contentPadding"?: ComposeDpInput | ReadonlyArray<ComposeDpInput>;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "reverseLayout"?: boolean;
            /** @catalog {"constraints":{"minimum":0.0},"default":{"kind":"DP","value":0.0},"update":"SET_PROPS"} */
            "spacing"?: ComposeDpInput;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "userScrollEnabled"?: boolean;
        };
        /** @invocation NODE @children SINGLE @scope ANY */
        "ModalBottomSheet": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "cancelable"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "open"?: boolean;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "shape"?: ComposeShapeInput;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "NavigationBar": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "NavigationBarItem": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "alwaysShowLabel"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "selected"?: boolean;
        };
        /** @invocation NODE @children SINGLE @scope ANY */
        "NavigationDrawer": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "gesturesEnabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "open"?: boolean;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "NavigationDrawerItem": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "selected"?: boolean;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "NavigationRail": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "NavigationRailItem": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "alwaysShowLabel"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "selected"?: boolean;
        };
        /** @invocation NODE @children SINGLE @scope ANY */
        "PullToRefresh": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "refreshing"?: boolean;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "SearchBar": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "expanded"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"STRING","value":""},"update":"SET_PROPS"} */
            "query"?: string;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "SegmentedButton": {
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"single"},"update":"SET_PROPS"} */
            "mode"?: "multi" | "single";
        };
        /** @invocation NODE @children NONE @scope ANY */
        "SegmentedButtonItem": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "selected"?: boolean;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "Tab": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "enabled"?: boolean;
        };
        /** @invocation NODE @children MANY @scope ANY */
        "TabRow": {
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "containerColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":null,"update":"SET_PROPS"} */
            "contentColor"?: ComposeColorInput | null;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "scrollable"?: boolean;
            /** @catalog {"constraints":{"integral":true,"maximum":2147483647.0,"minimum":0.0},"default":{"kind":"NUMBER","value":0.0},"update":"SET_PROPS"} */
            "selectedIndex"?: number;
        };
        /** @invocation NODE @children NONE @scope ANY */
        "TimePicker": {
            /** @catalog {"constraints":{},"default":{"kind":"ENUM","value":"picker"},"update":"SET_PROPS"} */
            "displayMode"?: "input" | "picker";
            /** @catalog {"constraints":{"integral":true,"maximum":23.0,"minimum":0.0},"default":{"kind":"NUMBER","value":0.0},"update":"SET_PROPS"} */
            "hour"?: number;
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":true},"update":"SET_PROPS"} */
            "is24Hour"?: boolean;
            /** @catalog {"constraints":{"integral":true,"maximum":59.0,"minimum":0.0},"default":{"kind":"NUMBER","value":0.0},"update":"SET_PROPS"} */
            "minute"?: number;
        };
        /** @invocation NODE @children SINGLE @scope ANY */
        "Tooltip": {
            /** @catalog {"constraints":{},"default":{"kind":"BOOLEAN","value":false},"update":"SET_PROPS"} */
            "open"?: boolean;
        };
    }
    type ComposeCatalogNodeName = "AlertDialog" | "Box" | "Button" | "Card" | "Checkbox" | "CircularProgressIndicator" | "Column" | "ElevatedButton" | "FilledTonalButton" | "HorizontalDivider" | "Icon" | "IconButton" | "Image" | "LazyColumn" | "LazyRow" | "LinearProgressIndicator" | "OutlinedButton" | "OutlinedTextField" | "RadioButton" | "Row" | "Scaffold" | "Slider" | "Spacer" | "Surface" | "Switch" | "Text" | "TextButton" | "TextField" | "TopAppBar";
    type ComposeV2NodeName = "AssistChip" | "Badge" | "DatePicker" | "DropdownMenu" | "DropdownMenuItem" | "FilterChip" | "FloatingActionButton" | "HorizontalPager" | "InputChip" | "LazyVerticalGrid" | "ModalBottomSheet" | "NavigationBar" | "NavigationBarItem" | "NavigationDrawer" | "NavigationDrawerItem" | "NavigationRail" | "NavigationRailItem" | "PullToRefresh" | "SearchBar" | "SegmentedButton" | "SegmentedButtonItem" | "Tab" | "TabRow" | "TimePicker" | "Tooltip";

    interface Core {
        (root: Node | (() => Node), options?: Options): Promise<Session>;
        createElement<N extends ComponentName>(type: N, props?: Props<N> | null, ...children: Child[]): Node<N>;
        state<T>(initial: T): State<T>; ref(): Ref; modifier(): Modifier;
        batch<T>(callback: () => T): T;
        memo<T extends Node>(build: () => T, dependencies: readonly unknown[], options?: { key?: string | number }): T;
        post(callback: () => void, delay?: number): unknown;
        mount(root: Node | (() => Node), options?: Options): Promise<Session>;
        attach(container: NativeViewToken, root: Node | (() => Node), options?: Options): Promise<Session>;
        dialog(root: Node | (() => Node), options?: DialogOptions): Promise<Session>;
        floaty(root: Node | (() => Node), options?: FloatyOptions): Promise<FloatySession>;
        isAvailable(): Promise<boolean>;
        version(): Promise<{ plugin: number; contract: number; compose: string }>;
        theme(): Theme | undefined; theme(value: Theme): Theme;
        readonly sessions: readonly Session[];
        readonly ComposeError: ComposeErrorConstructor;
    }
    type Api = Core & { readonly [N in ComponentName]: (props?: Props<N> | null, ...children: Child[]) => Node<N> };
}
