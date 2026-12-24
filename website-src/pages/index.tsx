import React from "react";
import Head from 'next/head';
import {Box, Button, IconButton, Link, Tooltip, Typography} from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import XIcon from '@mui/icons-material/X';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import DownloadIcon from '@mui/icons-material/Download';
import TvIcon from '@mui/icons-material/Tv';
import LibraryMusicIcon from '@mui/icons-material/LibraryMusic';
import LayersIcon from '@mui/icons-material/Layers';
import {Footer} from "../src/Footer";
import {appStoreUrl, googlePlayUrl, StoreBadge} from "../src/StoreBadge";
import {bodyText, container, focusRing, glow, glowText, heroText, heroTitle, itemTitle, pillButton, sectionTitle} from "../src/style";

const siteUrl = "https://vsevolodganin.com";
const name = "Vsevolod (Seva) Ganin";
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

type Project = { id: string; icon: React.ReactNode; title: string; text: string; source: string; page?: string; download?: string; stores?: boolean };

const projects: Project[] = [
    {
        id: "click-track",
        icon: <Box component="img" src="/click-track-icon.svg" alt=""/>,
        title: "Click Track",
        text: "A free metronome for Android and iOS that follows your song. Build click tracks from cues, each with its own tempo, time signature and subdivisions.",
        source: "https://github.com/vganin/click-track",
        page: "/click-track/",
        stores: true,
    },
];

const archive: Project[] = [
    {
        id: "music-files-organizer",
        icon: <LibraryMusicIcon/>,
        title: "Music Files Organizer",
        text: "A command-line tool in Rust that tidies a music library: fetches metadata from Discogs, rewrites MP3, M4A and FLAC tags, renames files into a consistent folder layout and downloads cover art.",
        source: "https://github.com/vganin/music-files-organizer",
    },
    {
        id: "yet-another-pong",
        icon: <Box component="img" src="/pong-icon.png" alt="" sx={{imageRendering: "pixelated"}}/>,
        title: "Yet Another Pong",
        text: "A take on the classic Pong with network multiplayer, made with Godot.",
        source: "https://github.com/vganin/yet-another-pong",
        download: "https://vsga.itch.io/pong",
    },
    {
        id: "hud-service",
        icon: <LayersIcon/>,
        title: "HUD Service",
        text: "An Android service and manager for pinning live, updatable views on top of every app. Handy for watching debug values while you use the device.",
        source: "https://github.com/vganin/hud-service",
    },
    {
        id: "dpad-aware-recycler-view",
        icon: <TvIcon/>,
        title: "DpadAwareRecyclerView",
        text: "An open-source Android library that makes RecyclerView work well with D-pad navigation on TVs: floating selectors, circular navigation, focus memory and fixes for common focus bugs.",
        source: "https://github.com/vganin/dpad-aware-recycler-view",
    },
];

function ExternalLink(props: React.PropsWithChildren<{ href: string }>) {
    return <Link href={props.href} target="_blank" rel="noopener noreferrer" underline="hover">{props.children}</Link>;
}

