import {  Avatar,  Box,  Button,  Card,  CardContent,  Stack,  Typography,} from "@mui/material";
import React from "react";
import image93 from "./image 9.png"; //3rd card

export const SummarySection = () => {
  return (
    <Card
      sx={{
        width: "80%",
        maxWidth: 400,
        mx: "auto",
        borderRadius: 2,
        boxShadow: 2,
        position: "absolute",
        top: "2625px",
        left: 1100,
        backgroundColor: "#f0f0f0",
        height: 420,
        overflow: "visible"
        
      }}
    >
      <CardContent>
        <Stack spacing={3} alignItems="center">
          <Avatar
            src={image93}
            alt="Profile Image"
            sx={{
              width: 224,
              height: 224,
              position: "absolute",
              top: -112, 
              left: "50%",
              transform: "translateX(-50%)",
              
            }}
          />

          <Box textAlign="center">
            <Typography
              variant="h1"
              sx={{
                fontFamily: "Kadwa-Bold, Helvetica",
                fontWeight: "bold",
                color: "black",
                fontSize: "64px",
                lineHeight: "normal",
                marginTop: 12,
                mb: 0,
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
                marginTop: 1
              }}
            >
              Industry
            </Typography>
          </Box>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#142c50",
              color: "white",
              fontFamily: "Kadwa-Bold, Helvetica",
              fontWeight: "bold",
              fontSize: "48px",
              borderRadius: "70px",
              width: 343,
              height: 70,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#0f1f3a",
              },
            }}
          >
            Connect
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};
