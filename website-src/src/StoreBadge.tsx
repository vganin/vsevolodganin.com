import React from "react";
import {Box} from "@mui/material";

export const googlePlayUrl = "https://play.google.com/store/apps/details?id=com.vsevolodganin.clicktrack&utm_source=vsevolodganin.com";
export const appStoreUrl = "https://apps.apple.com/app/id6840671907";

export function StoreBadge(props: { href: string; src: string; alt: string; height?: number }) {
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
            <Box component="img" src={props.src} alt={props.alt} sx={{height: props.height ?? 44, width: "auto", display: "block"}}/>
        </Box>
    );
}
