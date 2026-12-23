import React from "react";
import Head from 'next/head';
import {Box, GlobalStyles, Link, Tooltip, Typography} from "@mui/material";

const pageUrl = "https://vsevolodganin.com/click-track/privacy/";
const pageTitle = "Click Track Privacy Policy";
const pageDescription = "What the Click Track metronome app for Android and iOS keeps on your device, what its crash reports contain, and how long they are kept.";
const contactEmail = "contact@vsevolodganin.com";
const effectiveDate = {iso: "2026-12-23", text: "December 23, 2026"};

const stripHeight = 40;

type Section = { id: string; title: string; content: React.ReactNode };

const external = (href: string, text: string) => (
    <Link href={href} target="_blank" rel="noopener noreferrer">{text}</Link>
);

const email = <Link href={`mailto:${contactEmail}`}>{contactEmail}</Link>;

const sections: Section[] = [
    {
        id: "on-your-device",
        title: "What stays on your device",
        content: (
            <>
                <p>
                    Your click tracks, settings and sounds are stored on your phone or tablet. The app doesn’t upload them, and you don’t need an account to use it.
                </p>
                <p>
                    When you add your own sounds, the app opens only the audio files you pick. Tracks you export are saved on your device, and they go somewhere else only if
                    you share them.
                </p>
                <p>
                    If you back up your device with Google or Apple, the backup may include the app’s data. Their privacy policies apply to it.
                </p>
            </>
        ),
    },
    {
        id: "what-the-app-sends",
        title: "What the app sends",
        content: (
            <>
                <p>
                    The app uses Firebase Crashlytics, a Google service, to report problems. It sends a report after a crash, or when something fails inside the app, such as an
                    export. It also sends a short, technical note when you start using the app, so that crashes can be compared with normal use. This happens automatically.
                </p>
                <dl>
                    <div>
                        <dt>The error</dt>
                        <dd>What failed, where in the app’s code, and what the app was doing at that moment.</dd>
                    </div>
                    <div>
                        <dt>Your device</dt>
                        <dd>Its model, system version and app version, its condition, such as free memory, the type of network connection, and whether it’s rooted or jailbroken.</dd>
                    </div>
                    <div>
                        <dt>Time</dt>
                        <dd>When the error happened, and when you started or stopped using the app.</dd>
                    </div>
                    <div>
                        <dt>Random identifiers</dt>
                        <dd>Generated for this installation of the app and for each session. They show how many devices a problem affects, not who you are.</dd>
                    </div>
                    <div>
                        <dt>File addresses</dt>
                        <dd>If a sound or an export fails, the report may include the file’s address, which can contain its name. The audio itself is never sent.</dd>
                    </div>
                </dl>
                <p>
                    As with any internet connection, Google’s servers also see your IP address when they receive this data.
                </p>
                <p>
                    The developer uses this data only to find and fix problems. The app has no ads and doesn’t track you across other apps or websites. It doesn’t ask for your
                    name, contacts, location or microphone.
                </p>
            </>
        ),
    },
    {
        id: "who-handles-it",
        title: "Who handles the data",
        content: (
            <>
                <p>
                    Google stores and processes the reports for the developer of Click Track. Its {external("https://firebase.google.com/terms/data-processing-terms", "Firebase data processing terms")} require
                    it to protect the data at least as well as this policy describes. The data is encrypted on its way to Google and while it’s stored there. Google may process
                    it in any country where it has facilities.
                </p>
                <p>
                    The data isn’t sold, and it isn’t shared with anyone else unless the law requires it. Google explains more
                    in {external("https://firebase.google.com/support/privacy", "Privacy and Security in Firebase")}.
                </p>
            </>
        ),
    },
    {
        id: "app-stores",
        title: "App stores",
        content: (
            <p>
                Google Play and the App Store collect data under their own privacy policies. They may give the developer statistics, such as the number of installs and crashes,
                that don’t identify you. On Android, the app sometimes asks Google Play to show its rating window. What you enter there goes to Google Play, and reviews are public.
            </p>
        ),
    },
    {
        id: "how-long",
        title: "How long it’s kept",
        content: (
            <>
                <p>
                    Firebase keeps crash and error reports, with the identifiers in them, for 90 days. Then it starts removing them from its live and backup systems.
                </p>
                <p>
                    Data on your device stays until you delete it or uninstall the app. Exported audio files stay after you uninstall the app on Android. On an iPhone or iPad
                    they are in the app’s own folder, so copy the ones you want to keep before you uninstall it.
                </p>
            </>
        ),
    },
    {
        id: "your-choices",
        title: "Your choices and deletion",
        content: (
            <>
                <p>
                    To stop the reports, uninstall the app. There is no switch for them in the app. Uninstalling also discards the random installation identifier, and a new
                    installation gets a new one.
                </p>
                <p>
                    To ask for a copy of your data or for its deletion, write to {email}. Include your device model, the app version and roughly when the problem happened.
                    Reports contain no name or account, so it may not be possible to tell which ones are yours. In that case they are still removed on the schedule above.
                </p>
                <p>
                    Depending on where you live, the law may give you more rights, such as objecting to the use of your data or complaining to a data protection authority.
                </p>
            </>
        ),
    },
    {
        id: "children",
        title: "Children",
        content: (
            <p>
                Click Track isn’t directed at children under 13, and the developer doesn’t knowingly collect their personal information. If you think a child has sent some,
                for example by email, write to the address below and it will be deleted.
            </p>
        ),
    },
    {
        id: "changes-and-contact",
        title: "Changes and contact",
        content: (
            <>
                <p>
                    When this policy changes, the new version appears on this page with a new date.
                </p>
                <p>
                    For any question about privacy in Click Track, write to the developer at {email}. Your address and message are used only to answer you, and you can ask for
                    them to be deleted.
                </p>
            </>
        ),
    },
];

