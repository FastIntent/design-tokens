/**
 * 💎 FASTITENT DESIGN TOKENS (Single Source of Truth)
 *
 * Este archivo centraliza los valores atómicos de la marca.
 * ¡Cualquier cambio aquí se refleja en todo el ecosistema!
 */
declare const colors: {
    primary: {
        base: string;
        hover: string;
        text: string;
    };
    secondary: {
        base: string;
        hover: string;
        text: string;
    };
    danger: {
        base: string;
        hover: string;
    };
    background: {
        light: string;
        dark: string;
        subtle: string;
    };
    text: {
        heading: string;
        body: string;
        inverse: string;
    };
    accents: {
        orange: string;
        blue: string;
        pink: string;
    };
};
declare const spacing: {
    none: string;
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    "2xl": string;
};
declare const radii: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
};
declare const typography: {
    fonts: {
        sans: string;
        mono: string;
    };
    sizes: {
        xs: string;
        sm: string;
        base: string;
        lg: string;
        xl: string;
        "2xl": string;
        "3xl": string;
        "4xl": string;
    };
    weights: {
        light: number;
        normal: number;
        medium: number;
        bold: number;
        black: number;
    };
};

export { colors, radii, spacing, typography };
