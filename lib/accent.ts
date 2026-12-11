export function accentCss(accent: {
  primary: string;
  primaryForeground: string;
}) {
  return `:root{
    --accent-primary:${accent.primary};
    --accent-primary-foreground:${accent.primaryForeground};
  }`;
}
