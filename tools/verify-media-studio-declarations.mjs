import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// node tools/verify-media-studio-declarations.mjs [<typescript.js>]
//
// The video / audio declarations against the option schemas of the 3-Slate Studio plugin (3-Slate Studio roadmap P5.2,
// D36: the d.ts and the plugin's OptionSchemas share one source). The plugin renders its schemas as
// docs/development/media-studio-options.d.ts (its OptionSchemasTest keeps that file current); tools/fixtures holds a copy.
// The check fails when
// - the copy differs from the plugin checkout next to this repository (skipped without one, as in CI),
// - an operation of the plugin has no method (and Async form) here, or a processing method here has no operation there,
// - an option of the plugin is missing here or one here is unknown there (onProgress is the host's), or its value kinds,
//   literals or optionality differ,
// - a method does not take the option types of the plugin,
// - the timeline keys differ from TIMELINE_KEYS, or (with the plugin checkout) TIMELINE_KEYS from core/Timeline.kt.
// - the Node.js declarations (declarations/autojs6-node, the source of Bun's RuntimeVideo / RuntimeAudio) lack a member,
//   option or result key of these, or have one more, or differ in its optionality or value kinds.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const compiler = process.argv[2];
const ts = require(compiler ? resolve(compiler) : 'typescript');
const read = file => readFileSync(file, 'utf8').replace(/\r\n?/g, '\n');

const fixture = resolve(root, 'tools/fixtures/media-studio-options.d.ts');
const plugin = resolve(root, '../AutoJs6-Plugin-Three-Slate-Studio');
const pluginOptions = resolve(plugin, 'docs/development/media-studio-options.d.ts');
const pluginTimeline = resolve(plugin, 'app/src/main/java/io/github/supermonster003/autojs6/plugin/three/slate/studio/core/Timeline.kt');
const report = { pluginCheckout: existsSync(pluginOptions) };
if (report.pluginCheckout) {
    assert.equal(read(fixture), read(pluginOptions),
        'tools/fixtures/media-studio-options.d.ts differs from the 3-Slate Studio checkout: copy ' + pluginOptions + ' over it, then align aj6-int-video.d.ts / aj6-int-audio.d.ts');
}

// Plugin type names whose declaration here does not follow the Video<X> -> Internal.Video.<X> rule.
const RENAMED = {
    VideoOverlayTextOverlay: 'Internal.Video.TextOverlay',
    VideoOverlayImageOverlay: 'Internal.Video.ImageOverlay',
    VideoOverlayOverlay: 'Internal.Video.Overlay',
};
// Plugin types with no counterpart: burnSubtitles has no options object besides the style.
const UNMAPPED = new Set(['VideoBurnSubtitlesOptions']);
// Options the host takes out of the options object before the plugin sees it.
const HOST_OPTIONS = new Set(['onProgress']);
// Methods AutoJs6 implements itself, and plugin operations without a wizard (no schema).
const HOST_METHODS = new Set(['MediaStudioError', 'isAvailable', 'version', 'tasks', 'cancelAll', 'record']);
const WITHOUT_SCHEMA = ['video.probe', 'video.compose', 'video.subtitles.parse', 'audio.probe'];
// Keys of the compose timeline (roadmap appendix B.4, plugin core/Timeline.kt); overlays and subtitles reuse other types.
const TIMELINE_KEYS = ['at', 'audio', 'background', 'clips', 'crop', 'direction', 'duration', 'end', 'fadeIn', 'fadeOut',
    'fit', 'flip', 'frameRate', 'height', 'overlays', 'rotate', 'scale', 'speed', 'src', 'start', 'subtitles', 'transform',
    'transition', 'type', 'video', 'volume', 'width', 'x', 'y'];
const TIMELINE_TYPES = ['Timeline', 'TimelineVideoTrack', 'TimelineAudioTrack', 'TimelineVideoClip', 'TimelineAudioClip',
    'TimelineTransform', 'TransformCrop', 'TimelineTransition'];

