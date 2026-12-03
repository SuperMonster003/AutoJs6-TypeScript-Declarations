const speechAvailable: boolean = speech.isAvailable();
const speechCapabilities: Internal.Speech.Capabilities = $speech.capabilities();
const speechFeatures: boolean = speechCapabilities.features.includes('asrStreaming');
const speechText: string = speech.recognize('./voice.wav').text;
const speechLanguage: string | undefined = speech.recognize('./voice.wav', { language: 'zh', hotwords: ['AutoJs6'] }).language;
const speechResult: Promise<Internal.Speech.Recognition> = speech.recognizeAsync(new Int16Array(16000), { sampleRate: 8000 });
speech.recognize(files.readBytes('./voice.pcm'), { sampleRate: 48000 }).warnings.forEach(warning => warning.code === 'LIMIT_EXCEEDED');
const speechWav: string = speech.synthesize('Hello', './out.wav').path;
speech.synthesizeAsync('Hello', './out.wav', { speed: 1.1, speaker: 'SSB0005' }).then(result => result.warnings.length + result.speakerId);
const speechVoice: number = speech.detectVoice('./voice.wav', { threshold: 0.5 }).segments.reduce((sum, segment) => sum + segment.endMillis - segment.startMillis, 0);
const speechSession: Internal.Speech.Session = speech.listen({ source: 'external' })
    .on('partial', event => event.segmentIndex)
    .on('final', event => event.tags?.emotion ?? event.endMillis)
    .on('endpoint', () => undefined)
    .on('vad', event => event.active)
    .on('warning', warning => warning.code === 'PERMISSION_DENIED')
    .on('error', error => error.code === 'SESSION_CLOSED' && error.name === 'SpeechError')
    .on('end', event => event.reason === 'overflow' || event.text)
    .feed(new Int16Array(16000)).stop();
const speechReason: Internal.Speech.EndReason | 'script-exit' | null = speechSession.reason;
const speechRound: number = speechSession.round;
speech.wake(['hello'], { thenListen: true }).on('wake', event => event.listen?.stop()).stop();
speech.wake({ keyword: 'hello', boost: 1, threshold: 0.2 }, { minIntervalMillis: 3000, thenListen: { silenceEndMillis: 800 } })
    .on('wake', event => event.score ?? event.timestampMillis)
    .on('end', event => event.reason);
speech.models.installAsync('example', { onProgress(done, total) { done / total; } });
const speechDefault: Internal.Speech.ModelInfo | null = speech.models.getDefault('asr');
const speechCatalog: boolean = speech.models.refreshCatalog().updated;
speech.models.importFile('./model.tar.bz2', { id: 'asr.custom', kind: 'asr', languages: ['zh'], acceptLicense: true });
const speechLicense: boolean = speech.models.list({ kind: 'tts', installed: true })[0].license.commercialUse;
const speechError: Error = new speech.SpeechError('Example', 'MODEL_MISSING');
const speechCode: Internal.Speech.ErrorCode | (string & {}) = speech.SpeechError('Example').code;
speech.speak('Hello', { speed: 1.1 });
speech.speak('Hello', { model: 'tts.kokoro.multi-lang.v1_1', speaker: 3, language: 'zh', pitch: 1.2 });
const speechDiarization: Internal.Speech.Diarization = speech.diarize('./meeting.wav', { speakers: 2, threshold: 0.85, identify: true, onProgress: (done, total) => done / total });
const speechTurn: number = speechDiarization.segments[0].speaker + speechDiarization.speakers + speechDiarization.durationMillis;
const speechNamed: string | null = speechDiarization.names?.[0].name ?? null;
speech.diarizeAsync('./meeting.wav', { model: 'segment.pyannote.3-0', speakerModel: 'speaker.eres2net.3dspeaker.en-voxceleb' }).then(result => result.modelId);
const speechSpokenLanguage: string = speech.detectLanguage('./voice.mp3', { windows: 5 }).language;
speech.detectLanguageAsync('./voice.mp3').then(result => result.candidates[0].score + result.segments[0].endMillis);
const speechLabel: Internal.Speech.TaggedLabel = speech.tag('./street.wav', { topK: 3 }).labels[0];
speech.tagAsync('./street.wav', { timeline: true }).then(result => result.timeline?.[0].labels[0].mid ?? speechLabel.label);
const speechAnalysisKinds: Internal.Speech.Kind[] = ['speaker', 'segment', 'langid', 'tagger'];
const speechSegmentDefault: Internal.Speech.ModelInfo | null = speech.models.getDefault('segment');
const speechAnalysisFeature: Internal.Speech.Feature = 'audioTagging';
// @ts-expect-error The analyses take a file path, not PCM.
speech.diarize(new Int16Array(16000));
// @ts-expect-error The language detection result has no labels.
speech.detectLanguage('./voice.wav').labels;
// @ts-expect-error The engine is fixed for speech.speak.
speech.speak('Hello', { engine: 'other' });
// @ts-expect-error The rate comes from speed.
speech.speak('Hello', { speechRate: 1.5 });
// @ts-expect-error Only WAV output is supported.
speech.synthesize('Hello', './out.mp3', { format: 'mp3' });
// @ts-expect-error External listening is fixed to 16 kHz.
speech.listen({ source: 'external', sampleRate: 44100 });
// @ts-expect-error Dictation rounds of a wake session always record the microphone.
speech.wake('hello', { thenListen: { source: 'external' } });
// @ts-expect-error The voice activity result carries no model id.
speech.detectVoice('./voice.wav').modelId;
const speechLease: Internal.Speech.Lease = speech.prepare({ kind: 'kws' });
speech.prepareAsync({ model: 'asr.zh', language: 'zh' }).then(lease => lease.loadMillis + lease.leaseId.length);
const speechReleased: boolean = speech.release(speechLease.leaseId);
const speechRemaining: number = speech.release();
speech.listen({ keepLoaded: 30 }).on('ready', event => event.leaseId ?? event.sessionId);
speech.wake('hello', { background: true, keepLoaded: true })
    .on('paused', event => event.reason === 'listen' || event.reason === 'plugin')
    .on('resumed', event => event.reason === 'wake');
