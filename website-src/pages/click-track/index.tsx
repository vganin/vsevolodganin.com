import React from "react";
import Head from 'next/head';
import {Box, GlobalStyles, Link, Typography} from "@mui/material";
import {appStoreUrl, googlePlayUrl, StoreBadge} from "../../src/StoreBadge";
import {DemoControls, DemoStrip} from "../../src/click-track/Demo";
import {useDemo} from "../../src/click-track/useDemo";

const siteUrl = "https://vsevolodganin.com";
const pageUrl = `${siteUrl}/click-track/`;
const sourceUrl = "https://github.com/vganin/click-track";
const contactEmail = "contact@vsevolodganin.com";
const pageTitle = "Click Track: a metronome that follows your song";
const pageDescription = "Build a click track with a tempo and time signature for every section of your song, play it live or export it as audio. Free metronome app with no ads.";

const pageBackground = "#150A0A";
const softText = "#D8C3C1";

const steps = [
    {
        screen: "edit",
        alt: "The editor with six sections from intro to outro, each with its own length, time signature and tempo",
        title: "Build the song",
        text: "Add its sections and set each one’s tempo, time signature and length in bars, beats or seconds. If the band wants it slower, shift every tempo at once.",
    },
    {
        screen: "play",
        alt: "The player in the verse at 92 BPM, showing that the chorus at 104 BPM starts in 2 bars",
        title: "Play along",
        text: "The screen counts the bars to the next change, so it never surprises you. Jump to any section or bar, or loop the whole track.",
    },
    {
        screen: "export",
        alt: "A finished export of the click track as an M4A file, with buttons to listen and share",
        title: "Take the click with you",
        text: "Save the whole click as an M4A file. Send it to your drummer, or import it into your recording software.",
    },
];

const practice = [
    {title: "Metronome", text: "From 1 to 999 BPM, with tap tempo and up to 32 notes per beat. Accent or mute any beat."},
    {title: "Speed trainer", text: "Choose a start, a goal and the size of each step. The tempo moves up or down while you play."},
    {title: "Polyrhythms", text: "Hear 3 against 2 and see where the beats meet, or try anything up to 32 against 32."},
    {title: "Sounds", text: "Use the beep, claves, cowbell or drum kit, or add your own audio files for strong and weak beats."},
];

const questions = [
    {
        question: "What is a click track?",
        answer: "It’s a metronome made for one particular song. Musicians hear it on stage or in the studio to stay together, and it changes tempo and time signature wherever the song does.",
    },
    {
        question: "Is Click Track free?",
        answer: "Yes. It has no ads, and you don’t need an account.",
    },
    {
        question: "Does it work offline?",
        answer: "Yes. Your click tracks, settings and sounds are stored on your device.",
    },
    {
        question: "Can I use the click in my recording software?",
        answer: "Yes. Export the click track as an M4A audio file and import it as a track in your project.",
    },
    {
        question: "Which devices does it run on?",
        answer: "Phones and tablets with Android 7 or later, and iPhones and iPads with iOS 15.2 or later.",
    },
];

const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Click Track",
    description: pageDescription,
    url: pageUrl,
    image: `${siteUrl}/click-track/preview.png`,
    applicationCategory: "MusicApplication",
    operatingSystem: "Android, iOS",
    offers: {"@type": "Offer", price: "0", priceCurrency: "USD"},
    installUrl: [googlePlayUrl, appStoreUrl],
};

function Stores() {
    return (
        <Box sx={{display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 2, rowGap: 1.5}}>
            <StoreBadge href={googlePlayUrl} src="/google-play-badge.svg" alt="Get it on Google Play" height={52}/>
            <StoreBadge href={appStoreUrl} src="/app-store-badge.svg" alt="Download on the App Store" height={52}/>
        </Box>
    );
}

