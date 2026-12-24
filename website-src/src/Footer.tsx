import React from "react";
import {Box} from "@mui/material";
import {container, softText} from "./style";

export function Footer(props: React.PropsWithChildren) {
    return (
        <Box component="footer" sx={{...container, pb: 5, display: "flex", flexWrap: "wrap", columnGap: 4, rowGap: 1.5, color: softText, "& a": {color: softText}}}>
            {props.children}
        </Box>
    );
}