// The Node.js declarations (docs/nodejs/types/autojs6-node of the Node.js runtime, synced into declarations/autojs6-node;
// the Bun host client generates RuntimeVideo / RuntimeAudio from them): the same members, options and result keys as the
// declarations here, every member answering a Promise.
const RUNTIME_MODULES = [['Internal.Video', 'video.API'], ['Internal.Audio', 'audio.API'], ['Internal.Video.Subtitles', 'video.Subtitles']];
const RUNTIME_TYPES = [
    ...['RecordOptions', 'ScreenRecordingStatus', 'TrimOptions', 'ConcatOptions', 'SpeedOptions', 'TransformOptions',
        'TransformCrop', 'TranscodeOptions', 'TranscodeAudio', 'ExtractAudioOptions', 'OverlayOptions', 'OverlayPlacement',
        'TextOverlay', 'ImageOverlay', 'FramesOptions', 'FrameOptions', 'ThumbnailOptions', 'ComposeOptions', 'Timeline',
        'TimelineVideoClip', 'TimelineAudioClip', 'TimelineTransform', 'TimelineTransition'].map(name => [`Internal.Video.${name}`, `video.${name}`]),
    ['Internal.Video.RecordAudioTrack', 'video.AudioTrack'],
    ['Internal.Video.ScreenRecordingResult', 'video.ScreenRecordResult'],
    ['Internal.Video.RemoveAudioOptions', 'video.ProcessOptions'],
    ['Internal.Video.ToGifOptions', 'video.GifOptions'],
    ['Internal.Video.BurnSubtitlesStyle', 'video.SubtitleStyle'],
    ['Internal.Video.SubtitlesWriteOptions', 'video.SubtitleWriteOptions'],
    ['Internal.Video.TimelineVideoTrack', "NonNullable<video.Timeline['video']>[number]"],
    ['Internal.Video.TimelineAudioTrack', "NonNullable<video.Timeline['audio']>[number]"],
    ['Internal.Video.TimelineSubtitles', "NonNullable<video.Timeline['subtitles']>"],
    ...['Progress', 'VideoEncodingOptions', 'AudioOutputOptions', 'TextStyle', 'SubtitleCue', 'TrackInfo', 'MediaInfo',
        'TaskInfo', 'VersionInfo', 'AudioTrackInfo'].map(name => [`Internal.MediaStudio.${name}`, `video.${name}`]),
    ['Internal.MediaStudio.Result', 'video.ProcessResult'],
    ...['RecordOptions', 'AudioRecordingStatus', 'TrimOptions', 'ConcatOptions', 'MixInput', 'MixOptions', 'VolumeOptions',
        'ConvertOptions', 'SpeedOptions'].map(name => [`Internal.Audio.${name}`, `audio.${name}`]),
    ['Internal.Audio.AudioRecordingResult', 'audio.AudioRecordResult'],
];
const nodeIndex = resolve(root, 'declarations/autojs6-node/index.d.ts');

const ours = name => RENAMED[name] ?? name.replace(/^(Video|Audio)(\w+)$/, 'Internal.$1.$2');

// The schema file: its interfaces, type aliases and the method comments `// video.trim(src: string, options?: ...)`.
const schemaText = read(fixture);
const schemaSource = ts.createSourceFile('media-studio-options.d.ts', schemaText, ts.ScriptTarget.Latest, true);
const schemaTypes = [];
(function collect(node) {
    if ((ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) && node.parent?.parent?.name?.text === 'MediaStudioOptions') {
        schemaTypes.push(node.name.text);
    }
    ts.forEachChild(node, collect);
})(schemaSource);
assert(schemaTypes.length >= 25, `only ${schemaTypes.length} types in the schema file`);
const schemaMethods = new Map();
for (const [, method, params] of schemaText.matchAll(/^\s*\/\/.*?\b((?:video|audio)\.[\w.]+)\((.*)\)\s*$/gm)) {
    const types = [...params.matchAll(/\b((?:Video|Audio)\w+)\b/g)].map(match => match[1]).filter(name => !UNMAPPED.has(name));
    schemaMethods.set(method, types);
}
assert(schemaMethods.size >= 20, `only ${schemaMethods.size} methods in the schema file`);

