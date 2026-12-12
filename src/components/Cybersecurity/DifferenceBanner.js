import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { keyframes } from '@mui/material/styles';

const reducedMotion = '@media (prefers-reduced-motion: reduce)';

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`;

const ping = keyframes`
  0%   { transform: scale(1);   opacity: 0.7; }
  100% { transform: scale(3.4); opacity: 0; }
`;

// Gaps the scan "finds". Purely decorative.
const FINDINGS = [
  { cx: 288, cy: 118, color: '#fbbf24', delay: '0s' },
  { cx: 116, cy: 152, color: '#f87171', delay: '0.9s' },
  { cx: 152, cy: 292, color: '#fbbf24', delay: '1.8s' },
  { cx: 270, cy: 278, color: '#f87171', delay: '2.7s' },
];

/* A radar that sweeps an attack surface and flags what it finds: "we find vulnerabilities others miss" */
function ExposureRadar() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        width: '100%',
        maxWidth: { xs: 300, sm: 360, md: 400 },
        aspectRatio: '1 / 1',
        '& svg': { width: '100%', height: '100%', display: 'block', overflow: 'visible' },
        '& .sweep': {
          transformBox: 'view-box',
          transformOrigin: '200px 200px',
          animation: `${rotate} 9s linear infinite`,
        },
        '& .ping': {
          transformBox: 'fill-box',
          transformOrigin: 'center',
          animation: `${ping} 2.8s ease-out infinite`,
        },
        [reducedMotion]: {
          '& .sweep': { animation: 'none' },
          '& .ping': { animation: 'none', opacity: 0 },
        },
      }}
    >
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <defs>
          <radialGradient id="dbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="198" fill="url(#dbGlow)" />

        {/* Rings + crosshair */}
        {[60, 110, 160, 190].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="1" />
        ))}
        <line x1="200" y1="10" x2="200" y2="390" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <line x1="10" y1="200" x2="390" y2="200" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        {/* Rotating sweep: three stacked wedges give a fading trail behind the leading edge */}
        <g className="sweep">
          <path d="M200 200 L200 10 A190 190 0 0 1 334.4 65.6 Z" fill="rgba(56,189,248,0.06)" />
          <path d="M200 200 L249.2 16.5 A190 190 0 0 1 334.4 65.6 Z" fill="rgba(56,189,248,0.09)" />
          <path d="M200 200 L295 35.5 A190 190 0 0 1 334.4 65.6 Z" fill="rgba(56,189,248,0.14)" />
          <line x1="200" y1="200" x2="334.4" y2="65.6" stroke="#7dd3fc" strokeWidth="1.5" />
        </g>

        {/* Findings */}
        {FINDINGS.map((f) => (
          <g key={`${f.cx}-${f.cy}`}>
            <circle className="ping" cx={f.cx} cy={f.cy} r="5" fill={f.color} style={{ animationDelay: f.delay }} />
            <circle cx={f.cx} cy={f.cy} r="5" fill={f.color} />
          </g>
        ))}

        {/* Centre: the thing being protected */}
        <circle cx="200" cy="200" r="36" fill="#0b3d7a" stroke="rgba(125,211,252,0.7)" strokeWidth="1.5" />
        <g
          transform="translate(180 180) scale(1.6667)"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </g>
      </svg>
    </Box>
  );
}

export default function DifferenceBanner() {
  return (
    <Box
      component="section"
      aria-labelledby="difference-banner-title"
      sx={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        color: '#ffffff',
        py: { xs: 7, md: 9 },
        // Full-width band, a lighter blue than the sections around it so the page changes tone here
        background: [
          'radial-gradient(45% 75% at 85% 50%, rgba(56, 189, 248, 0.26) 0%, rgba(56, 189, 248, 0) 70%)',
          'linear-gradient(120deg, #1a63b8 0%, #1557a0 40%, #0b3d7a 100%)',
        ].join(', '),
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          WebkitMaskImage: 'radial-gradient(ellipse at 80% 50%, #000 0%, transparent 70%)',
          maskImage: 'radial-gradient(ellipse at 80% 50%, #000 0%, transparent 70%)',
        },
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 3, sm: 4, md: 0 } }}>
        <Box
          sx={{
            width: { xs: '100%', md: '79.1667%' }, // same alignment as the Services section
            mx: 'auto',
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.15fr) minmax(0, 0.85fr)' },
            columnGap: 8,
            rowGap: 5,
            alignItems: 'center',
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 1.75,
                py: 0.75,
                mb: 3,
                borderRadius: '999px',
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.28)',
              }}
            >
              <Box
                aria-hidden="true"
                sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#7dd3fc' }}
              />
              <Typography component="p" sx={{ fontSize: '0.95rem', fontWeight: 600, lineHeight: 1.3 }}>
                What Makes IZSoftwares Different
              </Typography>
            </Box>

            <Typography
              variant="h3"
              component="h2"
              id="difference-banner-title"
              sx={{
                fontWeight: 800,
                color: '#ffffff',
                textAlign: 'left',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                fontSize: 'clamp(1.9rem, 1.3rem + 2.4vw, 3.2rem)',
                textWrap: 'balance',
                mb: 2.5,
              }}
            >
              We find vulnerabilities others miss
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: 'rgba(224, 231, 255, 0.95)',
                textAlign: 'left',
                lineHeight: 1.75,
                fontSize: { xs: '1rem', md: '1.1rem' },
                maxWidth: 620,
              }}
            >
              We go beyond formal, surface-level security assessments that are all too common in the market. By
              fully exploring all possible threat vectors and simulating non-obvious attack scenarios, we identify
              previously overlooked security gaps and deliver strategies to mitigate them.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' } }}>
            <ExposureRadar />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}