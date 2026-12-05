import React from "react";
import Head from 'next/head';
import {keyframes} from "@emotion/react";
import {Box, Button, Chip, IconButton, Link, Stack, Tooltip, Typography} from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import XIcon from '@mui/icons-material/X';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import DownloadIcon from '@mui/icons-material/Download';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import TvIcon from '@mui/icons-material/Tv';
import LibraryMusicIcon from '@mui/icons-material/LibraryMusic';
import LayersIcon from '@mui/icons-material/Layers';

const siteUrl = "https://vsevolodganin.com";
const name = "Vsevolod Ganin";
const tagline = "Mobile engineer building Android & iOS apps with Kotlin Multiplatform.";

const socials = [
    {label: "GitHub", href: "https://github.com/vganin", icon: <GitHubIcon/>},
    {label: "LinkedIn", href: "https://linkedin.com/in/vganin/", icon: <LinkedInIcon/>},
    {label: "X", href: "https://x.com/vsga_dev", icon: <XIcon/>},
    {label: "Email", href: "mailto:contact@vsevolodganin.com", icon: <EmailIcon/>},
];

const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url: siteUrl,
    image: `${siteUrl}/profile.png`,
    jobTitle: "Mobile Engineer",
    sameAs: socials.filter(s => s.href.startsWith("http")).map(s => s.href),
};

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
`;

const appear = (delayMs: number) => ({
    animation: `${fadeUp} 600ms cubic-bezier(0.2, 0.7, 0.2, 1) ${delayMs}ms both`,
    "@media (prefers-reduced-motion: reduce)": {animation: "none"},
});

function StoreBadge(props: { href: string; src: string; alt: string }) {
    return (
        <Box
            component="a"
            href={props.href}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
                display: "inline-flex",
                borderRadius: "8px",
                transition: "transform 150ms, opacity 150ms",
                "&:hover": {transform: "translateY(-1px)", opacity: 0.9},
                "&:focus-visible": {outline: "2px solid", outlineColor: "primary.main", outlineOffset: "3px"},
            }}
        >
            <Box component="img" src={props.src} alt={props.alt} sx={{height: 44, width: "auto", display: "block"}}/>
        </Box>
    );
}

function ProjectCard(props: React.PropsWithChildren<{ icon: string | React.ReactNode; pixelated?: boolean; title: string; description: string; source: string }>) {
    return (
        <Box
            component="article"
            sx={{
                p: {xs: 2.5, sm: 3},
                borderRadius: 4,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
            }}
        >
            <Stack direction="row" spacing={2.5} sx={{alignItems: "center"}}>
                {typeof props.icon === "string" ? (
                    <Box
                        component="img"
                        src={props.icon}
                        alt=""
                        width={72}
                        height={72}
                        sx={{flexShrink: 0, imageRendering: props.pixelated ? "pixelated" : undefined}}
                    />
                ) : (
                    <Box
                        aria-hidden
                        sx={{
                            flexShrink: 0,
                            width: 72,
                            height: 72,
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "#000000",
                            color: "primary.main",
                            "& svg": {fontSize: 36},
                        }}
                    >
                        {props.icon}
                    </Box>
                )}
                <Box>
                    <Typography variant="h3" sx={{fontSize: "1.5rem"}}>
                        {props.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{mt: 0.5}}>
                        {props.description}
                    </Typography>
                </Box>
            </Stack>
            {props.children && (
                <Stack direction="row" spacing={1.5} useFlexGap sx={{flexWrap: "wrap", mt: 2.5}}>
                    {props.children}
                </Stack>
            )}
            <Typography variant="body2" sx={{mt: 2}}>
                <Link href={props.source} target="_blank" rel="noopener noreferrer" underline="hover">
                    Source on GitHub →
                </Link>
            </Typography>
        </Box>
    );
}

export default function Home() {
    const description = `${name}: ${tagline} Creator of Click Track, a free metronome app, and Yet Another Pong.`;

    return (
        <>
            <Head>
                <title>{name}</title>
                <meta name="description" content={description}/>
                <link rel="canonical" href={`${siteUrl}/`}/>
                <meta property="og:type" content="profile"/>
                <meta property="og:url" content={`${siteUrl}/`}/>
                <meta property="og:title" content={name}/>
                <meta property="og:description" content={description}/>
                <meta property="og:image" content={`${siteUrl}/profile.png`}/>
                <meta name="twitter:card" content="summary"/>
                <meta name="twitter:site" content="@vsga_dev"/>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{__html: JSON.stringify(personJsonLd)}}
                />
            </Head>

            <Box
                component="main"
                sx={{
                    minHeight: "100svh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    px: 3,
                    py: {xs: 6, sm: 10},
                }}
            >
                <Stack spacing={{xs: 7, sm: 9}} sx={{width: "100%", maxWidth: 560}}>
                    <Stack spacing={2.5} component="header" sx={{alignItems: "center", textAlign: "center"}}>
                        <Box
                            component="img"
                            src="/profile.png"
                            alt={`Portrait of ${name}`}
                            width={136}
                            height={136}
                            sx={{
                                borderRadius: "50%",
                                boxShadow: theme => `0 0 0 4px ${theme.palette.background.default}, 0 0 0 5px rgba(226, 100, 94, 0.45), 0 20px 50px -12px rgba(165, 48, 48, 0.5)`,
                                ...appear(0),
                            }}
                        />
                        <Box sx={appear(80)}>
                            <Typography variant="h1" sx={{fontSize: {xs: "2.25rem", sm: "3rem"}, mt: 1}}>
                                {name}
                            </Typography>
                            <Typography variant="body1" color="text.secondary" sx={{fontSize: "1.125rem", mt: 1.5, maxWidth: 440, mx: "auto"}}>
                                {tagline}
                            </Typography>
                        </Box>
                        <Stack direction="row" spacing={1} sx={{alignItems: "center", pt: 1, ...appear(160)}}>
                            {socials.map(s => (
                                <Tooltip key={s.label} title={s.label}>
                                    <IconButton
                                        component="a"
                                        href={s.href}
                                        target={s.href.startsWith("http") ? "_blank" : undefined}
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        sx={{color: "text.secondary", "&:hover": {color: "text.primary"}}}
                                    >
                                        {s.icon}
                                    </IconButton>
                                </Tooltip>
                            ))}
                        </Stack>
                        <Box sx={appear(220)}>
                            <Button
                                variant="outlined"
                                href="/cv.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                startIcon={<DownloadIcon/>}
                                sx={{borderRadius: 999, px: 2.5}}
                            >
                                Download CV
                            </Button>
                        </Box>
                    </Stack>

                    <Box component="section" aria-labelledby="projects-heading" sx={appear(320)}>
                        <Typography id="projects-heading" variant="overline" component="h2" color="text.secondary" sx={{display: "block", mb: 1.5}}>
                            Projects
                        </Typography>
                        <Stack spacing={2}>
                            <ProjectCard
                                icon="/click-track-icon.svg"
                                title="Click Track"
                                description="A free metronome for Android, with iOS on the way. Build click tracks from cues, each with its own tempo, time signature and subdivisions."
                                source="https://github.com/vganin/click-track"
                            >
                                <StoreBadge
                                    href="https://play.google.com/store/apps/details?id=com.vsevolodganin.clicktrack&utm_source=vsevolodganin.com"
                                    src="/google-play-badge.svg"
                                    alt="Get it on Google Play"
                                />
                                <Chip
                                    label="iOS coming soon"
                                    variant="outlined"
                                    sx={{alignSelf: "center", color: "text.secondary", borderColor: "divider"}}
                                />
                            </ProjectCard>
                        </Stack>
                    </Box>

                    <Box component="section" aria-labelledby="archive-heading" sx={appear(400)}>
                        <Typography id="archive-heading" variant="overline" component="h2" color="text.secondary" sx={{display: "block", mb: 1.5}}>
                            Archive
                        </Typography>
                        <Stack spacing={2}>
                            <ProjectCard
                                icon="/pong-icon.png"
                                pixelated
                                title="Yet Another Pong"
                                description="A take on the classic Pong with network multiplayer, made with Godot."
                                source="https://github.com/vganin/yet-another-pong"
                            >
                                <Button
                                    variant="outlined"
                                    href="https://vsga.itch.io/pong"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    endIcon={<OpenInNewIcon/>}
                                    sx={{borderRadius: 999, px: 2.5}}
                                >
                                    Download on itch.io
                                </Button>
                            </ProjectCard>
                            <ProjectCard
                                icon={<LibraryMusicIcon/>}
                                title="Music Files Organizer"
                                description="A command-line tool in Rust that tidies a music library: fetches metadata from Discogs, rewrites MP3, M4A and FLAC tags, renames files into a consistent folder layout and downloads cover art."
                                source="https://github.com/vganin/music-files-organizer"
                            />
                            <ProjectCard
                                icon={<TvIcon/>}
                                title="DpadAwareRecyclerView"
                                description="An open-source Android library that makes RecyclerView work well with D-pad navigation on TVs: floating selectors, circular navigation, focus memory and fixes for common focus bugs."
                                source="https://github.com/vganin/dpad-aware-recycler-view"
                            />
                            <ProjectCard
                                icon={<LayersIcon/>}
                                title="HUD Service"
                                description="An Android service and manager for pinning live, updatable views on top of every app. Handy for watching debug values while you use the device."
                                source="https://github.com/vganin/hud-service"
                            />
                        </Stack>
                    </Box>
                </Stack>

                <Typography component="footer" variant="caption" color="text.secondary" sx={{mt: 8, opacity: 0.7}}>
                    © {new Date().getFullYear()} {name}
                </Typography>
            </Box>
        </>
    );
}
