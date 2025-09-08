import {
  CssBaseline,
  ThemeProvider as MuiThemeProvider,
  createTheme,
} from "@mui/material";
import React from "react";

const appTheme = createTheme({
  palette: {
    primary: {
      main: "#0c44b8",
    },
    secondary: {
      main: "#142c50",
    },
    error: {
      main: "#dc1b24",
    },
    warning: {
      main: "#f59e0b",
    },
    info: {
      main: "#3b82f6",
    },
    success: {
      main: "#10b981",
    },
    background: {
      default: "#ffffff",
      paper: "#f5fff3",
    },
    text: {
      primary: "#000000",
      secondary: "#6b7280",
    },
    grey: {
      50: "#f9fafb",
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      400: "#9ca3af",
      500: "#6b7280",
      600: "#4b5563",
      700: "#374151",
      800: "#1f2937",
      900: "#111827",
    },
    blue: {
      50: "#eff6ff",
      500: "#3b82f6",
    },
    custom: {
      darkBlue: "#030e27",
      lightBlue: "#f5fff3",
      mediumBlue: "#063088",
      navyBlue: "#042671",
      gradientStart: "#041b4b",
      gradientEnd: "#0943c0",
      borderBlue: "#28569c",
      textLight: "#f6fff4",
      textMedium: "#ffffffe6",
    },
  },
  typography: {
    fontFamily: "Roboto, Helvetica, Arial, sans-serif",
    h1: {
      fontSize: "64px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "normal",
    },
    h2: {
      fontSize: "75px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "normal",
    },
    h3: {
      fontSize: "64px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "normal",
    },
    h4: {
      fontSize: "48px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "normal",
    },
    h5: {
      fontSize: "40px",
      fontWeight: 600,
      letterSpacing: "0px",
      lineHeight: "20px",
    },
    h6: {
      fontSize: "36px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "36px",
    },
    subtitle1: {
      fontSize: "32px",
      fontWeight: 500,
      letterSpacing: "0px",
      lineHeight: "29px",
    },
    subtitle2: {
      fontSize: "28px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "36px",
    },
    body1: {
      fontSize: "24px",
      fontWeight: 300,
      letterSpacing: "0px",
      lineHeight: "20px",
    },
    body2: {
      fontSize: "20px",
      fontWeight: 300,
      letterSpacing: "0px",
      lineHeight: "20px",
    },
    caption: {
      fontSize: "14px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "20px",
    },
    overline: {
      fontSize: "32px",
      fontWeight: 400,
      letterSpacing: "0px",
      lineHeight: "32px",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...theme.typography.body1,
        }),
        head: ({ theme }) => ({
          ...theme.typography.subtitle1,
        }),
        body: ({ theme }) => ({
          ...theme.typography.body1,
        }),
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: ({ theme }) => ({
          ...theme.typography.h3,
        }),
        secondary: ({ theme }) => ({
          ...theme.typography.body1,
        }),
      },
    },
  },
});

export const ThemeProvider = ({ children }) => {
  return (
    <MuiThemeProvider theme={appTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};
