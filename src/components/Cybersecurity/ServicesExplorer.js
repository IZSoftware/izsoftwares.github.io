import React, { useRef, useState } from 'react';
import { Box, Container, Typography, useMediaQuery } from '@mui/material';
import { keyframes } from '@mui/material/styles';

/* ------------------------------------------------------------------ */
/* Content (identical to the existing Cybersecurity services content)  */
/* Pass your own `services` prop with the same shape to override it.   */
/* ------------------------------------------------------------------ */
const DEFAULT_SERVICES = [
  {
    key: 'security-consulting',
    label: 'Security Consulting',
    title: 'Security Consulting',
    description:
      'We help organizations adopt a proactive cybersecurity strategy that includes robust threat detection and incident response mechanisms and continuous evolution of their cyber defenses.',
    bullets: [
      'Cybersecurity Consulting',
      'Application Security Consulting',
      'Cloud Security Consulting',
      'Security Program Development',
    ],
  },
  {
    key: 'it-security-operations',
    label: 'IT Security Operations',
    title: 'IT Security Operations',
    description:
      'We provide end-to-end managed security operations to keep your infrastructure protected 24/7, with rapid incident detection, response, and remediation capabilities.',
    bullets: [
      'Managed Security Services',
      'Identity and Access Management',
      'Vulnerability Management',
      'SIEM Services',
    ],
  },
  {
    key: 'compliance-services',
    label: 'Compliance Services',
    title: 'Compliance Services',
    description:
      'We help organizations achieve and maintain compliance with global and industry-specific regulations through thorough assessments and tailored remediation strategies.',
    bullets: [
      'Compliance Assessment Services',
      'Compliance Consulting',
      'Compliance Program Implementation',
      'Ongoing Compliance Monitoring',
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Layout constants (tab height is fixed so the sliding highlight      */
/* can be positioned with a simple translateY)                         */
/* ------------------------------------------------------------------ */
const TAB_HEIGHT = 84;
const TAB_GAP = 12;
const DESKTOP_QUERY = '@media (min-width:900px)';
const reducedMotion = '@media (prefers-reduced-motion: reduce)';

const panelIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ------------------------------------------------------------------ */
/* Icons (inline SVG, no extra dependency)                             */
/* ------------------------------------------------------------------ */
const ICONS = {
  'security-consulting': (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
    </>
  ),
  'it-security-operations': (
    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
  ),
  'compliance-services': (
    <>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
};

// Fallback so a service with an unknown key still renders an icon
const FALLBACK_ICON = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </>
);

function Svg({ size = 24, strokeWidth = 2, children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: 'block' }}
    >
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
export default function ServicesExplorer({ services = DEFAULT_SERVICES }) {
  const [activeKey, setActiveKey] = useState(services[0] ? services[0].key : '');
  const tabRefs = useRef([]);
  // Below the desktop breakpoint the tabs become a horizontal, swipeable row
  const isStacked = useMediaQuery('(max-width:899.95px)', { noSsr: true });

  const foundIndex = services.findIndex((svc) => svc.key === activeKey);
  const activeIndex = foundIndex === -1 ? 0 : foundIndex;
  const active = services[activeIndex];

  if (!active) return null;

  const selectAndFocus = (index) => {
    const next = (index + services.length) % services.length;
    setActiveKey(services[next].key);
    if (tabRefs.current[next]) tabRefs.current[next].focus();
  };

  // WAI-ARIA tabs pattern: arrows move between tabs, Home/End jump to first/last
  const handleKeyDown = (event) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        event.preventDefault();
        selectAndFocus(activeIndex + 1);
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        event.preventDefault();
        selectAndFocus(activeIndex - 1);
        break;
      case 'Home':
        event.preventDefault();
        selectAndFocus(0);
        break;
      case 'End':
        event.preventDefault();
        selectAndFocus(services.length - 1);
        break;
      default:
        break;
    }
  };

  const tabId = (key) => `cyber-services-tab-${key}`;
  const panelId = (key) => `cyber-services-panel-${key}`;

  return (
    <Box
      component="section"
      aria-labelledby="cyber-services-title"
      sx={{ py: { xs: 7, md: 10 }, backgroundColor: '#f0f4f8' }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 3, sm: 4, md: 0 } }}>
        {/* Same horizontal alignment as the rest of the page (9.5 / 12 columns) */}
        <Box sx={{ width: { xs: '100%', md: '79.1667%' }, mx: 'auto' }}>
          <Typography
            variant="h3"
            component="h2"
            id="cyber-services-title"
            sx={{
              fontWeight: 800,
              color: '#002d5c',
              textAlign: 'left',
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              fontSize: 'clamp(1.75rem, 1.2rem + 2vw, 2.75rem)',
              maxWidth: 820,
              textWrap: 'balance',
              mb: { xs: 4, md: 6 },
            }}
          >
            Explore the Full Range of Our Cybersecurity Services
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '320px minmax(0, 1fr)' },
              gap: { xs: 2, md: 4 },
              alignItems: 'start',
            }}
          >
            {/* ---------------- Tab rail ---------------- */}
            <Box
              role="tablist"
              aria-label="Cybersecurity services"
              aria-orientation={isStacked ? 'horizontal' : 'vertical'}
              onKeyDown={handleKeyDown}
              sx={{
                position: { xs: 'static', md: 'sticky' },
                top: { md: 24 },
                display: 'flex',
                flexDirection: { xs: 'row', md: 'column' },
                gap: `${TAB_GAP}px`,
                // Mobile / tablet: swipeable row. Vertical padding keeps the active shadow from being clipped.
                overflowX: { xs: 'auto', md: 'visible' },
                scrollSnapType: { xs: 'x proximity', md: 'none' },
                py: { xs: 1.5, md: 0 },
                px: { xs: 0.5, md: 0 },
                mx: { xs: -0.5, md: 0 },
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': { display: 'none' },
              }}
            >
              {/* Desktop only: one highlight that slides to the active tab */}
              <Box
                aria-hidden="true"
                sx={{
                  display: { xs: 'none', md: 'block' },
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: TAB_HEIGHT,
                  zIndex: 0,
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #1557a0 0%, #0b2d55 100%)',
                  boxShadow: '0 16px 34px rgba(11, 45, 85, 0.30)',
                  transform: `translateY(${activeIndex * (TAB_HEIGHT + TAB_GAP)}px)`,
                  transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                  [reducedMotion]: { transition: 'none' },
                }}
              />

              {services.map((svc, index) => {
                const isActive = index === activeIndex;
                return (
                  <Box
                    key={svc.key}
                    component="button"
                    type="button"
                    role="tab"
                    id={tabId(svc.key)}
                    aria-selected={isActive}
                    aria-controls={panelId(svc.key)}
                    tabIndex={isActive ? 0 : -1}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    onClick={() => setActiveKey(svc.key)}
                    sx={{
                      position: 'relative',
                      zIndex: 1,
                      appearance: 'none',
                      font: 'inherit',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      height: TAB_HEIGHT,
                      minWidth: { xs: 250, md: 0 },
                      flex: '0 0 auto',
                      width: { xs: 'auto', md: '100%' },
                      scrollSnapAlign: 'start',
                      px: 2.5,
                      borderRadius: '16px',
                      border: '1px solid',
                      // Mobile/tablet: each tab paints its own state. Desktop: the sliding highlight does.
                      borderColor: isActive ? 'transparent' : '#d3e0ee',
                      background: isActive
                        ? 'linear-gradient(135deg, #1557a0 0%, #0b2d55 100%)'
                        : '#ffffff',
                      color: isActive ? '#ffffff' : '#12294a',
                      boxShadow: isActive ? '0 12px 26px rgba(11, 45, 85, 0.28)' : 'none',
                      transition:
                        'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease',
                      '&:hover': {
                        borderColor: isActive ? 'transparent' : '#1557a0',
                        backgroundColor: isActive ? undefined : '#eef5fd',
                      },
                      // Desktop: the sliding highlight paints the active state, so the tab itself stays transparent
                      [DESKTOP_QUERY]: {
                        borderColor: isActive ? 'transparent' : '#d3e0ee',
                        background: isActive ? 'transparent' : '#ffffff',
                        boxShadow: 'none',
                        '&:hover': {
                          borderColor: isActive ? 'transparent' : '#1557a0',
                          background: isActive ? 'transparent' : '#eef5fd',
                        },
                      },
                      '&:focus-visible': {
                        outline: '3px solid #38bdf8',
                        outlineOffset: '3px',
                      },
                      [reducedMotion]: { transition: 'none' },
                    }}
                  >
                    <Box
                      aria-hidden="true"
                      sx={{
                        width: 44,
                        height: 44,
                        flexShrink: 0,
                        display: 'grid',
                        placeItems: 'center',
                        borderRadius: '12px',
                        transition: 'background-color 0.2s ease, color 0.2s ease',
                        backgroundColor: isActive ? 'rgba(255, 255, 255, 0.16)' : '#e6f0fb',
                        color: isActive ? '#ffffff' : '#1557a0',
                      }}
                    >
                      <Svg size={22}>{ICONS[svc.key] || FALLBACK_ICON}</Svg>
                    </Box>

                    <Box
                      component="span"
                      sx={{
                        fontSize: '0.98rem',
                        lineHeight: 1.3,
                        fontWeight: isActive ? 700 : 600,
                      }}
                    >
                      {svc.label}
                    </Box>
                  </Box>
                );
              })}
            </Box>

            {/* ---------------- Panel ---------------- */}
            <Box
              key={active.key}
              role="tabpanel"
              id={panelId(active.key)}
              aria-labelledby={tabId(active.key)}
              tabIndex={0}
              sx={{
                backgroundColor: '#ffffff',
                border: '1px solid #d9e5f1',
                borderRadius: '24px',
                boxShadow: '0 18px 44px rgba(0, 28, 70, 0.08)',
                p: { xs: 3, sm: 4, md: 6 },
                minHeight: { md: 3 * TAB_HEIGHT + 2 * TAB_GAP },
                animation: `${panelIn} 0.3s ease both`,
                '&:focus-visible': { outline: '3px solid #38bdf8', outlineOffset: '3px' },
                [reducedMotion]: { animation: 'none' },
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  width: 56,
                  height: 56,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: '16px',
                  color: '#ffffff',
                  background: 'linear-gradient(135deg, #1557a0 0%, #0b2d55 100%)',
                  mb: 3,
                }}
              >
                <Svg size={28}>{ICONS[active.key] || FALLBACK_ICON}</Svg>
              </Box>

              <Typography
                variant="h4"
                component="h3"
                sx={{
                  fontWeight: 800,
                  color: '#002d5c',
                  lineHeight: 1.2,
                  letterSpacing: '-0.01em',
                  fontSize: 'clamp(1.4rem, 1.15rem + 1vw, 1.9rem)',
                  mb: 1.5,
                }}
              >
                {active.title}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#4a5568',
                  fontSize: '1.02rem',
                  lineHeight: 1.8,
                  maxWidth: 680, // < 80 characters per line
                  mb: 4,
                }}
              >
                {active.description}
              </Typography>

              {/* Capabilities: a plain two-column checklist separated by hairlines */}
              <Box
                component="ul"
                sx={{
                  listStyle: 'none',
                  m: 0,
                  p: 0,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                  columnGap: 5,
                  borderTop: '1px solid #e3ecf6',
                }}
              >
                {active.bullets.map((item) => (
                  <Box
                    component="li"
                    key={item}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      py: 2,
                      borderBottom: '1px solid #e3ecf6',
                      color: '#12294a',
                      fontWeight: 600,
                      fontSize: '0.98rem',
                      lineHeight: 1.4,
                    }}
                  >
                    <Box
                      aria-hidden="true"
                      sx={{
                        width: 26,
                        height: 26,
                        flexShrink: 0,
                        display: 'grid',
                        placeItems: 'center',
                        borderRadius: '50%',
                        backgroundColor: '#e6f0fb',
                        color: '#1557a0',
                      }}
                    >
                      <Svg size={14} strokeWidth={3}>
                        <path d="M20 6 9 17l-5-5" />
                      </Svg>
                    </Box>
                    {item}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}