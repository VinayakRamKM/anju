import LinkedIn from "@mui/icons-material/LinkedIn";
import Twitter from "@mui/icons-material/Twitter";
import {  Box,  Button,  Divider,  Grid,  Link,  Stack,  TextField,  Typography,} from "@mui/material";
import React, { useState } from "react";

const footerLinks = [
  { left: "About", right: "Privacy Policy" },
  { left: "Careers", right: "Terms Of Service" },
  { left: "Press", right: "Cookie Policy" },
];

export const EntrepreneurListSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    address: "",
    note: "",
  });

  const handleInputChange = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
  };

  return (
    <Box
      sx={{
        width: "99%",
        marginTop: -88,
        background: "linear-gradient(135deg, #041b4b 0%, #0943c0 100%)",
        position: "relative",
        py: 4,
        px: 2,
      }}
    >
      <Box sx={{ maxWidth: 1800, mx: "auto", px: 2 }}>
        <Grid container spacing={4} sx={{ minHeight: "80vh" }}>
          <Grid item xs={12} md={6}>
            <Stack spacing={4} sx={{ pt: 8 }}>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: "Inter, Helvetica",
                  fontWeight: 300,
                  color: "white",
                  fontSize: "64px",
                  textAlign: "center",
                  letterSpacing: 0,
                  lineHeight: "20px",
                }}
              >
                CONTACT US
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Inter, Helvetica",
                  fontWeight: 500,
                  color: "white",
                  fontSize: "20px",
                  letterSpacing: 0,
                  lineHeight: "normal",
                  maxWidth: 412,
                  mt: 4,
                }}
              >
                Some fluff about please reach out to us and stuff
              </Typography>

              <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                <LinkedIn
                  sx={{
                    width: 58,
                    height: 58,
                    color: "white",
                    cursor: "pointer",
                  }}
                />
                <Twitter
                  sx={{
                    width: 48,
                    height: 48,
                    color: "white",
                    cursor: "pointer",
                    mt: 0.5,
                  }}
                />
              </Stack>
            </Stack>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: "#f5fff3",
                borderRadius: "48px",
                p: 4,
                maxWidth: 722,
                ml: 30,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Inter, Helvetica",
                  fontWeight: 600,
                  color: "#0c44b8",
                  fontSize: "40px",
                  textAlign: "center",
                  letterSpacing: 0,
                  lineHeight: "20px",
                  mb: 4,
                  whiteSpace: "nowrap",
                }}
              >
                GET IN TOUCH WITH US!
              </Typography>

              <Stack spacing={3}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography
                      sx={{
                        fontFamily: "Inter, Helvetica",
                        fontWeight: 300,
                        color: "black",
                        fontSize: "20px",
                        textAlign: "center",
                        letterSpacing: 0,
                        lineHeight: "20px",
                        mb: 1,
                      }}
                    >
                      Full name
                    </Typography>
                    <TextField
                      fullWidth
                      value={formData.fullName}
                      onChange={handleInputChange("fullName")}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          backgroundColor: "#d9d9d966",
                          borderRadius: "11px",
                          height: "57px",
                          "& fieldset": {
                            borderColor: "#28569c",
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography
                      sx={{
                        fontFamily: "Inter, Helvetica",
                        fontWeight: 300,
                        color: "black",
                        fontSize: "20px",
                        textAlign: "center",
                        letterSpacing: 0,
                        lineHeight: "20px",
                        mb: 1,
                      }}
                    >
                      Company
                    </Typography>
                    <TextField
                      fullWidth
                      value={formData.company}
                      onChange={handleInputChange("company")}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          backgroundColor: "#d9d9d966",
                          borderRadius: "11px",
                          height: "57px",
                          "& fieldset": {
                            borderColor: "#28569c",
                          },
                        },
                      }}
                    />
                  </Grid>
                </Grid>

                <Box>
                  <Typography
                    sx={{
                      fontFamily: "Inter, Helvetica",
                      fontWeight: 300,
                      color: "black",
                      fontSize: "20px",
                      textAlign: "center",
                      letterSpacing: 0,
                      lineHeight: "20px",
                      mb: 1,
                    }}
                  >
                    Email
                  </Typography>
                  <TextField
                    fullWidth
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange("email")}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "#d9d9d966",
                        borderRadius: "11px",
                        height: "57px",
                        "& fieldset": {
                          borderColor: "#28569c",
                        },
                      },
                    }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontFamily: "Inter, Helvetica",
                      fontWeight: 300,
                      color: "black",
                      fontSize: "20px",
                      textAlign: "center",
                      letterSpacing: 0,
                      lineHeight: "20px",
                      mb: 1,
                    }}
                  >
                    Address
                  </Typography>
                  <TextField
                    fullWidth
                    value={formData.address}
                    onChange={handleInputChange("address")}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "#d9d9d966",
                        borderRadius: "11px",
                        height: "57px",
                        "& fieldset": {
                          borderColor: "#28569c",
                        },
                      },
                    }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontFamily: "Inter, Helvetica",
                      fontWeight: 300,
                      color: "black",
                      fontSize: "20px",
                      textAlign: "center",
                      letterSpacing: 0,
                      lineHeight: "20px",
                      mb: 1,
                    }}
                  >
                    Note
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    value={formData.note}
                    onChange={handleInputChange("note")}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "#d9d9d966",
                        borderRadius: "11px",
                        "& fieldset": {
                          borderColor: "#28569c",
                        },
                      },
                    }}
                  />
                </Box>

                <Button
                  onClick={handleSubmit}
                  sx={{
                    backgroundColor: "#06235d",
                    borderRadius: "16px",
                    width: "179px",
                    height: "32px",
                    alignSelf: "flex-start",
                    "&:hover": {
                      backgroundColor: "#041b4b",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Inter, Helvetica",
                      fontWeight: 700,
                      color: "white",
                      fontSize: "14px",
                      textAlign: "center",
                      letterSpacing: 0,
                      lineHeight: "20px",
                    }}
                  >
                    SEND MESSAGE
                  </Typography>
                </Button>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        <Divider
          sx={{
            my: 6,
            borderColor: "white",
            borderWidth: 1,
            maxWidth: 1818,
            mx: "auto",
          }}
        />

        <Box component="footer" sx={{ mt: 4, width: "100%", maxWidth: "none", px: 2 }}>
          <Grid container alignItems="flex-start">
            <Grid item xs={12} md="auto">
              <Stack spacing={-5} sx={{ alignItems: "flex-start" }}>
                {footerLinks.map((linkPair, index) => (
                  <Link
                    key={`left-${index}`}
                    href="#"
                    sx={{
                      fontFamily: "Inter, Helvetica",
                      fontWeight: 300,
                      color: "#f6fff4",
                      fontSize: "28px",
                      letterSpacing: 0,
                      lineHeight: "80px",
                      textDecoration: "none",
                      "&:hover": {
                        textDecoration: "underline",
                      },
                    }}
                  >
                    {linkPair.left}
                  </Link>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md="auto" sx={{ ml: "auto" }}>
              <Stack spacing={-5} sx={{ alignItems: "flex-end" }}>
                {footerLinks.map((linkPair, index) => (
                  <Link
                    key={`right-${index}`}
                    href="#"
                    sx={{
                      fontFamily: "Inter, Helvetica",
                      fontWeight: 300,
                      color: "#f6fff4",
                      fontSize: "28px",
                      letterSpacing: 0,
                      lineHeight: "80px",
                      textDecoration: "none",
                      "&:hover": {
                        textDecoration: "underline",
                      },
                    }}
                  >
                    {linkPair.right}
                  </Link>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
};
