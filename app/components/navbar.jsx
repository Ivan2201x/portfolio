'use client';

import { Box, IconButton } from '@chakra-ui/react';
import { HamburgerIcon } from '@chakra-ui/icons';
import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#aboutme' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const linkClass =
    'px-3 py-2 text-sm text-neutral-400 hover:text-white transition-colors before:content-["./"] before:text-[#ff2bd6] before:opacity-0 hover:before:opacity-100';

  return (
    <Box
      id="navbar"
      position="sticky"
      top={0}
      zIndex={1000}
      bg="rgba(10, 10, 11, 0.85)"
      backdropFilter="blur(8px)"
      borderBottom="1px solid rgba(255, 255, 255, 0.12)"
    >
      <Box
        as="nav"
        aria-label="Main navigation"
        px={4}
        py={3}
        maxW="72rem"
        mx="auto"
        display="flex"
        justifyContent="space-between"
        alignItems="center"
      >
        <a href="#home" className="text-lg sm:text-xl font-bold text-white">
          <span className="text-[#ff2bd6]">~/</span>ivan<span className="text-[#ff2bd6] animate-pulse">_</span>
        </a>

        <ul className="hidden lg:flex gap-1">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className={linkClass}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <IconButton
          icon={<HamburgerIcon />}
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          display={{ base: 'flex', lg: 'none' }}
          variant="ghost"
          color="white"
          _hover={{ bg: 'whiteAlpha.100', color: 'accent.500' }}
        />
      </Box>

      {isMobileMenuOpen && (
        <Box as="nav" py={3} px={4} display={{ base: 'block', lg: 'none' }} borderTop="1px solid rgba(255,255,255,0.08)">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className={`block ${linkClass}`} onClick={handleNavClick}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Box>
      )}
    </Box>
  );
}

export default Navbar;
