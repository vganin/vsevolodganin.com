import React from "react";
import {Box, Button, ToggleButton, ToggleButtonGroup, Typography} from "@mui/material";
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import type {Sound} from "./ClickPlayer";
import {cueDurations, cues, songName} from "./song";
import type {Demo} from "./useDemo";

const sounds: { value: Sound; label: string }[] = [
    {value: "beep", label: "Beep"},
    {value: "claves", label: "Claves"},
    {value: "cowbell", label: "Cowbell"},
    {value: "drums", label: "Drum kit"},
];

const slowest = Math.min(...cues.map(cue => cue.bpm));
const fastest = Math.max(...cues.map(cue => cue.bpm));
const tempoLevel = (bpm: number) => 0.4 + 0.6 * (bpm - slowest) / (fastest - slowest);

const focusRing = {outline: "3px solid #FFFFFF", outlineOffset: "3px"};

export function DemoControls({demo}: { demo: Demo }) {
    const {beat, isPlaying} = demo;
    const cue = cues[beat.cueIndex];
    const nextCue = cues[beat.cueIndex + 1];
    const barsLeft = cue.bars - beat.bar;

    return (
        <Box role="group" aria-label={`Demo click track, ${songName}`} sx={{width: "100%", maxWidth: 440}}>
            <Box aria-hidden sx={{display: "flex", gap: 1, height: {xs: 56, sm: 72}}}>
                {Array.from({length: cue.beatsPerBar}, (_, index) => {
                    const isActive = isPlaying && index === beat.beat;
                    return (
                        <Box key={index} sx={{flex: 1, borderRadius: "10px", overflow: "hidden", display: "flex", alignItems: "flex-end", bgcolor: "rgba(255, 255, 255, 0.09)"}}>
                            <Box sx={{width: "100%", height: index === 0 ? "100%" : "50%", bgcolor: isActive ? "#FFFFFF" : "rgba(255, 255, 255, 0.2)"}}/>
                        </Box>
                    );
                })}
            </Box>

            <Box sx={{display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 2, mt: 2.5}}>
                <Box>
                    <Typography sx={{fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.2}}>{cue.name}</Typography>
                    <Typography component="p" sx={{fontSize: {xs: "4.5rem", sm: "6rem"}, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums"}}>
                        {cue.bpm}
                    </Typography>
                </Box>
                <Box sx={{textAlign: "right", pb: 1, color: "#F6DCD9", fontVariantNumeric: "tabular-nums"}}>
                    <Typography>BPM in {cue.beatsPerBar}/{cue.noteValue}</Typography>
                    <Typography>Bar {beat.bar + 1} of {cue.bars}</Typography>
                    <Typography>
                        {nextCue ? `${nextCue.name} in ${barsLeft} ${barsLeft === 1 ? "bar" : "bars"}` : "Last section"}
                    </Typography>
                </Box>
            </Box>

            <Button
                onClick={demo.toggle}
                startIcon={isPlaying ? <PauseIcon/> : <PlayArrowIcon/>}
                fullWidth
                sx={{
                    mt: 2.5,
                    py: 1.5,
                    fontSize: "1.0625rem",
                    borderRadius: 999,
                    bgcolor: "#FFFFFF",
                    color: "#3A0F0D",
                    "&:hover": {bgcolor: "#F6DCD9"},
                    "&.Mui-focusVisible": focusRing,
                }}
            >
                {isPlaying ? "Pause" : "Play this click track"}
            </Button>

            <ToggleButtonGroup
                exclusive
                fullWidth
                size="small"
                aria-label="Click sound"
                value={demo.sound}
                onChange={(_, value: Sound | null) => value && demo.changeSound(value)}
                sx={{
                    mt: 1.5,
                    "& .MuiToggleButton-root": {
                        border: 0,
                        borderRadius: 999,
                        color: "#F6DCD9",
                        fontSize: "0.9375rem",
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        "&.Mui-selected, &.Mui-selected:hover": {bgcolor: "rgba(255, 255, 255, 0.18)", color: "#FFFFFF"},
                        "&.Mui-focusVisible": focusRing,
                    },
                }}
            >
                {sounds.map(({value, label}) => <ToggleButton key={value} value={value}>{label}</ToggleButton>)}
            </ToggleButtonGroup>

            <Typography role="status" sx={{color: "#F6DCD9", "&:not(:empty)": {mt: 1.5}}}>
                {demo.hasFailed ? "The sounds didn’t load. Check your connection and press play again." : ""}
            </Typography>
        </Box>
    );
}

/** The song as the app draws it: a cue's width is its share of the time, and its height is its tempo. */
export function DemoStrip({demo}: { demo: Demo }) {
    return (
        <Box sx={{position: "relative"}}>
            <Box ref={demo.stripRef} sx={{display: "flex", gap: {xs: "3px", sm: "6px"}, height: {xs: 148, sm: 208}}}>
                {cues.map((cue, index) => {
                    const isCurrent = index === demo.beat.cueIndex;
                    return (
                        <Box
                            key={cue.name}
                            component="button"
                            type="button"
                            onClick={() => demo.playCue(index)}
                            aria-label={`Play from ${cue.name}, ${cue.bpm} BPM, ${cue.beatsPerBar}/${cue.noteValue}`}
                            aria-current={isCurrent || undefined}
                            sx={{
                                flex: `${cueDurations[index]} 1 0`,
                                minWidth: 0,
                                p: 0,
                                border: 0,
                                font: "inherit",
                                cursor: "pointer",
                                position: "relative",
                                overflow: "hidden",
                                borderRadius: "10px 10px 0 0",
                                color: isCurrent ? "#3A0F0D" : "#FFFFFF",
                                bgcolor: "rgba(255, 255, 255, 0.08)",
                                "&:hover": {bgcolor: "rgba(255, 255, 255, 0.16)"},
                                "&:focus-visible": {outline: "3px solid #FFFFFF", outlineOffset: "-3px"},
                            }}
                        >
                            <Box
                                component="span"
                                sx={{
                                    position: "absolute",
                                    inset: "auto 0 0",
                                    height: `${tempoLevel(cue.bpm) * 100}%`,
                                    bgcolor: isCurrent ? "#D9B3AF" : "rgba(255, 255, 255, 0.12)",
                                }}
                            >
                                {isCurrent && (
                                    <Box component="span" sx={{position: "absolute", inset: 0, bgcolor: "#FFFFFF", transformOrigin: "left", transform: "scaleX(var(--played, 0))"}}/>
                                )}
                            </Box>
                            <Box component="span" sx={{position: "absolute", left: {xs: 6, sm: 14}, bottom: {xs: 10, sm: 14}, textAlign: "left", lineHeight: 1.3}}>
                                <Box component="span" sx={{display: {xs: "none", sm: "block"}, fontWeight: 600}}>{cue.name}</Box>
                                <Box component="span" sx={{display: "block", fontSize: {xs: "0.8125rem", sm: "1rem"}}}>{cue.bpm}</Box>
                            </Box>
                        </Box>
                    );
                })}
            </Box>
            <Box
                ref={demo.playheadRef}
                aria-hidden
                sx={{position: "absolute", top: -12, bottom: 0, left: -1.5, width: 3, borderRadius: "2px 2px 0 0", bgcolor: "#FFFFFF", pointerEvents: "none"}}
            />
        </Box>
    );
}
