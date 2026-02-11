import { createTheme, alpha, darken } from "@mui/material/styles";
import {
  grey,
  blue,
  blueGrey,
  indigo,
  red,
  common,
} from "@mui/material/colors";

declare module "@mui/material/styles" {
  interface Palette {
    dualGrey: Palette["primary"];
    customColor: {
      black900: string;
      black800: string;
      link: string;
      bannerBackground: string;
      annotation: string;
    };
    border: {
      main: string;
      dark: string;
      darker: string;
    };
  }

  interface PaletteOptions {
    dualGrey?: PaletteOptions["primary"];
    customColor?: {
      black900: string;
      black800: string;
      link: string;
      bannerBackground: string;
      annotation: string;
    };
    border?: {
      main?: string;
      dark?: string;
      darker?: string;
    };
  }

  interface TypeBackground {
    light: string;
    lighter: string;
  }
}

declare module "@mui/material/Chip" {
  interface ChipPropsVariantOverrides {
    custom: true;
  }
}

declare module "@mui/material/Alert" {
  interface AlertPropsVariantOverrides {
    customInfo: true;
  }
}

const colorBlack900 = "#111111";

export const COLOR_SCHEME_ATTRIBUTE = "data-radar360-maven-color-scheme";

export const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: COLOR_SCHEME_ATTRIBUTE,
  },
  palette: {
    dualGrey: {
      main: red[500],
      contrastText: "#fff",
    },
    primary: {
      main: blue[900],
    },
    background: {
      default: grey[100],
      light: grey[50],
      lighter: common.white,
      paper: grey[100],
    },
    text: {
      primary: grey[900],
      secondary: blue[900],
    },
    border: {
      main: grey[300],
      dark: grey[500],
      darker: grey[700],
    },
    customColor: {
      black900: "#111111",
      black800: "#2B2B2B",
      link: blue.A400, // #2979ff
      bannerBackground: "#ffffff",
      annotation: "#762BFF",
    },
  },
  colorSchemes: {
    dark: {
      palette: {
        primary: {
          main: blue[400],
        },
        text: {
          primary: grey[50],
          secondary: blueGrey[50],
        },
        background: {
          default: common.black,
          light: colorBlack900,
          lighter: grey[900],
          paper: grey[900],
        },
        border: {
          main: grey[800],
          dark: grey[700],
        },
        customColor: {
          black900: "#111111",
          black800: "#2B2B2B",
          link: blue[300],
          bannerBackground: "#121417",
          annotation: "#E1D0FF",
        },
      },
    },
  },
  typography: {
    fontFamily: `"Source Sans 3", sans-serif`,
    h1: { fontSize: "2rem", fontWeight: 600, lineHeight: 1.25 },
    h2: { fontSize: "1.75rem", fontWeight: 600, lineHeight: 1.2857 },
    h3: { fontSize: "1.5rem", fontWeight: 600, lineHeight: 1.3333 },
    h4: { fontSize: "1.375rem", fontWeight: 600, lineHeight: 1.3636 },
    h5: { fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.4 },
    h6: { fontSize: "1.125rem", fontWeight: 600, lineHeight: 1.4444 },
    subtitle1: { fontSize: "1rem", fontWeight: 400, lineHeight: 1.5 },
    subtitle2: { fontSize: "0.875rem", fontWeight: 400, lineHeight: 1.4286 },
    body1: { fontSize: "1rem", fontWeight: 400, lineHeight: 1.5 },
    body2: { fontSize: "0.875rem", fontWeight: 400, lineHeight: 1.4286 },
    caption: { fontSize: "0.875rem", fontWeight: 400, lineHeight: 1.2857 },
    overline: {
      fontSize: "0.75rem",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.05em",
    },
  },
  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          minWidth: "200px",
        },
      },
    },
    MuiListItem: {
      defaultProps: {
        disablePadding: true,
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: "40px",
        },
      },
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          transition: "none",
          textTransform: "none",
          fontWeight: 600,
          letterSpacing: ".02em",
        },
        contained: ({ ownerState, theme }) => ({
          backgroundColor: blue.A400,
          color: "#fff",
          boxShadow: "none",
          "&:hover": {
            backgroundColor: darken(blue.A400, 0.1),
            boxShadow: "none",
          },
        }),
        text: ({ ownerState, theme }) => ({
          color: theme.palette.customColor.link,
          fontWeight: 400,
          "&:hover": {
            backgroundColor: alpha(theme.palette.customColor.link, 0.03),
          },
        }),
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          textDecoration: "none",
          color: "var(--mui-palette-customColor-link)",
          "&:hover": {
            textDecoration: "underline",
          },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
        },
      },
    },
    MuiSvgIcon: {
      defaultProps: {
        fontSize: "small",
      },
      styleOverrides: {
        root: ({ ownerState }) => {
          switch (ownerState.fontSize) {
            case "small":
              return {
                fontSize: "16px",
              };
            case "medium":
              return {
                fontSize: "20px",
              };
            case "large":
              return {
                fontSize: "24px",
              };
            default:
              return {};
          }
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ ownerState, theme: muiTheme }) => ({
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: muiTheme.palette.border.dark,
            borderWidth: "1px",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: muiTheme.palette.border.darker,
            borderWidth: "1px",
          },
        }),
      },
    },
    MuiAlert: {
      variants: [
        {
          props: { variant: "customInfo", severity: "info" },
          style: {
            backgroundColor: blueGrey[50],
            color: grey[900],
            fontSize: ".75rem",
            padding: "0px 8px 0px 8px",
            "& .MuiAlert-icon": {
              fontSize: "16px",
              alignSelf: "center",
              marginRight: "4px",
            },
          },
        },
      ],
    },
    MuiChip: {
      styleOverrides: {
        icon: {
          marginRight: "-8px",
          paddingLeft: "4px",
          fontSize: "1.2rem",
        },
        root: {
          transition: "none",
          "&:hover": {
            transition: "none",
          },
          "&:active": {
            boxShadow: "none",
          },
        },
        outlined: ({ theme }) => ({
          borderColor: theme.vars.palette.border.main,
        }),
      },
      variants: [
        {
          props: { variant: "custom" },
          style: ({ theme }) => ({
            backgroundColor: theme.vars.palette.background.lighter,
            "&:hover": {
              backgroundColor: alpha(
                darken(theme.palette.background.lighter, 0.1),
                0.2
              ),
            },
          }),
        },
      ],
    },
  },
});

export default theme;