function textLength(node: React.ReactNode): number {
    if (typeof node === "string") return node.length;
    if (Array.isArray(node)) return node.reduce((sum, child) => sum + textLength(child), 0);
    if (React.isValidElement<React.PropsWithChildren>(node)) return textLength(node.props.children);
    return 0;
}

const sectionLengths = sections.map(section => textLength(section.content));
const longestSection = Math.max(...sectionLengths);

function useReadingProgress() {
    const sectionRefs = React.useRef<(HTMLElement | null)[]>([]);
    const fillRefs = React.useRef<(HTMLElement | null)[]>([]);

    React.useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const viewport = window.innerHeight;
            const scrollable = document.documentElement.scrollHeight - viewport;
            const scrolled = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 1;
            const readingLine = scrolled * viewport;

            sectionRefs.current.forEach((section, index) => {
                const fill = fillRefs.current[index];
                if (!section || !fill) return;
                const {top, height} = section.getBoundingClientRect();
                const progress = scrolled === 1 ? 1 : Math.min(Math.max((readingLine - top) / height, 0), 1);
                fill.style.transform = `scaleX(${progress})`;
            });
        };
        const schedule = () => {
            frame ||= requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", schedule, {passive: true});
        window.addEventListener("resize", schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, []);

    return {sectionRefs, fillRefs};
}

/** The table of contents, drawn like a click track in the app: one cue per section, which fills up as you read. */
function SectionStrip(props: { fillRefs: React.RefObject<(HTMLElement | null)[]> }) {
    return (
        <Box
            component="nav"
            aria-label="Sections"
            sx={{
                position: "sticky",
                top: 0,
                zIndex: 1,
                mx: -3,
                px: 3,
                py: 1.5,
                display: "flex",
                gap: "4px",
                bgcolor: "background.default",
            }}
        >
            {sections.map((section, index) => (
                <Tooltip key={section.id} title={section.title}>
                    <Box
                        component="a"
                        href={`#${section.id}`}
                        aria-label={section.title}
                        sx={{
                            flex: `${sectionLengths[index]} 1 0`,
                            minWidth: 24,
                            height: stripHeight,
                            position: "relative",
                            overflow: "hidden",
                            borderRadius: "6px",
                            bgcolor: "rgba(255, 255, 255, 0.08)",
                            "&:hover": {bgcolor: "rgba(255, 255, 255, 0.16)"},
                            "&:focus-visible": {outline: "2px solid", outlineColor: "text.primary", outlineOffset: "2px"},
                        }}
                    >
                        <Box
                            aria-hidden
                            sx={{
                                position: "absolute",
                                inset: "auto 0 0",
                                height: `${35 + 65 * sectionLengths[index] / longestSection}%`,
                                bgcolor: "rgba(226, 100, 94, 0.3)",
                            }}
                        >
                            <Box
                                ref={(element: HTMLElement | null) => {
                                    props.fillRefs.current[index] = element;
                                }}
                                sx={{height: "100%", bgcolor: "primary.main", transform: "scaleX(0)", transformOrigin: "left"}}
                            />
                        </Box>
                    </Box>
                </Tooltip>
            ))}
        </Box>
    );
}

