'use client';

import { Affix, Transition, Button } from '@mantine/core';
import { useWindowScroll } from '@mantine/hooks';
import { IconArrowUp } from '@tabler/icons-react';

export function UpBtn() {
    const [scroll, scrollTo] = useWindowScroll();

    return (
        <main>
              <Affix position={{ bottom: 20, right: 20 }}>
                  <Transition transition="slide-up" mounted={scroll.y > 400}>
                      {(transitionStyles) => (
                          <Button
                              style={{...transitionStyles, padding: 8}}
                              onClick={() => scrollTo({ y: 0 })}
                              radius="xl"
                              color="var(--mantine-color-text)"
                          >
                              <IconArrowUp
                                  style={{ width: 18, height: 18 }}
                                  color="var(--mantine-color-body)"
                              />
                          </Button>
                      )}
                  </Transition>
              </Affix>
        </main>
    );
}
