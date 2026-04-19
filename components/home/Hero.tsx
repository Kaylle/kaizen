'use client';

import { Text, Container, Grid, Image, Divider, Box } from '@mantine/core';
import { ScrollReveal } from '../ui/ScrollReveal';

export function Hero() {
    return (
        <ScrollReveal>
            <Container size="md" px={16}>
                <Box
                    mt={100}
                    w="100%"
                    bg="var(--mantine-color-text)"
                    style={{
                        aspectRatio: '3 / 1',
                        maskImage: 'url("/KAIZEN.svg")',
                        WebkitMaskImage: 'url("/KAIZEN.svg")',
                        maskRepeat: 'no-repeat',
                        maskSize: 'contain',
                        maskPosition: 'left',
                        WebkitMaskRepeat: 'no-repeat',
                        WebkitMaskSize: 'contain',
                        WebkitMaskPosition: 'left',
                    }}
                />
                <Text
                    ta="right"
                    mt="md"
                    mb={70}
                    size="28px"
                    fw={900}
                >
                    カイゼン
                </Text>
                <Grid>
                    <Grid.Col span={{base: 12, md: 6}}>
                        <Text
                            ta="left"
                            mt="md"
                            size="28px"
                            lh={1.3}
                            fw={600}
                        >
                            Discover an exquisite <i>authentic japanese</i> culinary journey
                        </Text>
                    </Grid.Col>
                </Grid>
                <Image
                    src="hero.webp"
                    alt="img"
                    height={180}
                    mt={48}
                    mb={100}
                />
                <Divider
                    size="2px"
                    color="var(--mantine-color-text)"
                />
            </Container>
        </ScrollReveal>
    );
}