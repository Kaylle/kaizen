'use client';

import classes from './Footer.module.css';
import { Container, Text, Grid } from '@mantine/core';
import React from "react";
import { NewsletterForm } from "@/components/footer/NewsletterForm";

const data = [
    [
        { link: '/', label: 'Home' },
        { link: '/menu', label: 'Contact Us' },
        { link: '/cart', label: 'Partners' }
    ],
    [
        { link: '/about', label: 'Terms of Use' },
        { link: '/contact', label: 'Team and Board' }
    ]
];

export function Footer() {
    const groups = data.map((group, i) => {
        const links = group.map((link, index) => (
            <Text<'a'>
                key={index}
                className={classes.link}
                component="a"
                href={link.link}
                onClick={(event) => event.preventDefault()}
            >
                {link.label}
            </Text>
        ));
        return (
            <div className={classes.wrapper} key={i}>
                {links}
            </div>
        );
    });

    return (
        <footer className={classes.footer}>
            <Container className={classes.inner}>
                <Grid>
                    <Grid.Col span={{base: 12, md: 5}}>
                        <Text size="xl" fw={600} mb="md">
                            Newsletter
                        </Text>
                        <Text lh={1.3} size="24px" fw={600} mb="xl">
                            Register now and be the first to
                            receive our latest news and
                            exclusive promotions!
                        </Text>
                        <NewsletterForm />
                    </Grid.Col>
                    <Grid.Col span={{base: 12, md: 2}}>
                    </Grid.Col>
                    <Grid.Col span={{base: 12, md: 5}}>
                        <div className={classes.groups}>
                            {groups}
                        </div>
                        <Text size="lg" fw={600} mb="md" mt="xl">
                            General business hours
                        </Text>
                        <Text size="md" fw={600} >
                            Monday to Wednesday: 10 am to 6 pm<br/>
                            Thursday and Friday: 10 am to 9 pm<br/>
                            Saturday: 10 am to 5 pm.<br/>
                            Sunday: 12 pm to 5 pm
                        </Text>
                    </Grid.Col>
                </Grid>
            </Container>
            <Container className={classes.afterFooter}>
                <Text size="md" fw={600}>
                    © 2023 KAIZEN - ALL RIGHT RESERVED
                </Text>
            </Container>
        </footer>
    );
}