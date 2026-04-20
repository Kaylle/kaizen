'use client';

import {Title, Text, Container, Button, Card, Grid, BackgroundImage, Center} from '@mantine/core';
import {IconCircleArrowRight} from "@tabler/icons-react";
import { ScrollReveal } from '../ui/ScrollReveal';
import {ContactMap} from "@/components/contact/ContactMap";

export function Contact() {
    return (
        <ScrollReveal>
            <Container size="md" py={80} id="contact">
                <BackgroundImage src="hero.webp" h={700}>
                    <Center h="100%" p="md">
                            <Grid gap={0}>
                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <Card radius={0} h="100%" padding={30}>
                                        <Title order={1} size="h4" fw={600} ta="left" mb="md">
                                            How to get there?
                                        </Title>
                                        <Text lh={1.3} ta="left" my="md" size="24px" fw={600}>
                                            Kiyomizu, Higashiyama-ku, Kyoto City, Kyoto Prefecture <br/>605-0862, Japan
                                        </Text>
                                        <Button
                                            w="140px"
                                            mt="xl"
                                            variant="outline"
                                            color="var(--mantine-color-text)"
                                            radius="xl"
                                            rightSection={<IconCircleArrowRight size={20} />}
                                        >
                                            VIEW MORE
                                        </Button>
                                    </Card>
                                </Grid.Col>
                                <Grid.Col span={{base: 12, md: 6}}>
                                    <ContactMap />
                                </Grid.Col>
                            </Grid>
                    </Center>
                </BackgroundImage>
            </Container>
        </ScrollReveal>
    );
}