const speechResidentConfig: Internal.Speech.ResidentConfig = speech.resident.set(['hello macaw', { keyword: 'open memo', action: 'script', script: './memo.js', arguments: 'quick' }]);
speech.resident.set({ rules: speech.resident.get().rules });
const speechResidentRestart: boolean = speech.resident.enable().restartNeeded || speech.resident.disable().started;
const speechResidentEnabled: boolean = speech.resident.enabled;
speech.resident.on('hit', hit => hit.action === 'broadcast' && hit.timeMillis > 0 && hit.matchedText);
speech.resident.off('hit');
const speechV3Feature: Internal.Speech.Feature = 'speechBackgroundWake';
const speechV3Code: Internal.Speech.ErrorCode = 'LEASE_NOT_FOUND';
// @ts-expect-error keepLoaded belongs to the top level, not to a dictation round.
speech.wake('hello', { thenListen: { keepLoaded: true } });
// @ts-expect-error Synthesis is not prepared.
speech.prepare({ kind: 'tts' });
// @ts-expect-error The switch has no enabled field.
speech.resident.enable().enabled;
const speechWords: Internal.Speech.Word[] | undefined = speech.recognize('./voice.wav', { timestamps: true }).segments[0].words;
const speechWordStart: number = speechWords?.[0].startMillis ?? 0;
speech.listen({ timestamps: true }).on('final', event => event.words?.map(word => word.text + word.endMillis));
const speechYielding: Internal.Speech.WakeSession = speech.wake('hello', { background: true, autoYield: true, thenListen: { timestamps: true } })
    .on('paused', event => event.reason === 'app' || event.reason === 'script')
    .pause().resume();
const speechResidentPause: Internal.Speech.ResidentPause = speech.resident.pause();
const speechResidentResumed: boolean = speech.resident.resume().paused || speech.resident.paused;
const speechResidentYield: boolean | undefined = speech.resident.set({ autoYield: false }).autoYield ?? speech.resident.get().paused;
speech.resident.set({ rules: ['hello macaw'], autoYield: true });
const speechV4Features: Internal.Speech.Feature[] = ['speechTimestamps', 'speechPause', 'speechAutoYield'];
const speechBusyCode: Internal.Speech.ErrorCode = 'MICROPHONE_BUSY';
// @ts-expect-error autoYield belongs to the wake session, not to a dictation round.
speech.wake('hello', { thenListen: { autoYield: true } });
// @ts-expect-error resident.set does not take the paused state.
speech.resident.set({ paused: true });
// @ts-expect-error Word times are read only.
speechWords![0].startMillis = 0;
