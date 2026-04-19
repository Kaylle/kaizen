'use client';

import { Text, Container, Button, SimpleGrid, Image, Divider } from '@mantine/core';
import { IconCircleArrowRight } from '@tabler/icons-react'
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function About() {
    return (
        <ScrollReveal>
            <Container size="md" pt={80} pb={40} id="about">
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" mb="md">
                    <div>
                        <Text lh={1.3} ta="left" mt="md" size="32px" fw={600}>
                            With a <i>humble</i> start as a cozy eatery, our <i>Japanese</i> restaurant&#39;s rich history is rooted in winning locals&#39; hearts with <i>authentic flavors</i> and warm hospitality.
                        </Text>
                        <Button
                            mt="xl"
                            variant="outline"
                            color="var(--mantine-color-text)"
                            radius="xl"
                            rightSection={<IconCircleArrowRight size={20} />}
                        >
                            READ MORE
                        </Button>
                        <Image src="hero.webp" alt="img" height={180} mt={120} />
                    </div>
                    <div>
                        <Text lh={1.3} ta="left" mb={50} size="26px" fw={600}>
                            Harukaze Street, along with Sakura Lane, boasts an impressive array of almost 200 retail establishments and services.
                        </Text>
                        <Image src="about1.webp" alt="img" height={180} my="md" />
                    </div>
                </SimpleGrid>
                <Divider size="2px" mt={100} color="var(--mantine-color-text)" />
            </Container>
        </ScrollReveal>
    );
}