function Screen(props: { name: string; alt: string }) {
    return (
        <Box
            component="img"
            src={`/click-track/screens/${props.name}.webp`}
            alt={props.alt}
            width={660}
            height={1434}
            loading="lazy"
            sx={{
                display: "block",
                width: "100%",
                height: "auto",
                border: "6px solid #050303",
                borderRadius: "44px",
                boxShadow: "0 0 0 1.5px #6B4B49",
            }}
        />
    );
}

const container = {maxWidth: 1200, mx: "auto", px: {xs: 3, md: 5}};
const sectionTitle = {fontSize: {xs: "2rem", md: "3rem"}, lineHeight: 1.1, textWrap: "balance"};
const itemTitle = {fontSize: "1.375rem", lineHeight: 1.3, fontWeight: 600};
const bodyText = {fontSize: "1.0625rem", lineHeight: 1.6, color: softText, textWrap: "pretty"};

export default function ClickTrack() {
    const demo = useDemo();

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDescription}/>
                <link key="canonical" rel="canonical" href={pageUrl}/>
                <meta property="og:type" content="website"/>
                <meta property="og:url" content={pageUrl}/>
                <meta property="og:title" content={pageTitle}/>
                <meta property="og:description" content={pageDescription}/>
                <meta property="og:image" content={`${siteUrl}/click-track/preview.png`}/>
                <meta property="og:image:width" content="1200"/>
                <meta property="og:image:height" content="630"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="apple-itunes-app" content="app-id=6840671907"/>
                <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(appJsonLd)}}/>
            </Head>

            <GlobalStyles styles={{body: {backgroundColor: pageBackground, backgroundImage: "none"}}}/>

            <Box component="main">
                <Box
                    component="section"
                    aria-labelledby="title"
                    sx={{
                        minHeight: {md: "min(100svh, 960px)"},
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: {xs: 6, md: 7},
                        pt: {xs: 4, md: 5},
                        background: "radial-gradient(110% 95% at 50% 108%, #B3302A 0, #7A1F1B 34%, #3A100E 72%, #1E0808 100%)",
                    }}
                >
                    <Box sx={{...container, width: "100%", display: "flex", alignItems: "center", gap: 1.5}}>
                        <Box component="img" src="/click-track-icon.svg" alt="" width={48} height={48}/>
                        <Typography sx={{fontSize: "1.25rem", fontWeight: 600}}>Click Track</Typography>
                    </Box>

                    <Box
                        sx={{
                            ...container,
                            width: "100%",
                            display: "grid",
                            gridTemplateColumns: {xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 400px)"},
                            alignItems: "center",
                            columnGap: 10,
                            rowGap: 7,
                        }}
                    >
                        <Box>
                            <Typography id="title" variant="h1" sx={{fontSize: "clamp(2.75rem, 6.2vw, 5.25rem)", lineHeight: 1, letterSpacing: "-0.04em", textWrap: "balance"}}>
                                A metronome that follows your song
                            </Typography>
                            <Typography sx={{fontSize: {xs: "1.125rem", md: "1.25rem"}, lineHeight: 1.5, color: "#F6DCD9", mt: 3, mb: 4, maxWidth: 520, textWrap: "pretty"}}>
                                Songs change tempo, and most metronomes don’t. Give every section its own tempo and time signature, and the click changes where the music does.
                            </Typography>
                            <Stores/>
                        </Box>
                        <DemoControls demo={demo}/>
                    </Box>

                    <DemoStrip demo={demo}/>
                </Box>

                <Box component="section" aria-labelledby="songs" sx={{...container, pt: {xs: 10, md: 16}}}>
                    <Typography id="songs" variant="h2" sx={sectionTitle}>From the first idea to the stage</Typography>
                    <Box
                        component="ol"
                        sx={{
                            listStyle: "none",
                            p: 0,
                            m: 0,
                            mt: {xs: 5, md: 8},
                            display: "grid",
                            gridTemplateColumns: {xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))"},
                            columnGap: {md: 5, lg: 9},
                            rowGap: 9,
                        }}
                    >
                        {steps.map(step => (
                            <Box component="li" key={step.screen} sx={{display: "flex", flexDirection: {xs: "column", sm: "row", md: "column"}, alignItems: {sm: "center", md: "stretch"}, gap: {xs: 4, sm: 6, md: 4}}}>
                                <Box sx={{maxWidth: {xs: 300, md: "none"}, width: "100%", flexShrink: 0}}>
                                    <Screen name={step.screen} alt={step.alt}/>
                                </Box>
                                <Box>
                                    <Typography variant="h3" sx={itemTitle}>{step.title}</Typography>
                                    <Typography sx={{...bodyText, mt: 1}}>{step.text}</Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </Box>

                <Box
                    component="section"
                    aria-labelledby="practice"
                    sx={{
                        ...container,
                        pt: {xs: 12, md: 20},
                        display: "grid",
                        gridTemplateColumns: {xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 1fr)"},
                        columnGap: {md: 8, lg: 12},
                        rowGap: 6,
                        alignItems: "center",
                    }}
                >
                    <Box>
                        <Typography id="practice" variant="h2" sx={sectionTitle}>A full metronome for practice, too</Typography>
                        <Box component="dl" sx={{m: 0, mt: {xs: 4, md: 5}, display: "grid", rowGap: 3.5}}>
                            {practice.map(item => (
                                <div key={item.title}>
                                    <Typography component="dt" sx={itemTitle}>{item.title}</Typography>
                                    <Typography component="dd" sx={{...bodyText, m: 0, mt: 0.5}}>{item.text}</Typography>
                                </div>
                            ))}
                        </Box>
                    </Box>
                    <Box sx={{display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: {xs: 2, sm: 3}, "& img": {borderWidth: {xs: 4, sm: 6}, borderRadius: {xs: "24px", sm: "38px"}}}}>
                        <Screen name="metronome" alt="The metronome at 104 BPM with an accented first beat and a muted third beat"/>
                        <Box sx={{mt: {xs: 5, sm: 9}}}>
                            <Screen name="polyrhythms" alt="A polyrhythm of 3 against 2, drawn as two circles with a rotating hand"/>
                        </Box>
                    </Box>
                </Box>

                <Box
                    component="section"
                    aria-labelledby="questions"
                    sx={{
                        ...container,
                        pt: {xs: 12, md: 20},
                        display: "grid",
                        gridTemplateColumns: {xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 2fr)"},
                        columnGap: 8,
                        rowGap: 4,
                    }}
                >
                    <Typography id="questions" variant="h2" sx={sectionTitle}>Questions</Typography>
                    <Box component="dl" sx={{m: 0, display: "grid", rowGap: 4, maxWidth: 640}}>
                        {questions.map(item => (
                            <div key={item.question}>
                                <Typography component="dt" sx={itemTitle}>{item.question}</Typography>
                                <Typography component="dd" sx={{...bodyText, m: 0, mt: 0.5}}>{item.answer}</Typography>
                            </div>
                        ))}
                    </Box>
                </Box>

                <Box component="section" aria-labelledby="get" sx={{...container, pt: {xs: 12, md: 20}, pb: {xs: 10, md: 14}}}>
                    <Typography id="get" variant="h2" sx={{...sectionTitle, mb: 4}}>Make a click for your next song</Typography>
                    <Stores/>
                </Box>
            </Box>

            <Box component="footer" sx={{...container, pb: 5, display: "flex", flexWrap: "wrap", columnGap: 4, rowGap: 1.5, "& a": {color: softText}}}>
                <Link href={sourceUrl} target="_blank" rel="noopener noreferrer" underline="hover">Source code</Link>
                <Link href="/click-track/privacy/" underline="hover">Privacy policy</Link>
                <Link href={`mailto:${contactEmail}`} underline="hover">{contactEmail}</Link>
            </Box>
        </>
    );
}
