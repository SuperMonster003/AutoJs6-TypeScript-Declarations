/// <reference path="../../declarations/autojs6/index.d.ts" />

// Compile only. No Android API or external service is executed.
type CoverageIsAny<T> = 0 extends 1 & T ? true : false;
const modeIsNotAny: CoverageIsAny<typeof pinyin.MODE_NORMAL> = false;
const styleIsNotAny: CoverageIsAny<Internal.Pinyin.ConvertOptions['style']> = false;
const optionsModeIsNotAny: CoverageIsAny<Internal.Pinyin.ConvertOptions['mode']> = false;
const disposableIsNotAny: CoverageIsAny<ReturnType<typeof threads.disposable>> = false;
const pinyinModeValue: Internal.Pinyin.ModeValue = pinyin.MODE_NORMAL.value;
const pinyinStyleValue: Internal.Pinyin.StyleValue = pinyin.STYLE_TONE.getValue();
const pinyinEnumName: string = pinyin.MODE_NORMAL.name();
const pinyinEnumOrdinal: number = pinyin.STYLE_TONE.ordinal();
// @ts-expect-error The enum's nominal marker is not a script-visible string property.
pinyin.MODE_NORMAL.__pinyinMode;
// @ts-expect-error The enum's nominal marker is not a script-visible string property.
pinyin.STYLE_TONE.__pinyinStyle;
// @ts-expect-error A plain object with enum-like fields is not a runtime enum constant.
const counterfeitPinyinMode: Internal.PinyinMode = { value: 0, getValue: () => 0, name: () => 'NORMAL', ordinal: () => 0 };

const difference: number[] = Arrayx.subtract([1, 2], [2]);
const symmetricDifference: (number | string)[] = Arrayx.differ([1, 2], ['x']);
const union: number[] = Arrayx.union([1, 2], 3, [4]);
const sorted: number[] = Arrayx.sortedBy([1, 2], n => n * -1);
const randoms: number[] = [Mathx.mean([1, 2]), Mathx.mode([1, 2, 2]), Mathx.randFloat(),
    Mathx.random(0, 1), Mathx.randomFloat([0, 1]), Mathx.randomInt(10), randomFloat(), randomInt(1, 3)];
const parsed: number = Numberx.ensureNumberLike('50%');
const parsedList: number[] = Numberx.ensureNumbersLike(['1', 2], true, false);
const engineSet = engines.getEngines();
const engineSetIsNotAny: CoverageIsAny<typeof engineSet> = false;
const matched: boolean = util.checkStringArgument('abc', '[a-z]+');
const dimensions: number[] = [util.dpToPx(1), util.spToPx(1), util.pxToDp(1), util.pxToSp(1)];
const versions: Util.VersionCodes.Info[] = util.versionCodes.searchAll('Android');
const versionSummary: string = util.versionCodes.summary(true);
verbose('coverage', parsed);

const colorAliases: number[][] = [Color('#123456').rgb(), Color('#123456').rgba(), Color('#123456').argb(),
    Color('#123456').hsv(), Color('#123456').hsva(), Color('#123456').hsl(), Color('#123456').hsla()];
const rgb: number[] = colors.toRgb(0, 127, 255);
declare const colorOutput: Colors.FloatArray;
colors.toHsv('#123456', colorOutput);
colors.toHsv(0, 127, 255, colorOutput);
colors.toHsl('#123456', colorOutput);
colors.toHsl(0, 127, 255, colorOutput);
colors.toHsva('#123456', colorOutput);
colors.toHsva(0, 127, 255, 1, colorOutput);
console.build();
console.setContentTextColor(['red', 'green']);
console.setContentTextColors({ log: 'green', error: 'red' });
console.setContentTextColors('red', 'green');
console.setContentTextColors(['red', 'green']);
const emptyFlow: Flow<null> = flow.of();
auto.waitFor(1_000);
newInjectableWebView(context, 'https://example.com');
web.newInjectableWebView(context, 'https://example.com');
const ra = new RootAutomator(1_000);
ra.setScreenMetrics(1080, 1920);
ra.touchX(10); ra.touchY(20); ra.sendSync(); ra.sendMtSync();
ra.sendEvent(3, 53, 10); ra.touch(10, 20); ra.getDefaultId(); ra.setDefaultId(1); ra.exit();

const scalarCoordinates: number[] = [cX(), cY(), cX(.5, 'auto'), cY(.5, false), cX(10, 1080, null), cY(10, undefined, true)];
const crossCoordinates: number[] = [cXy(.5, '16:9'), cYx(.5, '16:9', 'auto'), cYx(10, 1080, false), cXy(.5, null, true)];
const nullableShortcutModes: number[] = [cX(.5, false, null), cY(.5, true, undefined),
    cXy(.5, 'auto', null), cYx(.5, false, undefined)];
// @ts-expect-error Ratio strings cannot request absolute mode.
cXy(.5, '16:9', false);
// @ts-expect-error The shortcut mode cannot also have a third non-null mode.
cYx(.5, true, false);

pinyin('汉字', { mode: pinyin.MODE_NORMAL, style: 'tone' });
// @ts-expect-error Mode must be an enum, supported number, or name.
pinyin('汉字', { mode: { invalid: true } });
// @ts-expect-error Invalid style names must not disappear into an unresolved alias.
pinyin('汉字', { style: 'not-a-style' });
const mailbox = threads.disposable<number>();
mailbox.setAndNotify(42);
const answer: number | null = mailbox.blockedGet(100);
// @ts-expect-error Disposable exposes named synchronization methods only.
mailbox.thisMethodDoesNotExist();
// @ts-expect-error Generic payload type must be preserved.
mailbox.setAndNotify('wrong');
threads.pool({ corePoolSize: 1, keepAliveTime: 1_000 });
// @ts-expect-error Pool options must resolve through the correct namespace.
threads.pool({ thisOptionDoesNotExist: true });

const sensorResult = sensors.register('rotation_vector' as string);
const sensorIsNotAny: CoverageIsAny<typeof sensorResult> = false;
sensorResult?.on('change', (event, ...values) => void values).unregister();
sensors.register('light')?.once('change', (event, lux) => { const value: number = lux; }).unregister();
sensors.register('light')?.on('change', (event, lux) => {
    // @ts-expect-error A known event's callback value is a number, not any.
    const invalidLightValue: string = lux;
});
// @ts-expect-error Generic sensors still reject nonexistent members.
sensorResult?.thisMethodDoesNotExist();
floaty.rawWindow('<frame/>');
declare const runtimeXml: XML;
floaty.window(runtimeXml);
// @ts-expect-error The script wrapper accepts XML or XML strings, not arbitrary objects.
floaty.rawWindow({ thisIsNotALayout: true });
const databaseRow = sqlite.open('/sdcard/compile-only.db').rawQuery('SELECT 1').next();
const rowIsNotAny: CoverageIsAny<typeof databaseRow> = false;
// @ts-expect-error Row fields are unknown until narrowed, not implicit any.
databaseRow?.unknownField.nonexistentMethod();

