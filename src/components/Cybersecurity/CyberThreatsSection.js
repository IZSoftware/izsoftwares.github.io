
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

import BugReportRoundedIcon from '@mui/icons-material/BugReportRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import RouterRoundedIcon from '@mui/icons-material/RouterRounded';

const reducedMotion = '@media (prefers-reduced-motion: reduce)';

const threats = [
  {
    title: 'Malware-based attacks',
    icon: BugReportRoundedIcon,
    items: [
      'Viruses, worms, and trojans',
      'Ransomware',
      'Spyware and keyloggers',
      'Advanced persistent threats (APTs)',
    ],
  },
  {
    title: 'Identity and access-related attacks',
    icon: ShieldRoundedIcon,
    items: [
      'Identity theft',
      'Brute-force attacks',
      'Unauthorized access',
      'Insider attacks',
    ],
  },
  {
    title: 'Injection and code-based attacks',
    icon: CodeRoundedIcon,
    items: [
      'SQL Injection',
      'Cross-Site Scripting (XSS)',
      'Cross-Site Request Forgery (CSRF)',
      'Server-Side Request Forgery (SSRF)',
    ],
  },
  {
    title: 'Social engineering attacks',
    icon: PsychologyRoundedIcon,
    items: [
      'Phishing',
      'Spear phishing',
      'Whaling',
      'Vishing',
      'Smishing',
      'Business Email Compromise (BEC)',
    ],
  },
  {
    title: 'Network and infrastructure attacks',
    icon: RouterRoundedIcon,
    items: [
      'DoS and DDoS attacks',
      'Man-in-the-middle (MitM) attacks',
      'Packet sniffing and eavesdropping',
      'Session sniffing / hijacking',
      'Replay attacks',
      'Protocol exploitation and manipulation (e.g., DNS spoofing, IP spoofing)',
    ],
  },
];

const totalThreats = threats.reduce(
  (total, threat) => total + threat.items.length,
  0
);

