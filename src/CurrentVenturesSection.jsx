import {  Avatar,  Box,  Button,  Card,  CardContent,  Typography,} from "@mui/material";
import React from "react";
import image53 from "./image 5.png";  ///2nd card

export const CurrentVenturesSection = () => {
  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Card
        sx={{
          width: 362,
          height: 415,
          margin: "0 auto",
          marginTop: 80,
          borderRadius: 4,
          boxShadow: 3,
          position: "relative",
          backgroundColor: "white",
          overflow: "visible",
        }}
      >
        <Box sx={{ position: "relative", height: "100%" }}>
          <Avatar
            src={image53}
            alt="Profile"
            sx={{
              width: 231,
              height: 231,
              position: "absolute",
              top: -125,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 2,
            }}
          />

          <CardContent
            sx={{
              pt: 10,
              pb: 3,
              px: 3,
              textAlign: "center",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ mt: 4 }}>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: "Kadwa-Bold, Helvetica",
                  fontWeight: "bold",
                  color: "black",
                  fontSize: "64px",
                  lineHeight: "normal",
                  letterSpacing: 0,
                  mb: 1,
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

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#142c50",
                color: "white",
                borderRadius: "35px",
                fontFamily: "Kadwa-Bold, Helvetica",
                fontWeight: "bold",
                fontSize: "48px",
                textTransform: "none",
                width: 325,
                height: 70,
                margin: "0 auto",
                marginBottom: 3,
                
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