const axiosIsNotAny: CoverageIsAny<typeof axios> = false;
const dayjsIsNotAny: CoverageIsAny<typeof dayjs> = false;
const cheerioIsNotAny: CoverageIsAny<typeof cheerio> = false;
axios.get<{ name: string }>('https://example.com').then(response => response.data.name.toUpperCase());
const formatted: string = dayjs().add(1, 'day').format('YYYY-MM-DD');
const htmlText: string = cheerio.load('<p>Hello</p>')('p').text();
// @ts-expect-error Unknown third-party members must not pass through a blanket any.
axios.thisMethodDoesNotExist();
// @ts-expect-error Optional Dayjs plugins are not assumed to be loaded.
dayjs().utc();
// @ts-expect-error Cheerio query results expose their real methods.
cheerio.load('<p/>')('p').thisMethodDoesNotExist();

// Ordinary scripts do not automatically have conditional JSOX extensions.
// @ts-expect-error Requires the Array extension declaration and runtime enablement.
[1, 2].distinct();
// @ts-expect-error Requires the Math extension declaration and runtime enablement.
Math.random(1, 2);
// @ts-expect-error Requires the Number extension declaration and runtime enablement.
Number.parseFloat('ff', 16);

// The gallery module of the 3-Maple Image plugin.
const pickedImages: { path: string; dateTaken: number }[] | null = gallery.pick({ multiple: true, maxCount: 3, mimeTypes: ['image/png'] });
const convertedWidth: number = gallery.convert('a.png', { format: 'jpg', longEdge: 1080, background: '#ffffff' }).width;
const viewSession = $gallery.view(['a.png', 'b.png'], { index: 1 })
    .on('page', page => page.index + page.path.length)
    .on('close', event => event.reason);
viewSession.close({ finish: false });
const editedPath: Promise<string | null> = gallery.editAsync('a.png', { overwrite: true, keepExif: true });
const isGalleryError: boolean = new gallery.GalleryError('x', 'IO') instanceof gallery.GalleryError;
// @ts-expect-error Unknown size modes are rejected.
gallery.convert('a.png', { sizeMode: 'fit' });

// files.batchRename of the Batch Rename plugin.
const renamePlan = files.batchRename.plan(['a.txt', 'docs'], { search: /^(\w+)/g, replace: '$1_${padding=2}', enumerate: true, onConflict: 'number' });
renamePlan.items.forEach(item => { if (item.status === 'conflict' || item.kind === 'dir') item.excluded = true; });
const renameResult = files.batchRename.apply(renamePlan, { onProgress: (done, total, item) => item.newPath.length + done + total });
const renamedCount: number = $files.batchRename('docs', { search: 'txt', replace: 'md', target: 'extension', dateTime: false }).counts.renamed;
const undoState: 'restored' | 'recoveryRequired' = files.batchRename.undo(renameResult).state;
const undoneBatch: Promise<string> = files.batchRename.undoAsync(files.batchRename.history(1)[0].batchId).then(undone => undone.batchId);
const plannedNames: Promise<string[]> = files.batchRename.planAsync('a.txt', { search: '', format: 'lower' }).then(plan => plan.items.map(item => item.newName));
const isBatchRenameError: boolean = new files.batchRename.BatchRenameError('x', 'PLAN_STALE') instanceof files.batchRename.BatchRenameError;
// @ts-expect-error Unknown conflict policies are rejected.
files.batchRename.plan('a.txt', { search: 'a', onConflict: 'replace' });
// @ts-expect-error A search is required.
files.batchRename.plan('a.txt', { replace: 'b' });
// Batch Rename 1.1.0: presets, preview, pinyin, photo metadata and history cleanup.
const presetPlan = files.batchRename.plan('a.txt', { preset: 'Date prefix', dateTime: false });
const metadataMissing: boolean = files.batchRename.plan('photos', { search: /^.+$/, replace: '$DATE_TAKEN_YYYY_$CAMERA_MODEL', metadata: true }).items[0].metadataMissing;
const previewName: string = files.batchRename.preview('IMG_1.JPG', { search: 'IMG_', replace: 'Photo_', format: 'lower' }).newName;
const previewNames: string[] = files.batchRename.preview(['a.txt', { name: 'Album', isDirectory: true, lastModified: new Date() }], { search: '', pinyin: true, pinyinTone: 'mark', pinyinSeparator: 'hyphen', pinyinCase: 'capitalize', pinyinInitials: false }).map(it => it.newName);
const previewAsyncReason: Promise<string | null> = files.batchRename.previewAsync('a.txt', { search: 'a' }).then(it => it.reason);
const presetNames: string[] = files.batchRename.presets().map(preset => preset.name + preset.options.replace);
const importedPresets: string[] = files.batchRename.importPresets({ format: 'autojs6-batch-rename-presets', version: 1, presets: [{ name: 'p', options: { search: '^', regex: true } }] }, { onConflict: 'rename' }).imported;
const rejectedPresetIndex: Promise<number> = files.batchRename.importPresetsAsync('{}').then(result => result.rejected[0].index);
const presetsLater: Promise<number> = files.batchRename.presetsAsync().then(presets => presets.length);
const historyDeleted: boolean = files.batchRename.deleteHistory(files.batchRename.history()[0]);
const historyCleared: number = files.batchRename.clearHistory({ source: 'explorer' }) + files.batchRename.clearHistory();
// @ts-expect-error Unknown preset conflict policies are rejected.
files.batchRename.importPresets('{}', { onConflict: 'merge' });
// @ts-expect-error Unknown history sources are rejected.
files.batchRename.clearHistory({ source: 'plugin' });
// plugins.tools: the tools AutoJs6 plugins describe themselves.
const pluginToolNames: string[] = plugins.tools.list().filter(tool => tool.risk === 'readonly').map(tool => tool.name);
const pluginToolProvider: string | undefined = plugins.tools.providers().find(provider => provider.status !== 'available')?.detail;
const pluginToolText: string = plugins.tools.call('opencc_convert', { text: 'abc' }).result.text;
const pluginToolDirectories: string[] = plugins.tools.list()[0].directoryParameters;
const pluginToolKind: 'file' | 'directory' = plugins.tools.list()[0].outputs[0].kind;
const pluginToolExtracted: number | undefined = plugins.tools.call('archive_extract', { archive: 'a.zip' }, { outputs: { files: 'out/a' } }).outputs[0].files;
const pluginToolCount: number = plugins.tools.call('yolo_detect', { image: 'screen', model: 'models/yolo11n' }).result.count;
const pluginToolOutput: number = plugins.tools.call('imagequant_quantize', { image: 'screen' }, { outputs: { image: 'out/a.png' }, overwrite: true }).outputs[0].bytes;
const pluginToolAsync: Promise<number> = plugins.tools.callAsync('faketool_echo').then(answer => answer.durationMs);
// @ts-expect-error The tool name is required.
plugins.tools.call();
// @ts-expect-error Unknown options are rejected.
plugins.tools.call('opencc_convert', {}, { output: 'a.png' });
// memory: memory diagnostics of the AutoJs6 process.
const memoryHeap: number = memory.collect(3000).javaHeapUsed - $memory.snapshot().javaHeapUsed;
const memoryExitKind: Memory.ExitKind = memory.retained()[0].exitKind;
const memoryDump: string = memory.dumpHeap('./heap/');
const memoryWatched: boolean = memory.watch({ items: [] }, 'cache');
// @ts-expect-error The timeout is a number of milliseconds.
memory.collect('500');
// @ts-expect-error Primitive values cannot be watched.
memory.watch(1);
// settings: script export of the settings archive.
const settingsExport: Internal.Settings.ExportResult = settings.export();
const settingsExportPath: string = $settings.export('./exports/', [ 'appearance', 'general', 'credentials' ]).path;
const settingsSkipped: Internal.Settings.SkipReason = settings.export(null, 'appearance').skipped[0].reason;
const settingsCategory: Internal.Settings.CategoryKind = settings.categories()[0].kind;
const settingsDefaults: (Internal.Settings.CategoryId | Internal.Settings.PluginCategoryId)[] = settings.categories().filter(c => c.defaultSelected).map(c => c.id);
const settingsPlugins: Internal.Settings.PluginCategoryId[] = [ 'plugin:org.autojs.plugin.sample' ];
const settingsPluginExport: Internal.Settings.ExportResult = settings.export(null, [ 'appearance', ...settingsPlugins ]);
const settingsUnavailable: Internal.Settings.PluginUnavailableReason | undefined = settings.categories().find(c => c.kind === 'plugin' && !c.available)?.reason;
const settingsPluginSkipped: Internal.Settings.SkipReason = 'unavailable';
// @ts-expect-error categories are ids, not numbers.
settings.export(null, 1);
// @ts-expect-error categories() takes no argument.
settings.categories('appearance');
// ai: why the last 3-Stove Agent connection could not be made (AutoJs6 6.8.1).
const agentUnavailable: Internal.Ai.AgentUnavailableReason | undefined = ai.agent.status().reason;
// @ts-expect-error reason is one of the documented codes.
const agentUnknownReason: Internal.Ai.AgentLinkStatus = { state: 'detached', queuedCount: 0, reason: 'UNKNOWN' };
// camera: 3-Prism Camera (AutoJs6 6.8.1); the discovery calls in the synchronous, Promise and callback forms.
const cameraAvailable: boolean = camera.isAvailable();
const cameraListPromise: Promise<Internal.Camera.CameraInfo[]> = camera.list<Promise<Internal.Camera.CameraInfo[]>>();
camera.capabilities((value, error) => { if (error) console.log(error.code, error.details.holder); else console.log(value?.cameraCount); });
const cameraSession: Internal.Camera.Session = $camera.open({ resolution: '1280x720' })
    .analyze((img, meta) => { const kept = img.clone(); kept.recycle(); console.log(meta.seq, meta.dropped); })
    .on('close', reason => console.log(reason));
