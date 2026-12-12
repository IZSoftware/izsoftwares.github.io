import React from 'react';
import { Box, Container, Typography } from '@mui/material';

// Top banner (replace the old file in src/assets/images with the new "cybersecurity banner.png")
import cybersecurityBanner from '../../assets/images/cybersecurity banner.png';

// Image paths
const componentImages = {
  "Cloud Environment": "/cloud (2).png",
  "Databases, Data Warehouses and Data Lakes": "/database.png",
  "Internal and External Networks": "/network.png",
  "Web, Mobile and Desktop Apps": "/ux.png",
  "Websites and Web Portals": "/website.png",
  "APIs and Microservices": "/structure.png",
  "Email Services": "/email.png",
  "Security Policies and Practices": "/privacy-policy.png",
};

// Components
const components = [
  { title: "Cloud Environment" },
  { title: "Databases, Data Warehouses and Data Lakes" },
  { title: "Internal and External Networks" },
  { title: "Web, Mobile and Desktop Apps" },
  { title: "Websites and Web Portals" },
  { title: "APIs and Microservices" },
  { title: "Email Services" },
  { title: "Security Policies and Practices" },
];

const reducedMotion = '@media (prefers-reduced-motion: reduce)';

export default function ITComponentsWeSecure() {
  return (
    <Box
      component="section"
      aria-labelledby="it-components-title"
      sx={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        width: '100%',
        color: '#ffffff',
        py: { xs: 7, md: 10 },

        background: `
          radial-gradient(
            ellipse at 90% 5%,
            rgba(125, 211, 252, 0.16) 0%,
            transparent 40%
          ),
          radial-gradient(
            ellipse at 5% 95%,
            rgba(21, 87, 160, 0.07) 0%,
            transparent 45%
          ),
          #F3F6FA
        `,

        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          pointerEvents: 'none',
          backgroundImage: `
            linear-gradient(
              rgba(0, 45, 92, 0.025) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(0, 45, 92, 0.025) 1px,
              transparent 1px
            )
          `,
          backgroundSize: '60px 60px',
          maskImage:
            'radial-gradient(ellipse at center, black 0%, transparent 85%)',
        },

        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: '10%',
          width: '80%',
          height: '1px',
          background:
            'linear-gradient(90deg, transparent, rgba(0, 77, 153, 0.18), transparent)',
        },
      }}
    >
      <Container
        maxWidth={false}
        sx={{ px: { xs: 3, sm: 4, md: 0 } }}
      >
        {/* Original section width */}
        <Box
          sx={{
            width: { xs: '100%', md: '79.1667%' },
            mx: 'auto',
          }}
        >
          {/* Top banner: full width of the section content, same as the original */}
          <Box
            sx={{
              mb: { xs: 4, md: 6 },
              lineHeight: 0,
              overflow: 'hidden',
              borderRadius: { xs: '15px', md: '18px' },
              boxShadow: '0 16px 36px rgba(0, 45, 92, 0.18)',
            }}
          >
            <img
              src={cybersecurityBanner}
              alt="What makes IZSoftwares different: we find vulnerabilities others miss. We go beyond surface-level security assessments, fully exploring all possible threat vectors and simulating non-obvious attack scenarios to identify overlooked security gaps and deliver strategies to mitigate them."
              width={2400}
              height={652}
              decoding="async"
              style={{ display: 'block', width: '100%', height: 'auto' }}
            />
          </Box>

          {/* Section heading */}
          <Typography
            variant="h3"
            component="h2"
            id="it-components-title"
            sx={{
              fontWeight: 800,
              color: '#002D5C',
              textAlign: 'left',
              lineHeight: 1.15,
              letterSpacing: '-0.035em',
              fontSize: 'clamp(1.85rem, 1.15rem + 2vw, 2.75rem)',
              textWrap: 'balance',
              mb: { xs: 4, md: 5 },
            }}
          >
            IT Components{' '}
            <Box
              component="span"
              sx={{
                color: '#0077C8',
                font: 'inherit',
                letterSpacing: 'inherit',
              }}
            >
              We Secure
            </Box>
          </Typography>

          {/* Components grid */}
          <Box
            component="ul"
            role="list"
            sx={{
              listStyle: 'none',
              m: 0,
              p: 0,

              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                sm: 'repeat(2, minmax(0, 1fr))',
                lg: 'repeat(4, minmax(0, 1fr))',
              },

              gap: { xs: 2, sm: 2.5, md: 2.5 },
            }}
          >
            {components.map((item) => (
              <Box
                component="li"
                key={item.title}
                tabIndex={0}
                aria-label={`${item.title}. Hover or focus to reveal the component name.`}
                sx={{
                  position: 'relative',
                  width: '100%',
                  minWidth: 0,
                  height: { xs: 135, sm: 158, md: 165 },
                  boxSizing: 'border-box',
                  perspective: '1200px',
                  perspectiveOrigin: '50% 50%',
                  outline: 'none',

                  '&:hover .flip-card-inner, &:focus-visible .flip-card-inner': {
                    transform: 'rotateY(180deg)',
                  },

                  '&:hover .card-shell': {
                    transform: 'translateY(-5px)',
                    borderColor: '#38BDF8',
                    boxShadow: `
                      0 16px 30px rgba(0, 12, 35, 0.14),
                      0 0 18px rgba(56, 189, 248, 0.14)
                    `,
                  },

                  '&:focus-visible': {
                    outline: '3px solid #0077C8',
                    outlineOffset: '4px',
                    borderRadius: '18px',
                  },

                  [reducedMotion]: {
                    '& .flip-card-inner, & .card-shell': {
                      transition: 'none',
                    },
                    '&:hover .card-shell': {
                      transform: 'none',
                    },
                  },
                }}
              >
                {/* ONE SHARED CARD - background, border and shadow */}
                <Box
                  className="card-shell"
                  sx={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    boxSizing: 'border-box',

                    borderRadius: { xs: '15px', md: '18px' },

                    background: `
                      linear-gradient(
                        145deg,
                        #FFFFFF 0%,
                        #F0F7FD 100%
                      )
                    `,

                    border: '1px solid rgba(0, 119, 200, 0.22)',

                    boxShadow: `
                      0 12px 30px rgba(0, 45, 92, 0.09),
                      inset 0 1px 0 rgba(255,255,255,0.95)
                    `,

                    transition:
                      'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',

                    // Shared top highlight
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: '12%',
                      width: '76%',
                      height: '2px',
                      borderRadius: '10px',
                      background:
                        'linear-gradient(90deg, transparent, #38BDF8, transparent)',
                      zIndex: 5,
                      pointerEvents: 'none',
                    },

                    // Shared subtle glow
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 'inherit',
                      pointerEvents: 'none',
                      background:
                        'radial-gradient(circle at center, rgba(125, 211, 252, 0.12), transparent 75%)',
                      zIndex: 0,
                    },
                  }}
                >
                  {/* ROTATING CONTENT - no independent border or background */}
                  <Box
                    className="flip-card-inner"
                    sx={{
                      position: 'relative',
                      width: '100%',
                      height: '100%',
                      minWidth: 0,
                      boxSizing: 'border-box',

                      transformStyle: 'preserve-3d',
                      transformOrigin: 'center center',

                      transition:
                        'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',

                      borderRadius: 'inherit',
                    }}
                  >
                    {/* FRONT - ICON */}
                    <Box
                      className="flip-card-face"
                      aria-hidden="true"
                      sx={{
                        position: 'absolute',
                        inset: 0,

                        width: '100%',
                        height: '100%',
                        boxSizing: 'border-box',

                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',

                        borderRadius: 'inherit',

                        // No separate border or background
                        background: 'transparent',
                        border: 'none',
                        boxShadow: 'none',

                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',

                        transform: 'rotateY(0deg)',
                        zIndex: 2,
                      }}
                    >
                      <Box
                        component="img"
                        src={componentImages[item.title]}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        sx={{
                          position: 'relative',
                          zIndex: 1,

                          width: '82%',
                          height: '82%',

                          objectFit: 'contain',
                          objectPosition: 'center',

                          display: 'block',
                          userSelect: 'none',
                          pointerEvents: 'none',
                        }}
                      />
                    </Box>

                    {/* BACK - COMPONENT TITLE */}
                    <Box
                      className="flip-card-face"
                      sx={{
                        position: 'absolute',
                        inset: 0,

                        // EXACT SAME DIMENSIONS AS FRONT
                        width: '100%',
                        height: '100%',
                        boxSizing: 'border-box',

                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',

                        padding: { xs: 2, sm: 2.5 },

                        borderRadius: 'inherit',

                        // No independent border or background
                        background: 'transparent',
                        border: 'none',
                        boxShadow: 'none',

                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',

                        transform: 'rotateY(180deg)',
                      }}
                    >
                      <Typography
                        component="h3"
                        sx={{
                          position: 'relative',
                          zIndex: 1,

                          color: '#002D5C',
                          fontWeight: 800,

                          fontSize: {
                            xs: '0.95rem',
                            sm: '1rem',
                            md: '1.05rem',
                          },

                          lineHeight: 1.35,
                          letterSpacing: '-0.02em',

                          textAlign: 'center',
                          textWrap: 'balance',

                          width: '100%',
                          maxWidth: '100%',
                          overflowWrap: 'break-word',
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}