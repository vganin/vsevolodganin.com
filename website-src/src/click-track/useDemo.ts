import React from "react";
import {ClickPlayer, Sound} from "./ClickPlayer";
import {beatIndexAt, beats, cueDurations, cueStarts, songDuration} from "./song";

export function useDemo() {
    const [player] = React.useState(() => new ClickPlayer());
    const [isPlaying, setPlaying] = React.useState(false);
    const [hasFailed, setFailed] = React.useState(false);
    const [sound, setSound] = React.useState<Sound>("beep");
    const [beatIndex, setBeatIndex] = React.useState(0);
    const stripRef = React.useRef<HTMLDivElement>(null);
    const playheadRef = React.useRef<HTMLDivElement>(null);

    const show = React.useCallback((position: number) => {
        const index = beatIndexAt(position);
        setBeatIndex(index);

        const strip = stripRef.current;
        const playhead = playheadRef.current;
        if (!strip || !playhead) return;
        const {cueIndex} = beats[index];
        const segment = strip.children[cueIndex] as HTMLElement;
        const played = Math.min((position - cueStarts[cueIndex]) / cueDurations[cueIndex], 1);
        segment.style.setProperty("--played", `${played}`);
        playhead.style.transform = `translateX(${segment.offsetLeft + segment.offsetWidth * played}px)`;
    }, []);

    React.useEffect(() => () => player.release(), [player]);

    React.useEffect(() => {
        const update = () => show(player.position);
        window.addEventListener("resize", update);
        if (!isPlaying) return () => window.removeEventListener("resize", update);

        let frame = 0;
        const tick = () => {
            if (player.position >= songDuration) {
                player.stop(0);
                setPlaying(false);
                show(0);
                return;
            }
            update();
            frame = requestAnimationFrame(tick);
        };
        tick();
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", update);
        };
    }, [player, isPlaying, show]);

    const playFrom = async (position: number, withSound = sound) => {
        try {
            if (!await player.play(position, withSound)) return;
            setFailed(false);
            setPlaying(true);
        } catch {
            player.stop();
            setPlaying(false);
            setFailed(true);
        }
    };

    return {
        isPlaying,
        hasFailed,
        sound,
        beat: beats[beatIndex],
        stripRef,
        playheadRef,
        toggle: () => {
            if (isPlaying) {
                player.stop();
                setPlaying(false);
            } else {
                void playFrom(player.position);
            }
        },
        playCue: (index: number) => void playFrom(cueStarts[index]),
        changeSound: (next: Sound) => {
            setSound(next);
            if (isPlaying) void playFrom(player.position, next);
        },
    };
}

export type Demo = ReturnType<typeof useDemo>;