// @ts-expect-error facing is 'back' or 'front'.
camera.open({ facing: 'side' });
// alarms: 3-Chime Alarm (AutoJs6 6.8.1); snapshots with methods, typed events, alarms.system.
const alarmsAvailable: boolean = alarms.isAvailable();
const weekdayAlarm: Internal.Alarms.Alarm = alarms.add({ time: '07:30', repeat: [1, 2, 3, 4, 5], label: 'wake', snooze: { minutes: 9, max: 3 }, vibrate: [0, 500, 500, 500] });
const lastFriday: number[] = $alarms.preview({ time: '18:00', repeat: 'FREQ=MONTHLY;BYDAY=-1FR' }, 3);
const shiftAlarm: Internal.Alarms.Alarm = alarms.add({ time: { hour: 6, minute: 10 }, date: '2026-11-04', repeat: { freq: 'daily', interval: 3 }, tag: 'shift' });
const patchedAlarm: Internal.Alarms.Alarm = weekdayAlarm.update({ label: null, sound: { volume: 0.5 } }).disable();
const alarmBinding: Internal.Alarms.Binding = weekdayAlarm.bind('./after-wake.js', { events: ['dismiss', 'change'] });
const userAlarms: Internal.Alarms.Alarm[] = alarms.list({ source: ['user', 'intent'], enabled: true, label: /wake/ });
const alarmSubscription: Internal.Alarms.Subscription = alarms.on('ring', e => console.log(e.snoozeCount, e.occurrence));
alarms.once('change', e => console.log(e.action, e.source));
alarmSubscription.off();
alarms.off('ring');
const alarmEvent: Internal.Alarms.AlarmEvent | null = alarms.currentEvent();
if (alarmEvent !== null && alarmEvent.type === 'dismiss') console.log(alarmEvent.by, alarmEvent.scheduledAt);
const nextSystemAlarm: Internal.Alarms.System.NextAlarm | null = alarms.system.next();
alarms.system.setAlarm({ hour: 6, minute: 50, days: [1, 2, 3, 4, 5], package: 'com.android.deskclock' });
alarms.system.dismissAlarm({ mode: 'label', label: 'wake' });
const alarmHandlers: string[] = alarms.system.handlers('dismissAlarm');
const defaultRingtone: Internal.Alarms.Ringtone | null = alarms.ringtones.getDefault();
try { alarms.snooze(null, 5); } catch (e) { if (e instanceof alarms.AlarmError) console.log(e.code, e.hint); }
// @ts-expect-error a ring event has no action.
alarms.on('ring', e => console.log(e.action));
// @ts-expect-error mode is one of the four search modes.
alarms.system.dismissAlarm({ mode: 'first' });
// alarms.timers / alarms.stopwatch: 3-Chime Alarm 1.1.0 (AutoJs6 6.8.1); durations as milliseconds or '25m'.
const teaTimer: Internal.Alarms.Timer = alarms.timers.start('25m', { label: 'tea', vibrate: [0, 300], autoSilenceMinutes: 3 });
const shorterTimer: Internal.Alarms.Timer = teaTimer.addTime(-30000).pause();
const movedTimer: Internal.Alarms.Timer = alarms.timers.addTime(shorterTimer.id, '1m');
const timerEnd: number | null = alarms.timers.resume(movedTimer.id).endsAt;
const knownTimer: Internal.Alarms.Timer | null = alarms.timers.get(teaTimer.id);
const timerStates: Internal.Alarms.TimerState[] = alarms.timers.list().map(t => t.state);
const timerBinding: Internal.Alarms.Binding = teaTimer.bind('./tea-ready.js', { events: ['dismiss', 'silence'] });
const timerCancelled: boolean = alarms.timers.reset(teaTimer.id).cancel();
const stopwatchState: Internal.Alarms.StopwatchState = alarms.stopwatch.start();
const firstLap: Internal.Alarms.Lap = alarms.stopwatch.lap();
const lapTotal: number = alarms.stopwatch.pause().laps[0].totalMillis + alarms.stopwatch.resume().elapsedMillis;
const stopwatchIdle: boolean = alarms.stopwatch.reset().state === 'idle' && alarms.stopwatch.state().laps.length === 0;
const timerLimits: Internal.Alarms.Limits = alarms.capabilities().limits;
const timerRange: number = timerLimits.maxTimerMillis - timerLimits.minTimerMillis + timerLimits.maxStopwatchLaps + timerLimits.maxTimers;
alarms.on('ring', e => { if (e.kind === 'timer') alarms.dismiss(e.alarmId); });
// @ts-expect-error a timer has no repeat option.
alarms.timers.start(60000, { repeat: 'daily' });
// @ts-expect-error a stopwatch state is not a lap.
const wrongLap: Internal.Alarms.Lap = alarms.stopwatch.state();
// alarms.holidays / beforeRing: 3-Chime Alarm 1.2.0 (AutoJs6 6.8.1); holiday data and decisions before a ring.
const holidayRegions: string[] = alarms.holidays.regions().filter(r => r.hasMakeupWorkdays).map(r => `${r.code} ${r.years[0]}-${r.years[1]}`);
const workdayToday: boolean = alarms.holidays.isWorkday() && !alarms.holidays.isHoliday(new Date(), 'CN');
const makeupDays: string[] = alarms.holidays.list(null, 2026).filter(x => x.type === 'workday').map(x => x.date);
const holidayVersion: string | undefined = alarms.holidays.info()?.version;
alarms.holidays.refreshAsync().then(info => console.log(info === null ? 'none' : info.updatedAt));
const workdayAlarm: Internal.Alarms.Alarm = alarms.add({ time: '07:30', label: 'work', holidays: { region: 'CN', mode: 'workdays' } });
const briefBinding: Internal.Alarms.Binding = workdayAlarm.bind('./weather-brief.js', { events: ['beforeRing'], leadSeconds: 120 });
alarms.on('beforeRing', e => { if (e.deadline > Date.now()) e.skip('rest day') || e.ring({ label: 'umbrella', speak: { text: 'rain' } }); });
alarms.on('skip', e => console.log(e.reason === 'script' ? e.detail : e.reason));
// @ts-expect-error ring overrides take no repeat rule.
alarms.on('beforeRing', e => e.ring({ repeat: 'daily' }));
// @ts-expect-error a ring event has no skip decision.
alarms.on('ring', e => e.skip());
// dismiss challenges: 3-Chime Alarm 1.3.0 (AutoJs6 6.8.1); dismiss options, the challenge in events and in Ringing.
const mathAlarm: Internal.Alarms.Alarm = alarms.add({ time: '06:30', dismiss: { challenge: 'math', math: { difficulty: 3, count: 5 }, allowSnooze: false } });
const scriptAlarm: Internal.Alarms.Alarm = alarms.add({ time: '06:40', dismiss: { challenge: 'script', script: { fallback: 'shake' } }, autoSilenceMinutes: 45 });
alarms.on('ring', e => { if (e.challenge === 'script' && e.alarmId === scriptAlarm.id) alarms.dismiss(e.alarmId); });
alarms.on('dismiss', e => console.log(e.by === 'challenge' ? e.challenge : e.by));
const ringingChallenges: (string | null)[] = alarms.ringing().map(r => r.challenge);
const plainAgain: Internal.Alarms.Alarm = mathAlarm.update({ dismiss: null });
// @ts-expect-error the fallback is not the script condition itself.
alarms.add({ time: '06:50', dismiss: { challenge: 'script', script: { fallback: 'script' } } });
// @ts-expect-error a snooze is never by a challenge.
alarms.on('snooze', e => e.by === 'challenge');
// video / audio: 3-Slate Studio (AutoJs6 6.8.1); host recordings, plugin processing in both argument orders, the timeline.
const studioAvailable: boolean = video.isAvailable() && audio.isAvailable();
const studioOps: string[] = $video.version().ops;
const screenRecording: Internal.Video.ScreenRecording = video.record(null, { audio: 'mic', maxDuration: 10000, onStop: info => console.log(info.reason, info.path) });
const screenFrame: ImageWrapper = screenRecording.capture();
screenFrame.recycle();
const screenSaved: Internal.Video.ScreenRecordingResult = screenRecording.stop();
const voiceRecording: Internal.Audio.AudioRecording = audio.record({ source: 'playback', format: 'wav', channels: 2 }, '/sdcard/Music/a.wav');
const voiceStatus: Internal.Audio.AudioRecordingStatus = voiceRecording.status();
console.log(voiceStatus.recordedMillis, voiceRecording.cancel());
const trimmed: Internal.MediaStudio.Result = video.trim(screenSaved.path, { start: 0, end: 5000, onProgress: p => console.log(p.stage, p.percent) });
const trimmedElsewhere: Internal.MediaStudio.Result = video.trim('/sdcard/Movies/a.mp4', '/sdcard/Movies/b.mp4', { duration: 3000 });
const transcoded: Promise<Internal.MediaStudio.Result> = video.transcodeAsync('/sdcard/Movies/a.mp4', { codec: 'h265', height: 720, audio: { channels: 1 } });
const stamped: Internal.MediaStudio.Result = video.overlay('/sdcard/Movies/a.mp4', [{ type: 'text', text: 'AutoJs6', y: '8%', fontSize: 48, anchor: 'top' }, { type: 'image', src: '/sdcard/logo.png', scale: 0.3, x: '90%' }], null, { bitRate: 4000000 });
const framePaths: string[] = video.frames('/sdcard/Movies/a.mp4', { every: 1000, count: 10, format: 'jpg', quality: 80 });
const stillFrame: ImageWrapper = video.frame('/sdcard/Movies/a.mp4', 1500, { width: 640 });
stillFrame.recycle();
const gif: Internal.MediaStudio.Result = video.toGif('/sdcard/Movies/a.mp4', { fps: 10, width: 480, loop: true, dither: true });
const composed: Internal.MediaStudio.Result = video.compose({
    width: 1080, height: 1920, frameRate: 30,
    video: [{ clips: [{ src: '/sdcard/Movies/a.mp4', end: 8000, transform: { rotate: 90, flip: 'both' } }, { src: '/sdcard/Movies/b.mp4', start: 2000, transition: { type: 'slide', duration: 500, direction: 'up' } }] }],
    audio: [{ clips: [{ src: '/sdcard/Music/bgm.m4a', volume: 0.4, fadeIn: 1000, fadeOut: 2000 }] }],
    overlays: [{ type: 'text', text: 'Hello', from: 1000, to: 4000 }],
    subtitles: { cues: [{ start: 0, end: 1500, text: 'Hi' }], style: { align: 'bottom', marginV: '8%' } },
}, null, { codec: 'h264' });
const burnt: Internal.MediaStudio.Result = video.burnSubtitles('/sdcard/Movies/a.mp4', '/sdcard/Movies/a.srt', { fontSize: 40, background: '#80000000', codec: 'h265' });
const cues: Internal.MediaStudio.SubtitleCue[] = video.subtitles.parse('/sdcard/Movies/a.ass');
video.subtitles.writeAsync('/sdcard/Movies/a.srt', cues, 'srt').then(r => console.log(r.path));
const mixed: Internal.MediaStudio.Result = audio.mix(['/sdcard/Music/a.m4a', { src: '/sdcard/Music/b.m4a', volume: 0.5, at: 1000 }], { format: 'flac' });
const louder: Internal.MediaStudio.Result = audio.volume('/sdcard/Music/a.m4a', { normalize: -3, fadeIn: 500 });
const converted: Internal.MediaStudio.Result = audio.convert('/sdcard/Music/a.wav', { format: 'ogg', sampleRate: 48000 });
const audioInfo: Internal.MediaStudio.MediaInfo = audio.probe(converted.path);
console.log(audioInfo.sampleRate, audioInfo.tracks.length, video.tasks().map(t => t.state), audio.cancelAll());
try { video.removeAudio('/sdcard/Movies/a.mp4'); } catch (e) { if (e instanceof video.MediaStudioError) console.log(e.code, e.taskId); }
// @ts-expect-error flip is none, horizontal, vertical or both.
video.transform('/sdcard/Movies/a.mp4', { flip: 'diagonal' });
// @ts-expect-error dither is a boolean.
video.toGif('/sdcard/Movies/a.mp4', { dither: 'floyd' });
// @ts-expect-error frames writes png or jpg.
video.frames('/sdcard/Movies/a.mp4', { at: 0, format: 'webp' });
// @ts-expect-error frame takes width only, the height follows.
video.frame('/sdcard/Movies/a.mp4', 0, { height: 360 });
// @ts-expect-error a transition type is one of the seven.
video.compose({ video: [{ clips: [{ src: '/a.mp4' }, { src: '/b.mp4', transition: { type: 'spin' } }] }] });
http.get('https://example.com', { proxy: 'socks5://127.0.0.1:1080' });
http.get('https://example.com', { proxy: { host: '10.0.2.2', port: 8080, type: 'socks' } });
http.get('https://example.com', { proxy: java.net.Proxy.NO_PROXY, client: { proxy: '127.0.0.1:8080' } });
http.get('https://example.com', { client: { proxy: null } });
// @ts-expect-error a proxy port is a number or a numeric string.
http.get('https://example.com', { proxy: { host: '10.0.2.2', port: true } });
// pdf: 3-Paper PDF (AutoJs6 6.8.1); sync and Async forms, optional outputs, documents and the viewer session.
const pdfAvailable: boolean = pdf.isAvailable();
const pdfInfo: Internal.Pdf.PdfInfo = pdf.info('/sdcard/Download/a.pdf', { password: 'secret' });
const pdfInfoFacts: string = `${pdfInfo.title} ${pdfInfo.permissions.copy} ${pdfInfo.pages[0].rotation}`;
const pdfTexts: Internal.Pdf.Texts = pdf.text('/sdcard/Download/a.pdf', { pages: '1-3,5', layout: 'raw', ocr: 'always', ocrDpi: 200, ocrOptions: { mode: 'paddle' } });
const pdfTextSources: Array<'text' | 'ocr'> = pdfTexts.sources;
const pdfFirstText: string = pdfTexts[0] + pdfTexts.pages[0];
const pdfHits: Internal.Pdf.SearchHit[] = pdf.search('/sdcard/Download/a.pdf', 'total', { caseSensitive: true, limit: 50 });
const pdfOutline: Internal.Pdf.OutlineItem[] = pdf.outline('a.pdf')[0].children;
const pdfOutlineTruncated: boolean = pdf.outline('a.pdf').truncated;
const pdfPage: ImageWrapper = pdf.render('/sdcard/Download/a.pdf', 1, { width: 1080, transparent: true });
pdfPage.recycle();
const pdfRendered: Internal.Pdf.RenderedFile = pdf.renderToFile('/sdcard/Download/a.pdf', 2, { format: 'jpg', quality: 80 });
const pdfRenderedTo: Internal.Pdf.RenderedFile = pdf.renderToFile('/sdcard/Download/a.pdf', 2, null, { dpi: 300 });
const pdfImageFormats: string[] = pdf.images('a.pdf', { pages: 1 }).map(x => `${x.format} ${x.index}`);
const pdfMerged: Internal.Pdf.PdfResult = pdf.merge(['a.pdf', 'b.pdf'], 'ab.pdf', { outline: 'merge', passwords: [null, 'b'], displayNames: ['Part A', null] });
const pdfParts: string[] = pdf.split('book.pdf', { every: 10, namePattern: '{name}-part{index}' }).paths;
const pdfWarningCodes: Array<Internal.Pdf.WarningCode | null> = pdf.compress('a.pdf').warningCodes;
const pdfPartWarningCode: string | null = pdf.split('book.pdf', { every: 10 }).warningCodes[0];
const pdfExtracted: Internal.Pdf.PdfResult = pdf.extract('a.pdf', '1-3');
const pdfDeleted: Internal.Pdf.PdfResult = pdf.delete('a.pdf', 'b.pdf', [2, '5-']);
const pdfRotated: Internal.Pdf.PdfResult = pdf.rotate('a.pdf', 90, { pages: 1 });
const pdfReordered: Promise<Internal.Pdf.PdfResult> = pdf.reorderAsync('a.pdf', null, [3, 1, 2]);
const pdfFromImages: Internal.Pdf.PdfResult = pdf.fromImages(['/sdcard/DCIM/1.jpg'], { pageSize: 'A4', fit: 'cover', quality: 'lossless', onProgress: p => console.log(p.stage, p.percent) });
pdf.fromHtml('<h1>Hi</h1>', 'hi.pdf', { pageSize: [595, 842], javaScript: false, timeout: 10000 });
pdf.encrypt('a.pdf', { userPassword: 'u', permissions: ['print', 'copy'], keyLength: 128 });
pdf.decrypt('a.pdf', 'plain.pdf', { password: 'u' });
const pdfTask: Internal.Pdf.PdfPromise<Internal.Pdf.Texts> = pdf.textAsync('a.pdf');
const pdfTaskCancelled: boolean = pdfTask.cancel();
const pdfDoc: Internal.Pdf.PdfDocument = $pdf.open('a.pdf', { password: 'u' });
const pdfDocText: string[] = pdfDoc.text('1-2');
const pdfDocWidth: number | null = pdfDoc.pageSize(1).width;
pdfDoc.save('out.pdf', { delete: '2', rotate: { degrees: 180, pages: '1' } });
pdfDoc.extractImages({ pages: 1 });
pdfDoc.close();
const pdfView: Internal.Pdf.PdfViewSession = pdf.view('a.pdf', { page: 2, search: 'total' })
    .on('page', e => console.log(e.page, e.pageCount))
    .once('close', e => console.log(e.reason));
