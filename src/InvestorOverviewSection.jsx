import { Avatar, Box, Button, Card, Typography } from "@mui/material";
import React from "react";
import image from "./image 5.png"; //4th card

export const InvestorOverviewSection = () => {
  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Card
        sx={{
          width: "80%",
          maxWidth: 400,
          height: 547,
          position: "relative",
          borderRadius: 0,
          boxShadow: "none",
          marginTop: -8,
          backgroundColor: "transparent",
          top: -670,
          left: 0,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: "100%",
            height: 360,
            top: 126,
            left: 0,
            backgroundColor: "#f5f5f5",
            borderRadius: 0,
          }}
        />

        <Avatar
          src={image}
          alt="Profile Image"
          sx={{
            width: 224,
            height: 224,
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            marginLeft: "6px",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 214,
            height: 156,
            top: 228,
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Kadwa-Bold, Helvetica",
              fontWeight: "bold",
              color: "black",
              fontSize: "64px",
              lineHeight: "normal",
              letterSpacing: 0,
              marginBottom: 0,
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
              lineHeight: "normal",
              letterSpacing: 0,
            }}
          >
            Industry
          </Typography>
        </Box>

        <Box
          sx={{
            position: "absolute",
            width: 345,
            height: 78,
            top: 390,
            left: "55%",
            transform: "translateX(-50%)",
            marginLeft: "-21px",
          }}
        >
          <Button
            variant="contained"
            sx={{
              width: 343,
              height: 60,
              backgroundColor: "#142c50",
              borderRadius: "70px",
              "&:hover": {
                backgroundColor: "#0f1f3a",
              },
            }}
          >
            <Typography
              sx={{
                fontFamily: "Kadwa-Bold, Helvetica",
                fontWeight: "bold",
                color: "white",
                fontSize: "48px",
                textAlign: "center",
                letterSpacing: 0,
                lineHeight: "normal",
                textTransform: "none",
              }}
            >
              Connect
            </Typography>
          </Button>
        </Box>
      </Card>
    </Box>
  );
};
