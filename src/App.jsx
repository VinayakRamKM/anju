import ContactMail from "@mui/icons-material/ContactMail";
import Home from "@mui/icons-material/Home";
import Person from "@mui/icons-material/Person";
import { Avatar, Box, Button, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import { ContactUsSection } from "./ContactUsSection";
import { CurrentVenturesSection } from "./CurrentVenturesSection";
import { DashboardSection } from "./DashboardSection";
import { EntrepreneurListSection } from "./EntrepreneurListSection";
import { EntrepreneurOverviewSection } from "./EntrepreneurOverviewSection";
import { InvestorCardSection } from "./InvestorCardSection";
import { InvestorOverviewSection } from "./InvestorOverviewSection";
import { SummarySection } from "./SummarySection";
import { ThemeProvider } from "./ThemeProvider";
import { UserProfileSection } from "./UserProfileSection";
import doorkeyCopy1 from "./doorkey-copy-1.png";
import image5 from "./image 5.png";
import image22 from "./image 22.png";
import image18 from "./image-18.png";
import image21 from "./image 21.png";
import image23 from "./image 23.png";
import image9 from "./image 9.png";

const navigationItems = [
  { label: "Home", icon: <Home /> },
  { label: "About Us", icon: <Person /> },
  { label: "Contact", icon: <ContactMail /> },
];

const Frame = () => {
  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, rgba(4,27,75,1) 1%, rgba(9,67,192,1) 4%, rgba(4,27,75,0) 6%), linear-gradient(0deg, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 100%)",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box sx={{ width: "100%", maxWidth: "2055px", position: "relative" }}>
        {/* Navigation Header */}
        <Box
          sx={{
            width: "100%",
            height: "100px",
            backgroundColor: "#030e27",
            borderBottom: "1px solid transparent",
            borderImage:
              "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(102,102,102,1) 100%) 1",
            position: "relative",
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              position: "absolute",
              top: "2px",
              left: "25px",
              width: "100px",
              height: "100px",
            }}
          >
            <img
              src={doorkeyCopy1}
              alt="Doorkey copy"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Box>

          {/* Navigation Items */}
          <Stack
            direction="row"
            spacing={-20}
            sx={{
              position: "absolute",
              top: "38px",
              left: "48px",
            }}
          >
            {navigationItems.map((item, index) => (
              <Typography
                key={index}
                sx={{
                  width: "325px",
                  fontFamily: "Hanken_Grotesk-Light, Helvetica",
                  fontWeight: 300,
                  color: "#f6fff4",
                  fontSize: "24px",
                  textAlign: "center",
                  lineHeight: "20px",
                  cursor: "pointer",
                }}
              >
                {item.label}
              </Typography>
            ))}
          </Stack>

          {/* Welcome Message */}
          <Typography
            sx={{
              position: "absolute",
              top: "160px",
              left: "160px",
              fontFamily: "Inter-Bold, Helvetica",
              fontWeight: 700,
              color: "#ffffffe6",
              fontSize: "40px",
              textAlign: "center",
              lineHeight: "36px",
              whiteSpace: "nowrap",
            }}
          >
            Welcome back, Rahul
          </Typography>

          {/* User Profile Info */}
          <Box
            sx={{
              position: "absolute",
              top: "140px",
              left: "1035px",
              width: "648px",
              height: "104px",
            }}
          >
            <Typography
              sx={{
                width: "648px",
                height: "60px",
                fontFamily: "Inter-Bold, Helvetica",
                fontWeight: 500,
                color: "#f5fff3",
                fontSize: "30px",
                textAlign: "center",
                lineHeight: "36px",
              }}
            >
              Rahul Sharma
            </Typography>
            <Avatar
              sx={{
                position: "absolute",
                top: "-5px",
                left: "148px",
                width: "75px",
                height: "75px",
              }}
              src={image5}
              alt="Profile"
            />
          </Box>

          <Typography
            sx={{
              position: "absolute",
              top: "175px",
              left: "1150px",
              width: "454px",
              height: "35px",
              fontFamily: "Inter-Bold, Helvetica",
              fontWeight: 10,
              color: "white",
              fontSize: "20px",
              textAlign: "center",
              lineHeight: "36px",
              whiteSpace: "nowrap",
            }}
          >
            rahulsharma@yahoo.com
          </Typography>
        </Box>

        {/* Sidebar */}
        <Box
          sx={{
            position: "absolute",
            top: "100px",
            left: 0,
            width: "125px",
            height: "4721px",
            backgroundColor: "#eff6ff",
          }}
        >
          <Stack spacing={4} sx={{ padding: "20px 0" }}>
            <Box
              sx={{
                width: "90px",
                height: "90px",
                margin: "53px 20px 0 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Home sx={{ fontSize: "60px", color: "#666" }} />
            </Box>
            <Box
              sx={{
                width: "85px",
                height: "85px",
                margin: "0 25px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Person sx={{ fontSize: "71px", color: "#666" }} />
            </Box>
            <Box
              sx={{
                width: "70px",
                height: "70px",
                margin: "0 32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ContactMail sx={{ fontSize: "70px", color: "#666" }} />
            </Box>
          </Stack>
        </Box>

        {/* Main Content Area */}
        <Box sx={{ marginLeft: "160px", paddingTop: "275px" }}>
          <Stack spacing={5}>
            <DashboardSection />
            <UserProfileSection />
            <ContactUsSection />

            {/* Activity Section */}
            <Box sx={{ padding: "20px 53px" }}>
              <Box
                sx={{
                  
                  width: "273px",
                  height: "36px",                                    
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 0 133px 0",
                }}
              >
                <Typography
                  sx={{
                    top: "1450px",
                    left: "178px",
                    position: "absolute",
                    fontFamily: "Inter-Regular, Helvetica",
                    fontWeight: 400,
                    color: "black",
                    fontSize: "24px",
                    backgroundColor: "#d9d9d9",  
                    padding: "4px 12px",         
                    borderRadius: "20px", 
                    whiteSpace: "nowrap",
                  }}
                >
                  Activity: This month
                </Typography>
              </Box>

              {/* Charts Row */}
              <Grid container spacing={2} sx={{ marginBottom: "415px" }}>
                <Grid item xs={4} >
                  <img
                    src={image22}
                    alt="Chart 1"
                    style={{
                      position: "absolute",
                      top: "1520px",   
                      left: "180px", 
                      width: "27%",
                      height: "auto",
                      objectFit: "cover",
                    }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <img
                    src={image18}
                    alt="Chart 2"
                    style={{
                      position: "absolute",
                      top: "1520px",   
                      left: "618px", 
                      width: "27%",
                      height: "auto",
                      objectFit: "cover",
                    }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <img
                    src={image21}
                    alt="Chart 3"
                    style={{
                      position: "absolute",
                      top: "1520px",   
                      left: "1050px", 
                      width: "28%",
                      height: "auto",
                      objectFit: "cover",
                    }}
                  />
                </Grid>
              </Grid>

              {/* Large Chart */}
              <img
                src={image23}
                alt="Large Chart"
                style={{ position: "absolute", top: "1800px", left: "170px" , width: "86%", height: "auto", objectFit: "cover" }}
              />
            </Box>

            <SummarySection />
            <CurrentVenturesSection />

            {/* Other entrepreneurs section */}
            <Box sx={{ padding: "20px 53px" }}>
              <Box sx={{ textAlign: "center", marginTop: "10px" }}>
                <Typography
                  sx={{
                    fontFamily: "Inter-Bold, Helvetica",
                    fontWeight: 700,
                    color: "#063088",
                    fontSize: "75px",
                    lineHeight: "normal",
                    marginBottom: "20px",
                    position: "absolute ",
                    top: "2400px",
                    left: "490px"
                    
                  }}
                >
                  Other entrepreneurs
                </Typography>
                <Box
                  sx={{
                    width: "768px",
                    height: "7px",
                    backgroundColor: "#063088",
                    margin: "0 auto",
                    marginTop: "-650px",
                  }}
                />
              </Box>
            </Box>

            <EntrepreneurOverviewSection />

            {/* Entrepreneur Profile Card */}  
            <Box
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                padding: "60px 0",
                 transform: "scale(0.6)", 
                 transformOrigin: "top left", //6th card
                
              }}
            >
              <Box
                sx={{
                  top: -810,
                  left: 1580,
                  width: "357px",
                  height: "457px",
                  position: "absolute",
                  
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: "185px",
                    left: 0,
                    width: "645px",
                    height: "630px",
                    backgroundColor: "#f0f0f0",
                    borderRadius: "8px",
                  }}
                />
                <Avatar
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: "160px",
                    width: "362px",
                    height: "362px",
                  }}
                  src={image9}
                  alt="Entrepreneur"
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: "397px",
                    left: "197px",
                    width: "214px",
                    height: "156px",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Kadwa-Bold, Helvetica",
                      fontWeight: 700,
                      color: "black",
                      fontSize: "100px",
                      textAlign: "center",
                      lineHeight: "normal",
                    }}
                  >
                    Name
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "Kadwa-Bold, Helvetica",
                      fontWeight: 700,
                      color: "black",
                      fontSize: "100px",
                      textAlign: "center",
                      lineHeight: "normal",
                      left: "-70px",
                      position: "absolute",
                    }}
                  >
                    Industry
                  </Typography>
                </Box>
                <Box
                  sx={{
                    position: "absolute",
                    top: "625px",
                    left: "75px",
                    width: "345px",
                    height: "158px",
                  }}
                >
                  <Button
                    variant="contained"
                    sx={{
                      width: "530px",
                      height: "100px",
                      backgroundColor: "#142c50",
                      borderRadius: "70px",
                      fontSize: "88px",
                      fontFamily: "Kadwa-Bold, Helvetica",
                      fontWeight: 700,
                      color: "white",
                      textTransform: "none",
                      marginTop: "44px",
                    }}
                  >
                    Connect
                  </Button>
                </Box>
              </Box>
            </Box>

            {/* Other Investors section */}
            <Box sx={{ padding: "20px 53px" }}>
              <Box sx={{ textAlign: "center", mt: -100}}>
                <Typography
                  sx={{
                    fontFamily: "Inter-Bold, Helvetica",
                    fontWeight: 700,
                    color: "#063088",
                    fontSize: "75px",
                    lineHeight: "normal",
                    marginBottom: 2,
                  }}
                >
                  Other Investors
                </Typography>
                <Box
                  sx={{
                    width: "617px",
                    height: "7px",
                    backgroundColor: "#063088",
                    margin: "0 auto",
                  }}
                />
              </Box>
            </Box>

            <InvestorOverviewSection />
            <InvestorCardSection />
          </Stack>
        </Box>

        <EntrepreneurListSection />
      </Box>
    </Box>
  );
};

export default () => (
  <ThemeProvider>
    <Frame />
  </ThemeProvider>
);
