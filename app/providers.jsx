// app/providers.jsx
'use client';

import { CacheProvider } from '@chakra-ui/next-js';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  fonts: {
    heading: 'var(--font-mono)',
    body: 'var(--font-mono)',
    mono: 'var(--font-mono)',
  },
  radii: {
    sm: '0',
    md: '0',
    lg: '0',
    xl: '0',
    '2xl': '0',
  },
  colors: {
    accent: {
      300: '#ff7ae6',
      400: '#ff4fdc',
      500: '#ff2bd6',
      600: '#d91fb4',
    },
  },
  styles: {
    global: {
      body: {
        bg: 'var(--color-bg)',
        color: 'var(--color-text)',
      },
    },
  },
});

export function Providers({ children }) {
  return (
    <CacheProvider>
      <ChakraProvider theme={theme}>{children}</ChakraProvider>
    </CacheProvider>
  );
}
