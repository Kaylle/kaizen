'use client';

import {Title, Text, Container, Button, Card, Grid, BackgroundImage, Center} from '@mantine/core';
import {IconCircleArrowRight} from "@tabler/icons-react";
import { ScrollReveal } from '../ui/ScrollReveal';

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
                                <Grid.Col span={{base: 12, md: 4}}>
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2843.758918612748!2d135.77884611555743!3d34.99631706166383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x600108d1e6e2221f%3A0xcc3f35c9a5706f21!2sKiyomizu%2C%20Higashiyama%20Ward%2C%20Kyoto%2C%20605-0862%2C%20Japan!5e1!3m2!1sen!2sru!4v1776363665930!5m2!1sen!2sru"
                                        width="100%"
                                        height="300"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </Grid.Col>
                            </Grid>
                    </Center>
                </BackgroundImage>
            </Container>
        </ScrollReveal>
    );
}