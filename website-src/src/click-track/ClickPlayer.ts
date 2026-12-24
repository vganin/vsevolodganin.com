import {beats, songDuration} from "./song";

const soundFiles = {
    beep: ["beep_strong", "beep_weak"],
    claves: ["claves_strong", "claves_weak"],
    cowbell: ["cowbell_strong", "cowbell_weak"],
    drums: ["drumkit_base", "drumkit_hat"],
} as const;

export type Sound = keyof typeof soundFiles;

type Click = { source: AudioBufferSourceNode; time: number };

const startDelay = 0.06;
/** Browsers run timers in background tabs only once a second, so clicks are scheduled further ahead than that. */
const scheduleAhead = 1.5;
const scheduleInterval = 250;

/** Plays the demo song with the app's own sounds. Clicks are scheduled on the audio clock, so they don't depend on how busy the page is. */
export class ClickPlayer {
    private context: AudioContext | null = null;
    private buffers = new Map<Sound, Promise<AudioBuffer[]>>();
    private clicks: Click[] = [];
    private timer: number | undefined;
    private origin = 0;
    private startPosition = 0;
    private nextBeat = 0;
    private request = 0;

    get position(): number {
        if (!this.context || this.timer === undefined) return this.startPosition;
        const heard = this.context.currentTime - (this.context.outputLatency || 0) - this.origin;
        return Math.min(Math.max(heard, this.startPosition), songDuration);
    }

    /** Has to be called from a user gesture, or the browser keeps the audio silent. Returns false if another call replaced this one. */
    async play(position: number, sound: Sound): Promise<boolean> {
        const request = ++this.request;
        const context = this.context ??= createContext();
        const [, [strong, weak]] = await Promise.all([context.resume(), this.load(context, sound)]);
        if (request !== this.request) return false;

        this.cancelClicks();
        this.startPosition = position;
        this.origin = context.currentTime + startDelay - position;
        this.nextBeat = beats.findIndex(beat => beat.time >= position - 0.001);
        if (this.nextBeat === -1) this.nextBeat = beats.length;

        const schedule = () => {
            while (this.nextBeat < beats.length && this.origin + beats[this.nextBeat].time < context.currentTime + scheduleAhead) {
                const {time, beat} = beats[this.nextBeat++];
                const source = context.createBufferSource();
                source.buffer = beat === 0 ? strong : weak;
                source.connect(context.destination);
                source.start(this.origin + time);
                this.clicks.push({source, time: this.origin + time});
            }
            this.clicks = this.clicks.filter(click => click.time > context.currentTime);
        };
        schedule();
        this.timer = window.setInterval(schedule, scheduleInterval);
        return true;
    }

    stop(position = this.position) {
        this.request++;
        this.cancelClicks();
        this.startPosition = position;
    }

    release() {
        this.stop();
        void this.context?.close();
        this.context = null;
        this.buffers.clear();
    }

    private cancelClicks() {
        window.clearInterval(this.timer);
        this.timer = undefined;
        const now = this.context?.currentTime ?? 0;
        this.clicks.filter(click => click.time > now).forEach(click => click.source.stop());
        this.clicks = [];
    }

    private load(context: AudioContext, sound: Sound): Promise<AudioBuffer[]> {
        let loading = this.buffers.get(sound);
        if (!loading) {
            loading = Promise.all(soundFiles[sound].map(async name => {
                const response = await fetch(`/click-track/sounds/${name}.wav`);
                if (!response.ok) throw new Error(`${name}: ${response.status}`);
                return context.decodeAudioData(await response.arrayBuffer());
            }));
            loading.catch(() => this.buffers.delete(sound));
            this.buffers.set(sound, loading);
        }
        return loading;
    }
}

function createContext(): AudioContext {
    // Without this, an iPhone in silent mode plays nothing.
    const session = (navigator as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "playback";
    return new AudioContext();
}
