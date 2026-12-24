export const softText = "#D8C3C1";
export const glowText = "#F6DCD9";
export const glow = "radial-gradient(110% 95% at 50% 108%, #B3302A 0, #7A1F1B 34%, #3A100E 72%, #1E0808 100%)";

export const container = {maxWidth: 1200, mx: "auto", px: {xs: 3, md: 5}};
export const heroTitle = {fontSize: "clamp(2.75rem, 6.2vw, 5.25rem)", lineHeight: 1, letterSpacing: "-0.04em", textWrap: "balance"};
export const heroText = {fontSize: {xs: "1.125rem", md: "1.25rem"}, lineHeight: 1.5, color: glowText, textWrap: "pretty"};
export const sectionTitle = {fontSize: {xs: "2rem", md: "3rem"}, lineHeight: 1.1, textWrap: "balance"};
export const itemTitle = {fontSize: "1.375rem", lineHeight: 1.3, fontWeight: 600};
export const bodyText = {fontSize: "1.0625rem", lineHeight: 1.6, color: softText, textWrap: "pretty"};
export const focusRing = {outline: "3px solid #FFFFFF", outlineOffset: "3px"};
export const pillButton = {
    px: 3.5,
    py: 1.5,
    fontSize: "1.0625rem",
    borderRadius: 999,
    bgcolor: "#FFFFFF",
    color: "#3A0F0D",
    "&:hover": {bgcolor: glowText},
    "&.Mui-focusVisible": focusRing,
};
