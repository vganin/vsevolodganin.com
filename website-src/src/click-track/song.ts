export type Cue = { name: string; bpm: number; beatsPerBar: number; noteValue: number; bars: number };

export type Beat = { time: number; cueIndex: number; bar: number; beat: number };

export const songName = "Night Drive";

/** The same song as in the store screenshots. */
export const cues: Cue[] = [
    {name: "Intro", bpm: 92, beatsPerBar: 4, noteValue: 4, bars: 4},
    {name: "Verse", bpm: 92, beatsPerBar: 4, noteValue: 4, bars: 8},
    {name: "Chorus", bpm: 104, beatsPerBar: 4, noteValue: 4, bars: 8},
    {name: "Bridge", bpm: 78, beatsPerBar: 6, noteValue: 8, bars: 8},
    {name: "Solo", bpm: 132, beatsPerBar: 4, noteValue: 4, bars: 12},
    {name: "Outro", bpm: 88, beatsPerBar: 4, noteValue: 4, bars: 4},
];

export const cueDurations = cues.map(cue => cue.bars * cue.beatsPerBar * 60 / cue.bpm);
export const cueStarts = cueDurations.map((_, index) => cueDurations.slice(0, index).reduce((sum, duration) => sum + duration, 0));
export const songDuration = cueDurations.reduce((sum, duration) => sum + duration, 0);

export const beats: Beat[] = cues.flatMap((cue, cueIndex) =>
    Array.from({length: cue.bars * cue.beatsPerBar}, (_, index) => ({
        time: cueStarts[cueIndex] + index * 60 / cue.bpm,
        cueIndex,
        bar: Math.floor(index / cue.beatsPerBar),
        beat: index % cue.beatsPerBar,
    })),
);

export function beatIndexAt(position: number): number {
    const next = beats.findIndex(beat => beat.time > position);
    return next === -1 ? beats.length - 1 : Math.max(next - 1, 0);
}
