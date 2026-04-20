'use client';

import {Text, Container, Button, Grid, Image} from '@mantine/core';
import {IconCircleArrowRight} from "@tabler/icons-react";
import { ScrollReveal } from '../ui/ScrollReveal';
import Link from 'next/link';

export function Menu() {
    return (
        <ScrollReveal>
            <Container size="md" id="menu">
                <Text lh={1.3} ta="center" my={70} size="28px" fw={600}>
                    Immerse yourself in the <i>warm ambiance</i>, embracing <i>Japanese rich culture</i> and hospitality.
                </Text>
                <Grid>
                    <Grid.Col span={{ base: 12, md: 6 }}>
                        <Image src="sake.webp" alt="img" height={180} my="md" />
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 6 }}>
                        <Text ta="left" mt="md" size="24px" fw={600}>
                            <i>Sake Sushi</i>
                        </Text>
                        <Text ta="left" mt="md" size="24px" fw={600}>
                            $7.99
                        </Text>
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 8 }}>
                        <Text ta="left" mt={50} mb={70} size="lg" fw={600}>
                            <i>Sake Sushi</i> offers a delectable and authentic Japanese dining experience. Indulge in a variety of fresh and flavorful sushi, skillfully prepared by our talented chefs. With a warm and inviting ambiance, it&#39;s the perfect place to savor the <i>true taste of Japan</i>.
                        </Text>
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 5 }}>
                        <Text ta="left" mt="md" size="24px" fw={600}>
                            <i>Matcha Tea</i>
                        </Text>
                        <Text ta="left" mt="md" size="24px" fw={600}>
                            $5.99
                        </Text>
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 7 }}>
                        <Image src="matcha.webp" alt="img" height={180} my="md" />
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 4 }}>
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 8 }}>
                        <Text ta="left" mt={50} size="lg" fw={600}>
                            <i>Japanese matcha tea</i> is a vibrant green powdered tea, celebrated for its unique flavor and health benefits. With a <i>rich history in Japanese</i> culture, matcha is a delightful and mindful beverage that offers a gentle energy boost and a sense of tranquility with every sip.
                        </Text>
                        <Button
                            component={Link}
                            href={'/cart'}
                            my="xl"
                            variant="outline"
                            color="var(--mantine-color-text)"
                            radius="xl"
                            rightSection={<IconCircleArrowRight size={20} />}
                        >
                            VIEW MORE
                        </Button>
                    </Grid.Col>
                </Grid>
            </Container>
        </ScrollReveal>
    );
}