function ProjectSection(props: { id: string; title: string; projects: Project[] }) {
    return (
        <Box
            component="section"
            aria-labelledby={props.id}
            sx={{
                ...container,
                pt: {xs: 6, md: 8},
                display: "grid",
                gridTemplateColumns: {xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 2fr)"},
                columnGap: 8,
                rowGap: 5,
            }}
        >
            <Typography id={props.id} variant="h2" sx={sectionTitle}>{props.title}</Typography>
            <Box sx={{display: "grid", rowGap: {xs: 6, md: 7}, maxWidth: 720}}>
                {props.projects.map(project => (
                    <Box component="article" key={project.id} sx={{display: "grid", gridTemplateColumns: {xs: "minmax(0, 1fr)", sm: "56px minmax(0, 1fr)"}, columnGap: 3, rowGap: 2}}>
                        <Box aria-hidden sx={{color: "primary.main", "& svg, & img": {display: "block", width: 56, height: 56}}}>{project.icon}</Box>
                        <Box>
                            <Typography variant="h3" sx={itemTitle}>{project.title}</Typography>
                            <Typography sx={{...bodyText, mt: 1}}>{project.text}</Typography>
                            {project.stores && (
                                <Box sx={{display: "flex", flexWrap: "wrap", columnGap: 1.5, rowGap: 1.5, mt: 2.5}}>
                                    <StoreBadge href={googlePlayUrl} src="/google-play-badge.svg" alt="Get it on Google Play"/>
                                    <StoreBadge href={appStoreUrl} src="/app-store-badge.svg" alt="Download on the App Store"/>
                                </Box>
                            )}
                            <Box sx={{display: "flex", flexWrap: "wrap", columnGap: 3, rowGap: 1, fontSize: "1.0625rem", mt: 2}}>
                                {project.page && <Link href={project.page} underline="hover">See how it works</Link>}
                                {project.download && <ExternalLink href={project.download}>Download on itch.io</ExternalLink>}
                                <ExternalLink href={project.source}>Source on GitHub</ExternalLink>
                            </Box>
                        </Box>
                    </Box>
                ))}
            </Box>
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
                <meta property="og:image" content={`${siteUrl}/preview.png`}/>
                <meta property="og:image:width" content="1200"/>
                <meta property="og:image:height" content="630"/>
                <meta property="og:image:alt" content={`${name}, mobile engineer`}/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:site" content="@vsga_dev"/>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{__html: JSON.stringify(personJsonLd)}}
                />
            </Head>

            <Box component="main">
                <Box
                    component="header"
                    sx={{
                        pt: {xs: 6, md: 8},
                        pb: {xs: 4, md: 7},
                        background: glow,
                    }}
                >
                    <Box
                        sx={{
                            ...container,
                            width: "100%",
                            display: "grid",
                            gridTemplateColumns: {xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) auto"},
                            alignItems: "center",
                            columnGap: 10,
                            rowGap: 4,
                        }}
                    >
                        <Box
                            component="img"
                            src="/profile.png"
                            alt={`Portrait of ${name}`}
                            width={293}
                            height={293}
                            sx={{order: {md: 1}, width: {xs: 136, md: 293}, height: "auto"}}
                        />
                        <Box>
                            <Typography variant="h1" sx={{...heroTitle, fontSize: {xs: "min(3.5rem, 8.2vw)", md: "min(4.5rem, calc((100vw - 470px) / 10.3))"}, whiteSpace: "nowrap"}}>{name}</Typography>
                            <Typography sx={{...heroText, mt: 3, mb: 4, maxWidth: 440}}>{tagline}</Typography>
                            <Box sx={{display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 2, rowGap: 2}}>
                                <Button href="/cv.pdf" target="_blank" rel="noopener noreferrer" startIcon={<DownloadIcon/>} sx={pillButton}>
                                    Download CV
                                </Button>
                                <Box sx={{display: "flex", gap: 0.5}}>
                                    {socials.map(s => (
                                        <Tooltip key={s.label} title={s.label}>
                                            <IconButton
                                                component="a"
                                                href={s.href}
                                                target={s.href.startsWith("http") ? "_blank" : undefined}
                                                rel="noopener noreferrer"
                                                aria-label={s.label}
                                                sx={{p: 1.25, color: glowText, "&:hover": {color: "#FFFFFF", bgcolor: "rgba(255, 255, 255, 0.12)"}, "&.Mui-focusVisible": {...focusRing, outlineOffset: 0}}}
                                            >
                                                {s.icon}
                                            </IconButton>
                                        </Tooltip>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>

                <Box sx={{pb: {xs: 10, md: 14}}}>
                    <ProjectSection id="projects" title="Projects" projects={projects}/>
                    <ProjectSection id="archive" title="Archive" projects={archive}/>
                </Box>
            </Box>

            <Footer>© {name}</Footer>
        </>
    );
}
