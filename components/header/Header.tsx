'use client';

import { useState } from 'react';
import { Container, Divider, Group } from '@mantine/core';
import classes from './Header.module.css';

const links = [
    [
        { link: '/#menu', label: 'Menu' },
        { link: '/cart', label: 'Cart' }
    ],
    [
        { link: '/#about', label: 'About' },
        { link: '/#contact', label: 'Contact' }
    ]
];

export function Header() {
    const [active, setActive] = useState<string | null>(null);

    const groups = links.map((group, i) => {
        const items = group.map((link) => (
            <a
                key={link.label}
                href={link.link}
                className={classes.link}
                data-active={active === link.link || null}
                onClick={() => {
                    setActive(link.link);
                }}
            >
                {link.label}
            </a>
        ));
        return (
            <Group gap={5} className={classes.wrapper} key={i}>
                {items}
            </Group>
        );
    });

    return (
        <header className={classes.header}>
            <Container size="md">
                <Container size="md" className={classes.inner}>
                    {groups}
                </Container>
                <Divider size="2px" color="var(--mantine-color-text)" />
            </Container>
        </header>
    );
}