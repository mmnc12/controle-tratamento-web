import { TypographyOptions } from "@mui/material/styles";

const typography: TypographyOptions = {
  fontFamily: [
    "Inter",
    "Roboto",
    "Arial",
    "sans-serif",
  ].join(","),

  h4: {
    fontWeight: 700,
  },

  h5: {
    fontWeight: 600,
  },

  h6: {
    fontWeight: 600,
  },

  button: {
    textTransform: "none",
    fontWeight: 600,
  },
};

export default typography;