export default function CyberThreatsSection() {
  return (
    <Box
      component="section"
      aria-labelledby="cyber-threats-title"
      sx={{
        py: { xs: 6, md: 8 },
        backgroundColor: '#F3F6FA',
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          px: { xs: 2.5, sm: 4, md: 0 },
        }}
      >
        <Box
          sx={{
            width: { xs: '100%', md: '79.1667%' },
            mx: 'auto',
          }}
        >
          {/* Section heading and summary */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'flex-end' },
              gap: 2.5,
              mb: { xs: 3, md: 4 },
            }}
          >
            <Box>

              {/* Main heading */}
              <Typography
                component="h2"
                id="cyber-threats-title"
                sx={{
                  fontWeight: 800,
                  color: '#082D50',
                  lineHeight: 1.2,
                  letterSpacing: '-0.035em',
                  fontSize: 'clamp(1.7rem, 1.2rem + 1.8vw, 2.5rem)',
                }}
              >
                Cyber Threats We Help Prevent
              </Typography>
            </Box>

            {/* Threat statistics */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2.5,
                flexShrink: 0,
                pb: { sm: 0.5 },
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: '1.45rem',
                    fontWeight: 800,
                    color: '#082D50',
                    lineHeight: 1,
                  }}
                >
                  {String(threats.length).padStart(2, '0')}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.65,
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    color: '#76869A',
                  }}
                >
                  Categories
                </Typography>
              </Box>

              <Box
                sx={{
                  width: '1px',
                  height: 36,
                  backgroundColor: '#D9E2EC',
                }}
              />

              <Box>
                <Typography
                  sx={{
                    fontSize: '1.45rem',
                    fontWeight: 800,
                    color: '#082D50',
                    lineHeight: 1,
                  }}
                >
                  {String(totalThreats).padStart(2, '0')}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.65,
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    color: '#76869A',
                  }}
                >
                  Threats covered
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Threat category grid */}
          <Box
            component="ul"
            sx={{
              listStyle: 'none',
              m: 0,
              p: 0,
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                sm: 'repeat(2, minmax(0, 1fr))',
                lg: 'repeat(6, minmax(0, 1fr))',
              },
              gridAutoRows: { lg: '1fr' },
              gap: { xs: 2, md: 2.5 },
            }}
          >
            {threats.map((threat, index) => {
              const Icon = threat.icon;
              const isWide = index >= 3;
              const isLast = index === threats.length - 1;

              return (
                <Box
                  component="li"
                  key={threat.title}
                  sx={{
                    gridColumn: {
                      xs: '1 / -1',
                      sm: isLast ? '1 / -1' : 'span 1',
                      lg: isWide ? 'span 3' : 'span 2',
                    },

                    position: 'relative',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    minWidth: 0,
                    p: { xs: 2.25, sm: 2.5, md: 2.75 },

                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E1E8F0',
                    borderRadius: '17px',

                    boxShadow:
                      '0 5px 18px rgba(8, 45, 80, 0.035)',

                    overflow: 'hidden',

                    transition:
                      'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',

                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 22,
                      width: 44,
                      height: 3,
                      borderRadius: '0 0 4px 4px',
                      background:
                        'linear-gradient(90deg, #1557A0, #8BB6DC)',
                    },

                    '&:hover': {
                      transform: 'translateY(-3px)',
                      borderColor: '#C9D9EA',
                      boxShadow:
                        '0 12px 28px rgba(8, 45, 80, 0.075)',
                    },

                    [reducedMotion]: {
                      transition: 'none',
                      '&:hover': {
                        transform: 'none',
                      },
                    },
                  }}
                >
                  {/* Category header */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1.5,
                      mb: 2.25,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        minWidth: 0,
                      }}
                    >
                      {/* Category icon */}
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 46,
                          height: 46,
                          flexShrink: 0,
                          display: 'grid',
                          placeItems: 'center',

                          borderRadius: '13px',
                          backgroundColor: '#EDF4FB',
                          border: '1px solid #DFEAF5',
                          color: '#1557A0',

                          '& svg': {
                            fontSize: 24,
                          },
                        }}
                      >
                        <Icon />
                      </Box>

                      {/* Category title */}
                      <Typography
                        component="h3"
                        sx={{
                          fontSize: {
                            xs: '0.98rem',
                            md: '1.02rem',
                          },
                          fontWeight: 750,
                          color: '#102F50',
                          lineHeight: 1.35,
                          letterSpacing: '-0.02em',
                          minWidth: 0,
                        }}
                      >
                        {threat.title}
                      </Typography>
                    </Box>

                    {/* Category number */}
                    <Typography
                      aria-hidden="true"
                      sx={{
                        flexShrink: 0,
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        color: '#A1B5C9',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </Typography>
                  </Box>

                  {/* Threat count and divider */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderTop: '1px solid #E8EDF3',
                      pt: 1.5,
                      mb: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: '0.67rem',
                        fontWeight: 800,
                        letterSpacing: '0.09em',
                        color: '#8999AB',
                        textTransform: 'uppercase',
                      }}
                    >
                      Threats included
                    </Typography>

                    <Typography
                      sx={{
                        px: 1,
                        py: 0.4,
                        borderRadius: '6px',
                        backgroundColor: '#EDF4FB',
                        color: '#1557A0',
                        fontSize: '0.7rem',
                        fontWeight: 750,
                      }}
                    >
                      {String(threat.items.length).padStart(2, '0')}
                    </Typography>
                  </Box>

                  {/* Threat list */}
                  <Box
                    component="ul"
                    aria-label={`Threats in ${threat.title}`}
                    sx={{
                      listStyle: 'none',
                      m: 0,
                      p: 0,
                      display: 'grid',
                      gridTemplateColumns: {
                        xs: 'minmax(0, 1fr)',
                        sm: 'minmax(0, 1fr)',
                        lg: isWide
                          ? 'repeat(2, minmax(0, 1fr))'
                          : 'minmax(0, 1fr)',
                      },
                      columnGap: 2,
                      rowGap: 0.5,
                    }}
                  >
                    {threat.items.map((item, itemIndex) => (
                      <Box
                        component="li"
                        key={item}
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: '22px minmax(0, 1fr)',
                          alignItems: 'start',
                          gap: 0.75,

                          minWidth: 0,
                          px: 1,
                          py: 1,

                          borderRadius: '8px',
                          backgroundColor: 'transparent',

                          transition: 'background-color 160ms ease',

                          '&:hover': {
                            backgroundColor: '#F3F7FC',
                          },

                          [reducedMotion]: {
                            transition: 'none',
                          },
                        }}
                      >
                        {/* Threat number */}
                        <Typography
                          aria-hidden="true"
                          component="span"
                          sx={{
                            pt: '2px',
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            color: '#7D9DBE',
                            letterSpacing: '0.01em',
                          }}
                        >
                          {String(itemIndex + 1).padStart(2, '0')}
                        </Typography>

                        {/* Threat name */}
                        <Typography
                          component="span"
                          sx={{
                            fontSize: '0.84rem',
                            fontWeight: 500,
                            color: '#45566B',
                            lineHeight: 1.5,
                            overflowWrap: 'anywhere',
                          }}
                        >
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}