export default function Privacy() {
    const {sectionRefs, fillRefs} = useReadingProgress();

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDescription}/>
                <link rel="canonical" href={pageUrl}/>
                <meta property="og:type" content="website"/>
                <meta property="og:url" content={pageUrl}/>
                <meta property="og:title" content={pageTitle}/>
                <meta property="og:description" content={pageDescription}/>
            </Head>

            {/* The glow scrolls away with the header, so that the sticky strip doesn't cut a rectangle out of it. */}
            <GlobalStyles styles={{body: {backgroundAttachment: "scroll", backgroundSize: "100% 100vh", backgroundRepeat: "no-repeat"}}}/>

            <Box component="main" sx={{maxWidth: 688, mx: "auto", px: 3, pt: {xs: 6, sm: 10}, pb: {xs: 10, sm: 16}}}>
                <Box component="header" sx={{mb: {xs: 4, sm: 5}}}>
                    <Box component="img" src="/click-track-icon.svg" alt="" width={88} height={88} sx={{display: "block", ml: "-2px", mb: 3}}/>
                    <Typography variant="h1" sx={{fontSize: {xs: "2.5rem", sm: "3.5rem"}, lineHeight: 1.05, textWrap: "balance"}}>
                        {pageTitle}
                    </Typography>
                    <Typography sx={{fontSize: {xs: "1.1875rem", sm: "1.375rem"}, lineHeight: 1.5, mt: 3, textWrap: "pretty"}}>
                        Your click tracks, settings and sounds stay on your device. The app sends Google technical data about crashes, errors and app sessions, which is used
                        only to fix problems. There are no accounts and no ads.
                    </Typography>
                    <Typography sx={{mt: 2, color: "text.secondary"}}>
                        For the Android and iOS apps, effective <time dateTime={effectiveDate.iso}>{effectiveDate.text}</time>
                    </Typography>
                </Box>

                <SectionStrip fillRefs={fillRefs}/>

                {sections.map((section, index) => (
                    <Box
                        key={section.id}
                        ref={(element: HTMLElement | null) => {
                            sectionRefs.current[index] = element;
                        }}
                        component="section"
                        id={section.id}
                        aria-labelledby={`${section.id}-heading`}
                        sx={{
                            pt: {xs: 5, sm: 7},
                            scrollMarginTop: `${stripHeight}px`,
                            fontSize: "1.0625rem",
                            lineHeight: 1.65,
                            color: "#C9C9D0",
                            "& p": {m: 0, textWrap: "pretty"},
                            "& p + p, & dl + p": {mt: 2},
                            "& a": {overflowWrap: "anywhere"},
                            "& dl": {my: 3},
                            "& dl > div": {
                                display: "grid",
                                gridTemplateColumns: {xs: "1fr", sm: "176px 1fr"},
                                columnGap: 3,
                                rowGap: 0.5,
                                py: 2,
                                borderTop: "1px solid",
                                borderColor: "divider",
                            },
                            "& dl > div:last-of-type": {borderBottom: "1px solid", borderBottomColor: "divider"},
                            "& dt": {color: "text.primary", fontWeight: 600},
                            "& dd": {m: 0},
                        }}
                    >
                        <Typography
                            id={`${section.id}-heading`}
                            variant="h2"
                            sx={{fontSize: {xs: "1.5rem", sm: "1.75rem"}, lineHeight: 1.25, color: "text.primary", mb: 2}}
                        >
                            {section.title}
                        </Typography>
                        {section.content}
                    </Box>
                ))}
            </Box>
        </>
    );
}
