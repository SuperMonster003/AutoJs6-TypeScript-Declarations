/**
 * Rhino's pdf module (3-Paper PDF) for Node main threads and Workers, over the host's pdf bridge (host 6.8.1 or later
 * with the 3-Paper PDF plugin). Every member answers a Promise with a non-enumerable `cancel()`; the `xxxAsync` names
 * are the same calls. Codes, options and defaults are those of Rhino's pdf: paths follow the working directory of the
 * script, default outputs go to `Documents/3-Paper PDF` and results carry the real path. Capabilities per call: reading
 * needs files; writing methods, `renderToFile`, `extractImages`, `save` and `render` without `encoding: 'base64'` also
 * need files.write; `text` with `ocr` true or `'always'` also needs ocr; `view` and viewer sessions need files and ui.
 * The methods of contract version 2 (`forms`, `fillForm`, `watermark`, `stamp`, `addTextLayer`, `compress`, `setInfo`,
 * `setOutline`, `makeSearchable`, on the module and on PdfDocument) need 3-Paper PDF 1.1.0, with 1.0.0 they reject
 * with UNSUPPORTED; `forms` reads, the others write (files.write), and `makeSearchable` also needs ocr.
 */
declare module "pdf" {
  namespace pdf {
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
  const pdf: pdf.API;
  export = pdf;
}
declare module "autojs6:pdf" { import pdf = require("pdf"); export = pdf; }
