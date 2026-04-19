'use client';

import React, { useState, useEffect } from 'react';
import { useIntersection } from '@mantine/hooks';
import { Box, Transition } from '@mantine/core';

export function ScrollReveal({ children }: { children: React.ReactNode }) {
    const [opened, setOpened] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const { ref, entry } = useIntersection({
        threshold: 0.15,
        rootMargin: '-50px 0px'
    });

    useEffect(() => {
        if (mounted && entry?.isIntersecting) {
            setOpened(true);
        }
    }, [entry, mounted]);

    const jumpUpTransition = {
        in: { opacity: 1, transform: 'translateY(0)' },
        out: { opacity: 0, transform: 'translateY(50px)' },
        transitionProperty: 'transform, opacity'
    };

    return (
        <Box ref={ref}>
            <Transition
                mounted={opened}
                transition={jumpUpTransition}
                duration={800}
                timingFunction="cubic-bezier(0.4, 0, 0.2, 1)"
                keepMounted
            >
                {(styles) => <div  style={{
                    ...styles,
                    visibility: opened ? 'visible' : 'hidden',
                }}>{children}</div>}
            </Transition>
        </Box>
);
}
