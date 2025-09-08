import {  Avatar,  Box,  Button,  Card,  CardContent,  Stack,  Typography,} from "@mui/material";
import React from "react";
import image92 from "./image 9.png"; //5th card

export const InvestorCardSection = () => {
  return (
    <Box
      sx={{ width: "100%", display: "flex", justifyContent: "center", py: 2 }}
    >
      <Card
        sx={{
          width: 400,
          height: 370,
          position: "relative",
          borderRadius: 2,
          boxShadow: 3,
          marginTop: -144,
          backgroundColor: "white",
          overflow: "visible",
        }}
      >
        <Box sx={{ position: "relative", height: "100%" }}>
          <Avatar
            src={image92}
            alt="Image"
            sx={{
              width: 224,
              height: 224,
              position: "absolute",
              top: -112,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 2,
            }}
          />

          <CardContent
            sx={{
              position: "absolute",
              top: -70,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              pt: 23,
              pb: 4,
            }}
          >
            <Stack spacing={0} alignItems="center" sx={{ mb: "auto" }}>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: "Kadwa-Bold, Helvetica",
                  fontWeight: "bold",
                  color: "black",
                  fontSize: "64px",
                  textAlign: "center",
                  lineHeight: "normal",
                  letterSpacing: 0,
                }}
              >
                Name
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Kadwa-Bold, Helvetica",
                  fontWeight: "bold",
                  color: "black",
                  fontSize: "48px",
                  textAlign: "center",
                  lineHeight: "normal",
                  letterSpacing: 0,
                }}
              >
                Industry
              </Typography>
            </Stack>

            <Button
              variant="contained"
              sx={{
                width: 343,
                height: 60,
                backgroundColor: "#142c50",
                borderRadius: "70px",
                fontFamily: "Kadwa-Bold, Helvetica",
                fontWeight: "bold",
                fontSize: "48px",
                color: "white",
                textTransform: "none",
                mb: 2,
                "&:hover": {
                  backgroundColor: "#0f1f3a",
                },
              }}
            >
              Connect
            </Button>
          </CardContent>
        </Box>
      </Card>
    </Box>
  );
};