const pdfZoom: number | null = pdfView.goTo(3).state().zoom;
pdfView.close({ finish: true });
try { pdf.info('missing.pdf'); } catch (e) { if (e instanceof pdf.PdfError) console.log(e.code, e.cause); }
const pdfMadeError: Internal.Pdf.PdfError = pdf.PdfError('bad', 'INVALID_ARGUMENT');
// @ts-expect-error layout is 'reading' or 'raw', not a boolean.
pdf.text('a.pdf', { layout: true });
// @ts-expect-error a PdfDocument method takes no password.
pdfDoc.search('total', { password: 'u' });
// @ts-expect-error encrypt needs its options.
pdf.encrypt('a.pdf');
// pdf: 3-Paper PDF 1.1.0 (AutoJs6 6.8.1); forms, watermarks and stamps, text layers, compression and document properties.
const pdfFields: Internal.Pdf.PdfFormField[] = pdf.forms('form.pdf', { password: 'owner-password' });
const pdfFieldFacts: string = `${pdfFields[0].name} ${pdfFields[0].type} ${pdfFields[0].widgets[0].page} ${pdfFields[0].options?.[0].label}`;
const pdfFormFieldCount: number | undefined = pdf.info('form.pdf').formFieldCount;
const pdfFilled: number = pdf.fillForm('form.pdf', 'filled.pdf', { 'applicant.name': 'Alex', agree: true, colors: ['red'], age: 30, note: null }, { flatten: ['applicant.name'], ignoreMissing: true }).filled;
pdf.fillForm('form.pdf', { agree: false });
const pdfWatermarked: Promise<Internal.Pdf.PdfResult> = pdf.watermarkAsync('a.pdf', null, { text: 'DRAFT', rotation: 30, tile: true, gapX: 40, layer: 'under', color: '#80FF0000' });
pdf.watermark('a.pdf', { image: '/sdcard/logo.png', position: 'bottom-right', scale: 0.5, opacity: 0.5 });
pdf.stamp('a.pdf', { pageNumbers: { format: '{page} / {total}', start: 3 }, header: { right: '{name}', fontSize: 8 }, footer: '{date}', items: [{ type: 'image', image: 'seal.png', position: [400, 60] }] });
const pdfLayered: Internal.Pdf.TextLayerResult = pdf.addTextLayer('scan.pdf', 'layered.pdf', [{ page: 1, width: 1240, height: 1754, lines: [{ text: 'Total', bounds: [100, 200, 300, 240] }] }], { force: true });
const pdfLayerFacts: number = pdfLayered.layerPages + pdfLayered.skippedPages + pdfLayered.lines;
const pdfCompressed: Internal.Pdf.CompressResult = pdf.compress('scan.pdf', { preset: 'low', imageDpi: 120, removeMetadata: true });
const pdfCompressFacts: string = `${pdfCompressed.sourceBytes} ${pdfCompressed.images.recompressed} ${pdfCompressed.objectStreams}`;
pdf.setInfo('a.pdf', null, { title: 'Report', keywords: null });
pdf.setOutline('a.pdf', [{ title: 'Intro', page: 1, children: [{ title: 'Scope', page: 2 }] }]);
pdf.setOutline('a.pdf', 'no-outline.pdf', null);
const pdfSearchable: Internal.Pdf.PdfPromise<Internal.Pdf.SearchableResult> = pdf.makeSearchableAsync('scan.pdf', { pages: '1-3', ocrDpi: 300, ocrOptions: { mode: 'paddle' }, onProgress: p => console.log(p.stage) });
const pdfFormDoc: Internal.Pdf.PdfDocument = pdf.open('form.pdf', { password: 'owner-password' });
const pdfDocFields: string[] = pdfFormDoc.forms().map(f => f.name);
pdfFormDoc.fillForm({ agree: true }, { flatten: true });
pdfFormDoc.stamp('stamped.pdf', { pageNumbers: true });
const pdfDocOcrPages: Promise<number> = pdfFormDoc.makeSearchableAsync().then(r => r.ocrPages);
pdfFormDoc.setOutline(pdfFormDoc.outline());
pdfFormDoc.setOutline(null);
pdfFormDoc.setInfo({ author: 'Alex' });
pdfFormDoc.close();
// @ts-expect-error a watermark needs text or image.
pdf.watermark('a.pdf', { opacity: 0.5 });
// @ts-expect-error compress presets are 'low', 'medium' and 'high'.
pdf.compress('a.pdf', { preset: 'max' });
// @ts-expect-error a PdfDocument method takes no password.
pdfFormDoc.fillForm({ agree: true }, { password: 'owner-password' });
// @ts-expect-error setInfo of a PdfDocument takes no options.
pdfFormDoc.setInfo('info.pdf', { title: 'Report' }, { onProgress: null });
// xlsx: 3-Tally Sheet (AutoJs6 6.8.1); sync and Async forms, layout options, open workbooks, the streaming writer, rules and the viewer session.
const xlsxAvailable: boolean = xlsx.isAvailable();
const xlsxInfo: Internal.Xlsx.SheetFileInfo = xlsx.info('/sdcard/Download/a.xlsx', { password: 'secret' });
const xlsxInfoFacts: string = `${xlsxInfo.format} ${xlsxInfo.sheets[0].name} ${xlsxInfo.sheets[0].dimension} ${xlsxInfo.encrypted}`;
const xlsxNames: string[] = $xlsx.sheetNames('a.csv', { encoding: 'GBK', delimiter: ';' });
const xlsxRows: any[] = xlsx.read('a.xlsx', { sheet: 'Sales', header: true, from: 2, to: 100, formatted: true, mode: 'stream' });
const xlsxAll: { [sheetName: string]: any[] } = xlsx.readAll('a.xlsx', { range: 'A1:C10', limit: 5 });
const xlsxReadTask: Internal.Xlsx.XlsxPromise<any[]> = xlsx.readAsync('a.csv', { parseNumbers: false, parseBooleans: true });
const xlsxReadCancelled: boolean = xlsxReadTask.cancel();
const xlsxWritten: Internal.Xlsx.SheetResult = xlsx.write('out.xlsx', [['Name', 'Total'], ['A', 3], ['Sum', { f: 'SUM(B2:B2)', style: { numFmt: '0.00' } }]], {
    header: true,
    styles: { header: { font: { bold: true, color: '#FFFFFF' }, fill: '#4472C4', border: 'thin' }, body: { align: 'center' }, columns: { B: { numFmt: '#,##0' } } },
    columnWidths: ['auto', 12, null],
    rowHeights: { 1: 24 },
    merges: ['A10:B10'],
    freeze: { rows: 1, cols: 1 },
    autoFilter: true,
    formulas: true,
});
xlsx.writeAll('book.xlsx', { Jan: [{ Name: 'A', Total: 1 }], Feb: [] }, { header: ['Name', 'Total'], password: 'p' });
xlsx.writeAsync('out.csv', [[1, 2]], { bom: true, onProgress: p => console.log(p.stage, p.percent) });
xlsx.append('log.csv', [[new Date(), 'started']], { createIfMissing: true, header: ['Time', 'Event'], columnWidths: { A: 'auto' } });
xlsx.convert('old.xls', 'new.xlsx');
xlsx.convert('a.xlsx', { format: 'csv', sheet: 2, formatted: true });
xlsx.toCsv('a.xlsx', null, { encoding: 'UTF-16LE', bom: true });
const xlsxMerged: Internal.Xlsx.SheetResult = xlsx.merge(['a.xlsx', 'b.xlsx'], 'ab.xlsx', { mode: 'rows', header: true, passwords: [null, 'b'], outputPassword: null });
const xlsxParts: Internal.Xlsx.SplitResult = xlsx.split('all.xlsx', { by: { column: 'B' }, header: true, namePattern: '{name}-{value}' });
const xlsxPartNames: string[] = xlsxParts.outputs.map(o => `${o.name} ${o.sizeBytes}`);
const xlsxRemoved: number | undefined = xlsx.dedupe('a.xlsx', { columns: ['A', 3], keep: 'last' }).removed;
xlsx.recalc('a.xlsx', { output: 'b.xlsx' });
xlsx.encrypt('a.xlsx', 'locked.xlsx', { password: 'p' });
xlsx.decryptAsync('locked.xlsx', { password: 'p', onProgress: p => console.log(p.percent) });
const xlsxSniffed: number = xlsx.sniff('a.txt').confidence;
const xlsxBook: Internal.Xlsx.Workbook = xlsx.open('a.xlsx', { mode: 'full' });
const xlsxSheet: Internal.Xlsx.Sheet = xlsxBook.sheet(1);
const xlsxCount: number = xlsxSheet.eachRow((rows, startRow) => { console.log(startRow, rows.length); return rows.length < 10; }, { batch: 100, header: true });
const xlsxCell: Internal.Xlsx.CellValue | Internal.Xlsx.CellDetail = xlsxSheet.cell(2, 'B', { cells: true });
const xlsxCellStyleId: number = (xlsxCell as Internal.Xlsx.CellDetail).style;
const xlsxCellMerged: string | undefined = (xlsxCell as Internal.Xlsx.CellDetail).merged;
const xlsxStyle: number = xlsxBook.createStyle({ font: { bold: true }, border: { bottom: { style: 'double', color: '#FF0000' } } });
xlsxSheet.set('D1', { f: 'SUM(B2:B10)', style: xlsxStyle });
xlsxSheet.setRows(2, [[1, 2], [3, 4]], { style: { fill: '#FFF2CC' } });
xlsxSheet.addConditionalFormat('B2:B100', { type: 'cellIs', operator: 'gt', value: 100, style: { fill: '#C6EFCE', font: { color: '#006100' } } });
xlsxSheet.addConditionalFormat('C2:C100', { type: 'colorScale', colors: ['#F8696B', '#63BE7B'], points: ['min', { type: 'percentile', value: 90 }] });
xlsxSheet.addValidation('E2:E100', { type: 'list', values: ['Yes', 'No'], error: { style: 'warning', text: 'Yes or No' } });
const xlsxRuleTypes: string[] = [...xlsxSheet.conditionalFormats().map(e => e.rule.type), ...xlsxSheet.validations().map(e => e.rule.type)];
const xlsxRuleRanges: string[] = xlsxSheet.conditionalFormats().map(e => e.range);
const xlsxHits: Internal.Xlsx.FindHit[] = xlsxSheet.find('total', { caseSensitive: false, limit: 10 });
xlsxSheet.sort('B', { desc: true, hasHeader: true });
xlsxBook.save('a-sum.xlsx', { password: null });
xlsxBook.saveAsync({ onProgress: p => console.log(p.percent) });
xlsxBook.close();
const xlsxWriter: Internal.Xlsx.Writer = xlsx.createWriter('big.xlsx', { header: ['Id', 'Value'], freeze: 1 });
xlsxWriter.addRow([1, 0.5], { style: { font: { italic: true } } });
const xlsxWriterResult: Promise<Internal.Xlsx.SheetResult> = xlsxWriter.closeAsync({ onProgress: p => console.log(p.current, p.total) });
const xlsxView: Internal.Xlsx.SheetViewSession = xlsx.view('a.xlsx', { header: true, selectable: 'row', columns: [{ key: 'A', title: 'Name', align: 'right' }] })
    .on('select', e => console.log(e.row, e.values))
    .once('close', e => console.log(e.reason));
