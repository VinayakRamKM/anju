import Face from "@mui/icons-material/Face";
import { Box, Stack, Typography } from "@mui/material";
import React from "react";

export const DashboardSection = () => {
  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 4 }}>
        <Face
          sx={{
            fontSize: 32,
            color: "#3b82f6",
          }}
        />
        <Typography
          variant="subtitle2"
          sx={{
            fontFamily: "Inter-Bold, Helvetica",
            fontWeight: 700,
            color: "#1f2937",
            fontSize: "28px",
            lineHeight: "36px",
          }}
        >
          About Me
        </Typography>
      </Stack>

      <Box sx={{ maxWidth: "929px" }}>
        <Typography
          sx={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(102,102,102,1) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textFillColor: "transparent",
            fontFamily: "Inter-Medium, Helvetica",
            fontWeight: 500,
            fontSize: "24px",
            lineHeight: "33px",
            letterSpacing: 0,
          }}
        >
          Hello! I'm Rahul, a passionate entrepreneur dedicated to building
          solutions that address real-world problems through innovative
          technology. With over 10 years of experience in the tech industry,
          I've co-founded two successful startups, focusing on AI-driven SaaS
          platforms. My expertise lies in product development, strategic growth,
          and fostering collaborative team environments.
        </Typography>
      </Box>
    </Box>
  );
};
