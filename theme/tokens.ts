// Bone & Sea palette — from voce-tokens.css
export const colors = {
  paper: '#F1EDE4',
  paper2: '#E5E0D4',
  surface: '#FAF6ED',
  surface2: '#F4EFE3',

  ink: '#1E2724',
  ink2: '#3C4744',
  muted: '#87877E',
  muted2: '#B2B1A6',

  // Sea = primary action (oklch 0.56 0.06 230 ≈ desaturated teal-blue)
  clay: '#3B6E8A',
  claySoft: '#DDE9F0',
  clayDeep: '#2A5068',

  // Sand = active voice (oklch 0.74 0.07 80 ≈ warm amber-sand)
  sage: '#C4A96A',
  sageSoft: '#F2EBD9',
  sageDeep: '#8C7340',

  line: 'rgba(30, 39, 36, 0.08)',
  lineStrong: 'rgba(30, 39, 36, 0.14)',

  white: '#FFFFFF',
};

export const radii = {
  sm: 12,
  md: 20,
  lg: 28,
  xl: 36,
  pill: 9999,
};

export const shadows = {
  e1: {
    shadowColor: '#1E2724',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  e2: {
    shadowColor: '#1E2724',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
};

export const typography = {
  display: {
    fontFamily: 'Geist_600SemiBold',
    letterSpacing: -0.6,
  },
  ui: {
    fontFamily: 'Geist_500Medium',
  },
  uiBold: {
    fontFamily: 'Geist_600SemiBold',
  },
};
