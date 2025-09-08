import WorkHistory from "@mui/icons-material/WorkHistory";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import React from "react";

const experienceData = [
  {
    title: "Co-founder & CEO, Innovatech Solutions",
    dateRange: "2018 - Present",
    description:
      "Led the development and launch of an AI-powered analytics platform, securing Series A funding and growing the team from 3 to 50 employees.",
  },
  {
    title: "Product Lead, TechGen Inc.",
    dateRange: "2015 - 2018",
    description:
      "Managed the product lifecycle for a suite of enterprise software, significantly increasing user engagement and revenue.",
  },
];

export const ContactUsSection = () => {
  return (
    <Box sx={{ width: "90%", position: "relative" }}>
      <Stack spacing={4.75}>
        <Stack direction="row" spacing={1.25} alignItems="center">
          <WorkHistory
            sx={{
              fontSize: 32,
              color: "blue.500",
            }}
          />
          <Typography
            variant="h6"
            sx={{
              fontFamily: "Inter-Bold, Helvetica",
              fontWeight: 700,
              color: "grey.800",
              fontSize: "28px",
              lineHeight: "36px",
            }}
          >
            Experience
          </Typography>
        </Stack>

        <Stack spacing={2.75}>
          {experienceData.map((experience, index) => (
            <Card
              key={index}
              sx={{
                borderRadius: "50px",
                border: "3px solid #0c44b8",
                backgroundColor: "blue.50",
                boxShadow: "none",
              }}
            >
              <CardContent sx={{ p: "17px" }}>
                <Stack spacing={2}>
                  <Typography
                    sx={{
                      fontFamily: "Inter-SemiBold, Helvetica",
                      fontWeight: 600,
                      color: "#042671",
                      fontSize: "28px",
                      lineHeight: "30px",
                    }}
                  >
                    {experience.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "Inter-Regular, Helvetica",
                      fontWeight: 400,
                      color: "#0c44b8",
                      fontSize: "24px",
                      lineHeight: "34px",
                    }}
                  >
                    {experience.dateRange}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "Inter-Regular, Helvetica",
                      fontWeight: 400,
                      color: "grey.600",
                      fontSize: "24px",
                      lineHeight: "30px",
                    }}
                  >
                    {experience.description}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Stack>
    </Box>
  );
};