// One program: the declarations, the schema file and a probe naming every type to compare.
const probeFile = resolve(root, '__media_studio_probe__.ts');
const mapped = schemaTypes.filter(name => !UNMAPPED.has(name));
const probeText = [
    'type __Video = Internal.Video;', 'type __Audio = Internal.Audio;', 'type __Subtitles = Internal.Video.Subtitles;',
    ...mapped.flatMap(name => [`type __plugin_${name} = MediaStudioOptions.${name};`, `type __ours_${name} = ${ours(name)};`]),
    ...TIMELINE_TYPES.map(name => `type __timeline_${name} = Internal.Video.${name};`),
    ...RUNTIME_TYPES.map(([rhino], index) => `type __rhino_${index} = ${rhino};`),
].join('\n');
const options = { noEmit: true, strict: true, skipLibCheck: true, target: ts.ScriptTarget.ES2020, lib: ['lib.es2020.d.ts'], types: [] };
if (Number(ts.version.split('.')[0]) >= 6) options.ignoreDeprecations = '6.0';
const host = ts.createCompilerHost(options);
const readFile = host.readFile.bind(host), fileExists = host.fileExists.bind(host);
host.readFile = file => resolve(file) === probeFile ? probeText : readFile(file);
host.fileExists = file => resolve(file) === probeFile || fileExists(file);
const program = ts.createProgram([resolve(root, 'declarations/autojs6/index.d.ts'), fixture, probeFile], options, host);
const diagnostics = ts.getPreEmitDiagnostics(program);
assert.equal(diagnostics.length, 0, diagnostics.map(d => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'));
const checker = program.getTypeChecker();
const aliases = new Map();
ts.forEachChild(program.getSourceFile(probeFile), node => {
    if (ts.isTypeAliasDeclaration(node)) aliases.set(node.name.text, checker.getTypeAtLocation(node.name));
});
const typeOf = name => { const type = aliases.get(name); assert(type, `${name} is not declared`); return type; };

const nonNullable = type => (type.isUnion() ? type.types : [type])
    .filter(member => !(member.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined | ts.TypeFlags.Void)));
const qualifiedName = type => {
    const symbol = type.aliasSymbol ?? type.getSymbol();
    return symbol ? checker.getFullyQualifiedName(symbol) : null;
};

// The value kinds of an option: literals, primitive names, arrays of kinds; objects by name (compared as types).
function kinds(type, c = checker) {
    const out = new Set();
    for (const member of nonNullable(type)) {
        if (member.flags & ts.TypeFlags.BooleanLiteral || member.flags & ts.TypeFlags.Boolean) out.add('boolean');
        else if (member.isStringLiteral()) out.add(JSON.stringify(member.value));
        else if (member.isNumberLiteral()) out.add(String(member.value));
        else if (member.flags & ts.TypeFlags.String) out.add('string');
        else if (member.flags & ts.TypeFlags.Number) out.add('number');
        else if (c.isArrayType(member)) out.add(`array<${[...kinds(c.getTypeArguments(member)[0], c)].sort().join('|')}>`);
        else if (member.flags & ts.TypeFlags.Object) out.add('object');
        else out.add(c.typeToString(member));
    }
    return out;
}

function properties(type, c = checker) {
    const result = new Map();
    for (const symbol of c.getPropertiesOfType(type)) {
        const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
        result.set(symbol.name, { optional: Boolean(symbol.flags & ts.SymbolFlags.Optional), type: c.getTypeOfSymbolAtLocation(symbol, declaration) });
    }
    return result;
}

const failures = [];
let comparedOptions = 0;
for (const name of mapped) {
    const pluginType = typeOf(`__plugin_${name}`);
    const ourType = typeOf(`__ours_${name}`);
    if (pluginType.isUnion() && !(pluginType.flags & ts.TypeFlags.Boolean)) {
        // A union of object types (the overlays): the same member types, by name.
        const members = type => nonNullable(type).map(qualifiedName).map(n => n.replace(/^MediaStudioOptions\./, '')).sort();
        const expected = members(pluginType).map(ours).sort();
        if (JSON.stringify(members(ourType)) !== JSON.stringify(expected)) failures.push(`${name}: ${ours(name)} is ${members(ourType)}, expected ${expected}`);
        continue;
    }
    const theirs = properties(pluginType);
    const mine = properties(ourType);
    for (const key of HOST_OPTIONS) mine.delete(key);
    for (const key of theirs.keys()) if (!mine.has(key)) failures.push(`${ours(name)} lacks ${key} of the plugin's ${name}`);
    for (const key of mine.keys()) if (!theirs.has(key)) failures.push(`${ours(name)}.${key} is not an option of the plugin's ${name}`);
    for (const [key, expected] of theirs) {
        const actual = mine.get(key);
        if (!actual) continue;
        comparedOptions++;
        if (actual.optional !== expected.optional) failures.push(`${ours(name)}.${key} is ${actual.optional ? 'optional' : 'required'} here but not in the plugin`);
        const want = [...kinds(expected.type)].sort().join(' | ');
        const have = [...kinds(actual.type)].sort().join(' | ');
        if (want !== have) failures.push(`${ours(name)}.${key} takes ${have}, the plugin ${want}`);
        // A nested object must be the mapped declaration of the nested schema type.
        for (const member of nonNullable(expected.type)) {
            const nested = qualifiedName(checker.isArrayType(member) ? checker.getTypeArguments(member)[0] : member);
            if (!nested?.startsWith('MediaStudioOptions.')) continue;
            const target = ours(nested.slice('MediaStudioOptions.'.length));
            const found = nonNullable(actual.type).map(m => qualifiedName(checker.isArrayType(m) ? checker.getTypeArguments(m)[0] : m));
            if (!found.includes(target)) failures.push(`${ours(name)}.${key} must use ${target}, found ${found}`);
        }
    }
}

// Methods: every schema method (and its Async form) exists, takes the mapped option types, and nothing else is processing.
const modules = { video: typeOf('__Video'), audio: typeOf('__Audio'), 'video.subtitles': typeOf('__Subtitles') };
function method(qualified) {
    const at = qualified.lastIndexOf('.');
    const owner = modules[qualified.slice(0, at)];
    assert(owner, `no module for ${qualified}`);
    const symbol = checker.getPropertyOfType(owner, qualified.slice(at + 1));
    return symbol && checker.getTypeOfSymbolAtLocation(symbol, symbol.valueDeclaration ?? symbol.declarations[0]);
}
function parameterTypeNames(signatures) {
    const names = new Set();
    for (const signature of signatures) {
        for (const parameter of signature.getParameters()) {
            const type = checker.getTypeOfSymbolAtLocation(parameter, parameter.valueDeclaration);
            for (const member of nonNullable(type)) {
                const element = checker.isArrayType(member) ? checker.getTypeArguments(member)[0] : member;
                for (const inner of nonNullable(element)) names.add(qualifiedName(inner));
                names.add(qualifiedName(element));
            }
        }
    }
    return names;
}
for (const [qualified, types] of schemaMethods) {
    for (const form of [qualified, qualified + 'Async']) {
        const type = method(form);
        if (!type) { failures.push(`${form} is not declared`); continue; }
        const names = parameterTypeNames(type.getCallSignatures());
        for (const name of types) if (!names.has(ours(name))) failures.push(`${form} does not take ${ours(name)} (the plugin's ${name})`);
    }
}
const declared = [];
for (const [module, type] of Object.entries(modules)) {
    for (const symbol of checker.getPropertiesOfType(type)) {
        const value = checker.getTypeOfSymbolAtLocation(symbol, symbol.valueDeclaration ?? symbol.declarations[0]);
        if (!value.getCallSignatures().length || HOST_METHODS.has(symbol.name) || symbol.name.endsWith('Async')) continue;
        declared.push(`${module}.${symbol.name}`);
        if (!checker.getPropertyOfType(type, symbol.name + 'Async')) failures.push(`${module}.${symbol.name}Async is not declared`);
    }
}
const operations = [...schemaMethods.keys(), ...WITHOUT_SCHEMA].sort();
if (JSON.stringify(declared.sort()) !== JSON.stringify(operations)) {
    failures.push(`processing methods ${declared.filter(m => !operations.includes(m))} are not operations of the plugin; operations ${operations.filter(m => !declared.includes(m))} are not declared`);
}

// The timeline keys: ours equal TIMELINE_KEYS, which equal the keys core/Timeline.kt reads (with the plugin checkout).
const timelineKeys = new Set(TIMELINE_TYPES.flatMap(name => [...properties(typeOf(`__timeline_${name}`)).keys()]));
if (JSON.stringify([...timelineKeys].sort()) !== JSON.stringify(TIMELINE_KEYS)) {
    failures.push(`timeline keys ${[...timelineKeys].sort()} differ from TIMELINE_KEYS ${TIMELINE_KEYS}`);
}
if (existsSync(pluginTimeline)) {
    const kotlin = read(pluginTimeline);
    const readKeys = new Set([...kotlin.matchAll(/\b(?:int|long|double|choice|string|color|child|objects|has)\("(\w+)"/g)].map(match => match[1]));
    if (JSON.stringify([...readKeys].sort()) !== JSON.stringify(TIMELINE_KEYS)) {
        failures.push(`core/Timeline.kt reads ${[...readKeys].sort()}, TIMELINE_KEYS has ${TIMELINE_KEYS}`);
    }
    report.timelineSource = true;
}

// The Node.js declarations: member names, option and result keys, their optionality and value kinds.
const nodeProbeFile = resolve(root, '__media_studio_node_probe__.ts');
const nodeProbeText = ['import video = require("video");', 'import audio = require("audio");',
    ...RUNTIME_MODULES.map(([, node], index) => `type __module_${index} = ${node};`),
    ...RUNTIME_TYPES.map(([, node], index) => `type __node_${index} = ${node};`), 'export {};'].join('\n');
const nodeOptions = { noEmit: true, strict: true, skipLibCheck: true, types: [], target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS, lib: ['lib.es2022.d.ts'] };
if (Number(ts.version.split('.')[0]) >= 6) nodeOptions.ignoreDeprecations = '6.0';
const nodeHost = ts.createCompilerHost(nodeOptions);
const nodeReadFile = nodeHost.readFile.bind(nodeHost), nodeFileExists = nodeHost.fileExists.bind(nodeHost);
nodeHost.readFile = file => resolve(file) === nodeProbeFile ? nodeProbeText : nodeReadFile(file);
nodeHost.fileExists = file => resolve(file) === nodeProbeFile || nodeFileExists(file);
const nodeProgram = ts.createProgram([nodeIndex, nodeProbeFile], nodeOptions, nodeHost);
const nodeDiagnostics = ts.getPreEmitDiagnostics(nodeProgram);
assert.equal(nodeDiagnostics.length, 0, nodeDiagnostics.map(d => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'));
const nodeChecker = nodeProgram.getTypeChecker();
const nodeAliases = new Map();
ts.forEachChild(nodeProgram.getSourceFile(nodeProbeFile), node => {
    if (ts.isTypeAliasDeclaration(node)) nodeAliases.set(node.name.text, nodeChecker.getTypeAtLocation(node.name));
});
const rhinoModules = { 'Internal.Video': modules.video, 'Internal.Audio': modules.audio, 'Internal.Video.Subtitles': modules['video.subtitles'] };
RUNTIME_MODULES.forEach(([rhino, node], index) => {
    const names = (type, c) => c.getPropertiesOfType(type).map(symbol => symbol.name).sort();
    const want = names(rhinoModules[rhino], checker), have = names(nodeAliases.get(`__module_${index}`), nodeChecker);
    for (const name of want) if (!have.includes(name)) failures.push(`Node.js ${node} lacks ${name} of ${rhino}`);
    for (const name of have) if (!want.includes(name)) failures.push(`Node.js ${node}.${name} is not a member of ${rhino}`);
});
let comparedRuntimeKeys = 0;
RUNTIME_TYPES.forEach(([rhino, node], index) => {
    const theirs = properties(typeOf(`__rhino_${index}`));
    const mine = properties(nodeAliases.get(`__node_${index}`), nodeChecker);
    for (const key of theirs.keys()) if (!mine.has(key)) failures.push(`Node.js ${node} lacks ${key} of ${rhino}`);
    for (const key of mine.keys()) if (!theirs.has(key)) failures.push(`Node.js ${node}.${key} is not a key of ${rhino}`);
    for (const [key, expected] of theirs) {
        const actual = mine.get(key);
        if (!actual) continue;
        comparedRuntimeKeys++;
        if (actual.optional !== expected.optional) failures.push(`Node.js ${node}.${key} is ${actual.optional ? 'optional' : 'required'}, not so in ${rhino}`);
        const want = [...kinds(expected.type)].sort().join(' | ');
        const have = [...kinds(actual.type, nodeChecker)].sort().join(' | ');
        if (want !== have) failures.push(`Node.js ${node}.${key} takes ${have}, ${rhino} ${want}`);
    }
});

assert.equal(failures.length, 0, 'video / audio declarations differ from the 3-Slate Studio option schemas:\n' + failures.join('\n'));
Object.assign(report, { typescript: ts.version, schemaTypes: schemaTypes.length, mappedTypes: mapped.length, comparedOptions,
    schemaMethods: schemaMethods.size, processingMethods: declared.length, timelineKeys: timelineKeys.size,
    runtimeTypes: RUNTIME_TYPES.length, comparedRuntimeKeys });
process.stdout.write(JSON.stringify(report, null, 2) + '\n');
