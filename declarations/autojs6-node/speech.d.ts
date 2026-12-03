/** Async speech plugin access for Node main threads and Workers. No global speech is injected. */
declare module "speech" {
  namespace speech {
    /** Optional whole-operation deadline and cancellation. Ordinary calls have no added runtime deadline. */
    type CallOptions = Pick<AutoJs6Node.BridgeCallOptions, "signal" | "timeoutMs">;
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
        speak(text: string, options?: SpeakOptions | null, callOptions?: CallOptions): Promise<import("tts").Result>;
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
        interface SpeakOptions extends Omit<import("tts").SpeechOptions, 'engine' | 'voice' | 'rate' | 'speechRate'> {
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
  const speech: speech.API;
  export = speech;
}
declare module "autojs6:speech" { import speech = require("speech"); export = speech; }
