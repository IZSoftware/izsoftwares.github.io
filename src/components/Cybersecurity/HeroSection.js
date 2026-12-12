import React, { useEffect, useRef, useState } from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

/* Navbar clearance: the hero adds its own top space. Adjust if the navbar changes. */
const NAVBAR_HEIGHT = { xs: 64, md: 114 }; // px
const GAP_BELOW_NAVBAR = { xs: 40, md: 64 }; // px

/* Image: put hero-cybersecurity.jpg in /public. Or pass hero.image to use any other picture. */
const DEFAULT_IMAGE = '/hero-cybersecurity.jpg';
const FALLBACK_IMAGE = '/Security-breach-alert-displayed-computer-monitor-working.jpg';

const reducedMotion = '@media (prefers-reduced-motion: reduce)';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const spin = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`;
const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-8px); }
`;

const reveal = (delayMs = 0) => ({
  animation: `${fadeUp} 0.75s cubic-bezier(0.2, 0.7, 0.2, 1) ${delayMs}ms both`,
  [reducedMotion]: { animation: 'none' },
});

/* Slowly rotating concentric ring */
const ring = (inset, { dashed = false, seconds = 60, reverse = false } = {}) => ({
  position: 'absolute',
  inset,
  borderRadius: '50%',
  border: `1px ${dashed ? 'dashed' : 'solid'} rgba(125, 211, 252, ${dashed ? 0.35 : 0.18})`,
  animation: `${spin} ${seconds}s linear infinite ${reverse ? 'reverse' : ''}`,
  [reducedMotion]: { animation: 'none' },
});

/* HUD corner bracket around the image frame */
const BRACKET = '2px solid rgba(125, 211, 252, 0.9)';
const bracket = (pos) => ({
  position: 'absolute',
  width: 22,
  height: 22,
  pointerEvents: 'none',
  ...pos,
});
const corners = [
  bracket({ top: -10, left: -10, borderTop: BRACKET, borderLeft: BRACKET, borderTopLeftRadius: 10 }),
  bracket({ top: -10, right: -10, borderTop: BRACKET, borderRight: BRACKET, borderTopRightRadius: 10 }),
  bracket({ bottom: -10, left: -10, borderBottom: BRACKET, borderLeft: BRACKET, borderBottomLeftRadius: 10 }),
  bracket({ bottom: -10, right: -10, borderBottom: BRACKET, borderRight: BRACKET, borderBottomRightRadius: 10 }),
];

/* Floating glass status chip (decorative) */
function Chip({ label, delay = 0, sx }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        zIndex: 4,
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        px: { xs: 1.5, md: 2 },
        py: { xs: 0.75, md: 1 },
        borderRadius: '999px',
        fontSize: { xs: '0.72rem', md: '0.82rem' },
        fontWeight: 600,
        whiteSpace: 'nowrap',
        color: 'rgba(255, 255, 255, 0.95)',
        background: 'rgba(0, 30, 70, 0.6)',
        border: '1px solid rgba(125, 211, 252, 0.4)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        boxShadow: '0 12px 30px rgba(0, 10, 30, 0.4)',
        animation: `${float} 5s ease-in-out ${delay}s infinite`,
        [reducedMotion]: { animation: 'none' },
        '&::before': {
          content: '""',
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#7dd3fc',
          boxShadow: '0 0 10px 2px rgba(125, 211, 252, 0.8)',
        },
        ...sx,
      }}
    >
      {label}
    </Box>
  );
}

/* Small circuit-trace vector for the corners */
function Traces({ sx }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        zIndex: -1,
        width: 360,
        height: 200,
        pointerEvents: 'none',
        display: { xs: 'none', md: 'block' },
        ...sx,
      }}
    >
      <svg width="360" height="200" viewBox="0 0 360 200" fill="none" stroke="rgba(125,211,252,0.22)" strokeWidth="1.5">
        <path d="M0 160H90L130 120H230" />
        <path d="M0 120H50L90 80H160" />
        <path d="M40 200V170L70 140H180" />
        <g fill="rgba(125,211,252,0.35)" stroke="none">
          <circle cx="234" cy="120" r="4" />
          <circle cx="164" cy="80" r="4" />
          <circle cx="184" cy="140" r="4" />
        </g>
      </svg>
    </Box>
  );
}

const ArrowIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function HeroSection({ hero }) {
  const navigate = useNavigate();
  const handleGetStartedClick = () => navigate('/contact-us');

  /* Image: the frame adapts to the picture's own proportions, so nothing is ever cropped */
  const [failed, setFailed] = useState(false);
  const [ratio, setRatio] = useState(1.5); // width / height, updated once the image loads
  const imgRef = useRef(null);
  const src = failed ? FALLBACK_IMAGE : hero.image || DEFAULT_IMAGE;

  const syncRatio = (el) => {
    if (el && el.naturalWidth && el.naturalHeight) setRatio(el.naturalWidth / el.naturalHeight);
  };
  useEffect(() => syncRatio(imgRef.current), [src]);

  /* Accent colour on the last third of the title */
  const words = String(hero.title || '').trim().split(/\s+/);
  const accentCount = words.length > 2 ? Math.ceil(words.length / 3) : 0;
  const head = words.slice(0, words.length - accentCount).join(' ');
  const tail = words.slice(words.length - accentCount).join(' ');

  return (
    /* Full-width background */
    <Box
      component="section"
      aria-labelledby="cybersecurity-hero-title"
      sx={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        width: '100%',
        color: '#ffffff',
        pt: {
          xs: `${NAVBAR_HEIGHT.xs + GAP_BELOW_NAVBAR.xs}px`,
          md: `${NAVBAR_HEIGHT.md + GAP_BELOW_NAVBAR.md}px`,
        },
        pb: { xs: 7, md: 10 },
        background: [
          'radial-gradient(45% 60% at 78% 50%, rgba(56, 189, 248, 0.25) 0%, rgba(56, 189, 248, 0) 70%)',
          'radial-gradient(55% 70% at 0% 100%, rgba(21, 87, 160, 0.60) 0%, rgba(21, 87, 160, 0) 70%)',
          'linear-gradient(135deg, #004d99 0%, #002d5c 55%, #001a3a 100%)',
        ].join(', '),
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 90% at 60% 50%, #000 0%, transparent 80%)',
          maskImage: 'radial-gradient(ellipse 85% 90% at 60% 50%, #000 0%, transparent 80%)',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '1px',
          zIndex: -1,
          background: 'linear-gradient(90deg, transparent 0%, rgba(125, 211, 252, 0.7) 50%, transparent 100%)',
        },
      }}
    >
      {/* ---------- Background vectors: subtle, low opacity, decorative ---------- */}
      <Traces sx={{ left: 0, bottom: 0 }} />
      <Traces sx={{ right: 0, top: 0, transform: 'rotate(180deg)' }} />
      <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <svg width="100%" height="100%" fill="none">
          <defs>
            <g id="hero-plus" stroke="rgba(125,211,252,0.4)" strokeWidth="1.5" strokeLinecap="round">
              <path d="M-6 0H6M0 -6V6" />
            </g>
            <pattern id="hero-dots" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="rgba(125,211,252,0.35)" />
            </pattern>
          </defs>
          <use href="#hero-plus" x="6%" y="22%" />
          <use href="#hero-plus" x="46%" y="12%" />
          <use href="#hero-plus" x="93%" y="62%" />
          <use href="#hero-plus" x="68%" y="92%" />
          <use href="#hero-plus" x="30%" y="88%" />
          <circle cx="3%" cy="60%" r="3" fill="rgba(125,211,252,0.3)" />
          <circle cx="52%" cy="94%" r="3" fill="rgba(125,211,252,0.3)" />
          <circle cx="97%" cy="16%" r="3" fill="rgba(125,211,252,0.3)" />
          <rect x="8%" y="8%" width="84" height="56" fill="url(#hero-dots)" />
        </svg>
      </Box>

      <Container maxWidth={false} sx={{ px: { xs: 3, sm: 4, md: 0 } }}>
        {/* Content keeps the same width as the other sections */}
        <Box
          sx={{
            width: { xs: '100%', md: '91.6667%', lg: '79.1667%' },
            mx: 'auto',
            display: 'grid',
            alignItems: 'center',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.1fr) minmax(0, 0.9fr)' },
            columnGap: { md: 6, lg: 8 },
            rowGap: { xs: 6, sm: 7 },
          }}
        >
          {/* ---------------- Text ---------------- */}
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h1"
              component="h1"
              id="cybersecurity-hero-title"
              sx={{
                color: '#ffffff',
                fontWeight: 700,
                textAlign: 'left',
                lineHeight: 1.18,
                letterSpacing: '-0.02em',
                fontSize: 'clamp(1.75rem, 1.15rem + 2vw, 2.75rem)',
                textWrap: 'balance',
                mb: { xs: 2, md: 2.5 },
                ...reveal(0),
              }}
            >
              {head}{' '}
              {tail && (
                <Box component="span" sx={{ color: '#7dd3fc', font: 'inherit', letterSpacing: 'inherit' }}>
                  {tail}
                </Box>
              )}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: 'rgba(224, 231, 255, 0.92)',
                textAlign: 'left',
                lineHeight: 1.7,
                fontSize: { xs: '0.98rem', md: '1.02rem' },
                maxWidth: 520,
                mb: { xs: 3.5, md: 4 },
                ...reveal(120),
              }}
            >
              {hero.description}
            </Typography>

            <Box sx={reveal(240)}>
              <Button
                variant="contained"
                onClick={handleGetStartedClick}
                endIcon={ArrowIcon}
                sx={{
                  backgroundColor: '#ffffff',
                  color: '#004d99',
                  px: 3.5,
                  minHeight: 50,
                  fontWeight: 700,
                  textTransform: 'none',
                  borderRadius: '999px',
                  fontSize: '1rem',
                  boxShadow: '0 8px 22px rgba(0, 10, 30, 0.35)',
                  transition: 'background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
                  '& .MuiButton-endIcon': { transition: 'transform 0.2s ease', ml: 1 },
                  '&:hover': {
                    backgroundColor: '#e6f2ff',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 28px rgba(0, 10, 30, 0.45)',
                    '& .MuiButton-endIcon': { transform: 'translateX(4px)' },
                  },
                  '&:focus-visible': { outline: '3px solid #7dd3fc', outlineOffset: '3px' },
                  [reducedMotion]: {
                    transition: 'none',
                    '& .MuiButton-endIcon': { transition: 'none' },
                    '&:hover': { transform: 'none', '& .MuiButton-endIcon': { transform: 'none' } },
                  },
                }}
              >
                Get Started
              </Button>
            </Box>
          </Box>

          {/* ---------------- Radar + adaptive image frame ---------------- */}
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              maxWidth: { xs: 420, md: 540 },
              aspectRatio: '1 / 1',
              mx: 'auto',
              minWidth: 0,
              containerType: 'inline-size', // lets the frame size itself from the stage (cqw units)
              ...reveal(200),
            }}
          >
            <Box aria-hidden="true" sx={ring(0, { seconds: 90 })} />
            <Box aria-hidden="true" sx={ring('9%', { dashed: true, seconds: 70, reverse: true })} />
            <Box aria-hidden="true" sx={ring('18%', { seconds: 50 })} />

            <Box
              aria-hidden="true"
              sx={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background:
                  'conic-gradient(from 0deg, rgba(56,189,248,0) 0deg, rgba(56,189,248,0) 270deg, rgba(56,189,248,0.32) 358deg, rgba(125,211,252,0.7) 360deg)',
                WebkitMaskImage: 'radial-gradient(circle, transparent 28%, #000 29%)',
                maskImage: 'radial-gradient(circle, transparent 28%, #000 29%)',
                animation: `${spin} 7s linear infinite`,
                [reducedMotion]: { animation: 'none', display: 'none' },
              }}
            />

            {/* Frame: takes the exact proportions of the image (landscape, portrait or square) */}
            <Box sx={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Box
                sx={{
                  position: 'relative',
                  width: `min(84cqw, ${(74 * ratio).toFixed(2)}cqw)`,
                  p: '6px',
                  borderRadius: '22px',
                  background: 'rgba(125, 211, 252, 0.14)',
                  border: '1px solid rgba(125, 211, 252, 0.45)',
                  boxShadow: '0 0 40px rgba(56, 189, 248, 0.35), 0 28px 60px rgba(0, 10, 30, 0.5)',
                }}
              >
                <Box sx={{ borderRadius: '16px', overflow: 'hidden', lineHeight: 0, background: '#001a3a' }}>
                  <Box
                    component="img"
                    ref={imgRef}
                    src={src}
                    alt={hero.imageAlt || 'Cybersecurity protection'}
                    decoding="async"
                    onLoad={(e) => syncRatio(e.currentTarget)}
                    onError={() => setFailed(true)}
                    sx={{ display: 'block', width: '100%', height: 'auto' }}
                  />
                </Box>
                {corners.map((c, i) => (
                  <Box key={i} aria-hidden="true" sx={c} />
                ))}
              </Box>
            </Box>

            <Chip label="Firewall active" delay={0} sx={{ top: '4%', left: 0 }} />
            <Chip label="Threat blocked" delay={1.2} sx={{ top: '4%', right: 0 }} />
            <Chip label="Data encrypted" delay={2.4} sx={{ bottom: '4%', left: '14%' }} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}