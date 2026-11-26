import { Box, Stack, Text, Link, HStack, Image } from '@chakra-ui/react';
import { DownloadIcon } from '@chakra-ui/icons';
import { useScrollReveal } from '../hooks/useScrollReveal';

const SOCIAL_LINKS = [
  { href: 'https://github.com/Ivan2201x', src: '/githubIcon.png', alt: 'GitHub profile' },
  { href: 'https://www.linkedin.com/in/ivan-puga-macias/', src: '/linkdinIcon.png', alt: 'LinkedIn profile' },
  { href: 'https://www.instagram.com/ivan2201.dev/', src: '/InstagramIcon.png', alt: 'Instagram profile' },
  { href: 'https://twitter.com/ipuga_dev', src: '/TwitterIcon.png', alt: 'Twitter profile' },
];

export default function Home() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <Box
      as="section"
      id="home"
      ref={ref}
      minH={{ base: 'auto', md: '88vh' }}
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={{ base: 4, md: 8 }}
      py={{ base: 14, md: 20 }}
    >
      <Stack
        direction={{ base: 'column', md: 'row' }}
        alignItems="center"
        spacing={{ base: 10, md: 16 }}
        maxW="72rem"
        w="full"
        opacity={isVisible ? 1 : 0}
        transform={isVisible ? 'translateY(0)' : 'translateY(24px)'}
        transition="opacity 0.8s ease-out, transform 0.8s ease-out"
      >
        <Box position="relative">
          <Box
            position="absolute"
            inset="-8px"
            transform="translate(10px, 10px)"
            border="1px solid"
            borderColor="accent.500"
          />
          <Image
            alt="Ivan Puga Macias"
            src="/ivan-hero.png"
            maxW={{ base: '100%', sm: '360px', md: '420px' }}
            w="full"
            border="1px solid rgba(255,255,255,0.18)"
            filter="grayscale(0.25)"
            objectFit="cover"
            objectPosition="center top"
            position="relative"
          />
        </Box>

        <Stack flex="1" alignItems={{ base: 'center', md: 'flex-start' }} textAlign={{ base: 'center', md: 'left' }} spacing={5}>
          <Text
            fontSize="sm"
            fontWeight="500"
            color="accent.500"
          >
            $ whoami → full_stack_developer
          </Text>
          <Box>
            <Text as="h1" fontSize={{ base: '3xl', md: '5xl' }} fontWeight="800" lineHeight="1.15" color="white">
              Hi, I&apos;m Ivan Puga Macias
            </Text>
            <Text mt={4} color="whiteAlpha.700" fontSize={{ base: 'md', md: 'lg' }} maxW="34rem" lineHeight="1.7">
              I build scalable web applications and AI-powered solutions from Ecuador.
            </Text>
          </Box>

          <HStack spacing={3} flexWrap="wrap" justify={{ base: 'center', md: 'flex-start' }}>
            <a href="/IvanPugaCV_en.pdf" download="IvanPugaCV_en.pdf" className="term-btn term-btn--solid">
              <DownloadIcon /> cv_en.pdf
            </a>
            <a href="/IvanPugaCV_es.pdf" download="IvanPugaCV_es.pdf" className="term-btn">
              <DownloadIcon /> cv_es.pdf
            </a>
          </HStack>

          <HStack spacing="6" pt={1}>
            {SOCIAL_LINKS.map(({ href, src, alt }) => (
              <Link key={href} href={href} isExternal aria-label={alt} opacity={0.85} _hover={{ opacity: 1, transform: 'translateY(-2px)' }} transition="all 0.2s">
                <Image
                  alt={alt}
                  src={src}
                  boxSize="30px"
                  filter="grayscale(1) invert(1)"
                  opacity={0.8}
                />
              </Link>
            ))}
          </HStack>
        </Stack>
      </Stack>
    </Box>
  );
}