const xlsxVisible: boolean = xlsxView.update([['x', 1]]).select(2).state().visible;
xlsxView.close({ finish: true });
try { xlsx.read('missing.xlsx'); } catch (e) { if (e instanceof xlsx.XlsxError) console.log(e.code, e.sheet, e.ref); }
const xlsxMadeError: Internal.Xlsx.XlsxError = xlsx.XlsxError('too many', 'LIMIT_EXCEEDED');
// @ts-expect-error synchronous forms take no onProgress.
xlsx.write('out.xlsx', [[1]], { onProgress: p => console.log(p) });
// @ts-expect-error isAvailable has no Async form.
xlsx.isAvailableAsync();
// @ts-expect-error a read takes `header` as a boolean only.
xlsx.read('a.xlsx', { header: ['Name'] });
// @ts-expect-error encrypt needs its options.
xlsx.encrypt('a.xlsx');
// @ts-expect-error a rule read back sits under `rule`, next to its `range`.
xlsx.open('a.xlsx').sheet(1).validations().map(e => e.type);

// xlsx (3-Tally Sheet 1.1.0): ods, fill, renderImage and charts.
const xlsxOdsInfo: Internal.Xlsx.SheetFileInfo = xlsx.info('budget.ods');
const xlsxOdsFacts: string = `${xlsxOdsInfo.mode} ${xlsxOdsInfo.dateSystem} ${(xlsxOdsInfo.warnings ?? []).join('; ')}`;
const xlsxOdsCopy: Internal.Xlsx.SheetResult = xlsx.convert('budget.xlsx', { format: 'ods' });
const xlsxFilled: Internal.Xlsx.SheetResult = xlsx.fill('template.xlsx', 'november.xlsx', { title: 'November', rows: [{ name: 'A', amount: 1 }] }, { missing: 'keep', outputPassword: null, dateFormat: 'yyyy-mm-dd' });
const xlsxFillTask: Internal.Xlsx.XlsxPromise<Internal.Xlsx.SheetResult> = xlsx.fillAsync('template.ods', null, {}, { evaluate: false, onProgress: p => console.log(p.stage, p.current) });
const xlsxFilledAsOds: Internal.Xlsx.SheetResult = xlsx.fill('template.xlsx', 'november.data', {}, { format: 'ods' });
const xlsxImage: ImageWrapper = xlsx.renderImage('report.xlsx', { range: 'A1:F20', scale: 2, sheet: 'Sales' });
const xlsxImageOfRows: ImageWrapper = xlsx.renderImage([['City', 'Sales'], ['A', 1]], null, { title: 'November', header: true, columns: [{ key: 'A', title: 'City' }, { key: 'B', align: 'right' }] });
const xlsxRendered: Internal.Xlsx.RenderResult = xlsx.renderImage('report.xlsx', 'report.jpg', { format: 'jpeg', quality: 80, background: '#00000000', headers: true, gridLines: false });
const xlsxRenderedPages: Internal.Xlsx.PagedRenderResult = xlsx.renderImage('big.xlsx', 'big.png', { pages: { maxRows: 50, repeatRows: 1 } });
const xlsxPageRanges: string[] = xlsxRenderedPages.pages.map(p => `${p.index} ${p.path} ${p.range} ${p.width}x${p.height}`);
const xlsxRenderTask: Internal.Xlsx.XlsxPromise<Internal.Xlsx.PagedRenderResult> = xlsx.renderImageAsync('big.xlsx', 'big.webp', { pages: true, onProgress: p => console.log(p.percent) });
const xlsxRenderMaybePaged: Internal.Xlsx.RenderResult | Internal.Xlsx.PagedRenderResult = xlsx.renderImage('big.xlsx', 'big.png', { pages: Math.random() > 0.5 });
try { xlsx.renderImage('big.xlsx', 'big.png', { scale: 4 }); } catch (e) {
    if (e instanceof xlsx.XlsxError && e.code === 'LIMIT_EXCEEDED' && e.maxScale !== undefined) xlsx.renderImage('big.xlsx', 'big.png', { scale: e.maxScale });
}
const xlsxChartBook: Internal.Xlsx.Workbook = xlsx.open('sales.ods');
const xlsxChartSheet: Internal.Xlsx.Sheet = xlsxChartBook.sheet(1);
const xlsxChartRef: Internal.Xlsx.ChartRef = xlsxChartSheet.addChart({
    type: 'column',
    title: 'Monthly sales',
    categories: 'A2:A13',
    series: [{ name: 'B1', values: 'B2:B13' }, { name: 'C1', values: 'Sheet2!C2:C13', color: '#ED7D31' }],
    anchor: { from: 'E2', width: 640, height: 360 },
    stacked: 'percent',
    legend: 'bottom',
    axes: { y: { title: 'Units', min: 0 } },
});
xlsxChartSheet.addChart({ type: 'doughnut', series: [{ values: 'B2:B5' }], holeSize: 60, varyColors: true, legend: false });
xlsxChartSheet.updateChart(xlsxChartRef.index, { stacked: true, dataLabels: true, axes: { y: { max: 100 } }, title: '', anchor: null });
const xlsxCharts: string[] = xlsxChartSheet.charts().map(c => `${c.index} ${c.name} ${c.type} ${c.threeD} ${c.anchor} ${c.supported} ${c.series[0].values}`);
xlsxChartSheet.removeChartAsync(1).then(() => xlsxChartSheet.chartsAsync());
const xlsxSheetImage: ImageWrapper = xlsxChartSheet.renderImage();
const xlsxSheetRendered: Internal.Xlsx.RenderResult = xlsxChartSheet.renderImage('preview.png', { range: 'A1:C20' });
const xlsxSheetPagesTask: Internal.Xlsx.XlsxPromise<Internal.Xlsx.PagedRenderResult> = xlsxChartSheet.renderImageAsync('preview.png', { pages: { maxHeight: 4096 }, onProgress: p => console.log(p.current, p.total) });
xlsxChartBook.save('sales-copy.ods');
const xlsxChartWriter: Internal.Xlsx.Writer = xlsx.createWriter('daily.xlsx', { header: ['Date', 'Visits'] });
const xlsxWriterChart: Promise<Internal.Xlsx.ChartRef> = xlsxChartWriter.addChartAsync({ type: 'line', categories: 'A2:A31', series: [{ name: 'B1', values: 'B2:B31' }], smooth: true });
// @ts-expect-error an image held in memory has one page; `pages` needs an output path.
xlsx.renderImage('big.xlsx', { pages: true });
// @ts-expect-error an image held in memory is a PNG.
xlsx.renderImage('report.xlsx', null, { format: 'jpg' });
// @ts-expect-error Sheet.renderImage takes no `sheet`, `password`, `title`, `columns` or `header`.
xlsxChartSheet.renderImage('preview.png', { title: 'Preview' });
// @ts-expect-error a chart needs its series.
xlsxChartSheet.addChart({ type: 'pie' });
// @ts-expect-error the chart types that can be written do not include stock charts.
xlsxChartSheet.addChart({ type: 'stock', series: [{ values: 'B2:B9' }] });
// @ts-expect-error fill writes a workbook; `format` takes no csv or tsv.
xlsx.fill('template.xlsx', 'out.csv', {}, { format: 'csv' });
// @ts-expect-error maxScale is a number.
const xlsxScaleText: string = xlsxMadeError.maxScale;
// @ts-expect-error synchronous fill takes no onProgress.
xlsx.fill('template.xlsx', null, {}, { onProgress: p => console.log(p) });

// debugging: the script's own debugger (AutoJs6 6.8.1); typed events, the never-attached case of packaged apps.
const debuggingAttached: boolean = debugging.isAttached();
const debuggingReady: boolean = $debugging.waitForAttach(30000) || debugging.waitForAttach(null);
debugging.breakpoint();
const debuggingSubscription: Internal.Debugging.Subscription = debugging.on('attach', info => console.log(info.frontend === 'editor'));
debugging.on('pause', e => console.log(e.reason, e.threadName));
debugging.once('resume', () => console.log('resumed'));
debugging.off('pause');
debugging.off();
debuggingSubscription.off();
// @ts-expect-error debugging has no event `stop`.
debugging.on('stop', () => console.log('stop'));
// @ts-expect-error the attach info has no `label`.
debugging.on('attach', info => console.log(info.label));
