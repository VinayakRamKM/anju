import {  Avatar,  Box,  Button,  Card,  CardContent,  Typography,} from "@mui/material";
import React from "react";
import image92 from "./image 9.png";  //1st card


export const EntrepreneurOverviewSection = () => {
  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Card
        sx={{
          width: "100%",
          maxWidth: 400,
          height: 550,
          position: "relative",
          borderRadius: 5,
          boxShadow: "none",
          backgroundColor: "transparent",
          top: -670,
          left: 0,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: "100%",
            height: 521,
            top: 126,
            left: 0,
            backgroundColor: "#f0f0f0",
            borderRadius: 2,
          }}
        />

        <Avatar
          sx={{
            width: 210,
            height: 210,
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            marginLeft: "8px",
          }}
          src={image92}
          alt="Profile"
        />

        <CardContent sx={{ position: "relative", padding: 0 }}>
          <Box
            sx={{
              position: "absolute",
              width: 214,
              height: 156,
              top: 268,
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
              top: 425,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            <Button
              variant="contained"
              sx={{
                width: 343,
                height: 70,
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
                  textTransform: "none",
                  letterSpacing: 0,
                  lineHeight: "normal",
                }}
              >
                Connect
              </Typography>
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
