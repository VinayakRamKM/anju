import Psychology from "@mui/icons-material/Psychology";
import { Box, Chip, Stack, Typography } from "@mui/material";
import React from "react";

export const UserProfileSection = () => {
  const skills = [
    "Artificial Intelligence",
    "SaaS Development",
    "Product Management",
    "Startup Growth",
    "Strategic Planning",
    "Team Leadership",
    "Sustainable Technology",
    "EdTech",
    "Venture Capital",
  ];

  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Stack spacing={3}>
        <Stack direction="row" alignItems="center" spacing={1.25}>
          <Psychology
            sx={{
              fontSize: 32,
              color: "#3b82f6",
            }}
          />
          <Typography
            sx={{
              fontFamily: "Inter-Bold, Helvetica",
              fontWeight: 700,
              color: "#1f2937",
              fontSize: 28,
              lineHeight: "36px",
            }}
          >
            Skills & Interests
          </Typography>
        </Stack>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {skills.map((skill, index) => (
            <Chip
              key={index}
              label={skill}
              sx={{
                backgroundColor: "#eff6ff",
                border: "1px solid #3b82f6",
                borderRadius: "17.5px",
                height: 35,
                "& .MuiChip-label": {
                  fontFamily: "Inter-Medium, Helvetica",
                  fontWeight: 500,
                  color: "#3b82f6",
                  fontSize: 24,
                  lineHeight: "21px",
                  paddingLeft: "15px",
                  paddingRight: "15px",
                },
              }}
            />
          ))}
        </Box>
      </Stack>
    </Box>
  );
};
