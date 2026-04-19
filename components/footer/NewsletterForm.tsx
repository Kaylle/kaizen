'use client';

import { Input, ActionIcon } from '@mantine/core';
import { IconArrowRight } from "@tabler/icons-react";
import { useForm, isEmail } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import React, { useState } from "react";

export function NewsletterForm() {
    const [loading, setLoading] = useState(false);

    const form = useForm({
        initialValues: {
            email: ''
        },
        validate: {
            email: isEmail('Некорректный формат email')
        },
    });

    const handleSubmit = async (values: { email: string }) => {
        console.log(values);

        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setLoading(false);

        notifications.show({
            title: 'Успешно!',
            message: 'Вы подписались на рассылку 🚀',
            color: 'green'
        });

        form.reset();
    };

    const handleError = (errors: Record<string, React.ReactNode>) => {
        if (errors.email) {
            notifications.show({
                title: 'Ошибка',
                message: errors.email,
                color: 'red',
            });
        }
    };

    return (

        <form onSubmit={form.onSubmit(handleSubmit, handleError)}>
            <Input
                placeholder="Email address"
                name="email"
                variant="unstyled"
                disabled={loading}
                style={{borderBottom: '2px solid var(--mantine-color-text)'}}
                rightSectionPointerEvents="all"
                {...form.getInputProps('email')}
                rightSection={
                    <ActionIcon
                        className="hover:!bg-gray-200 transition-colors"
                        type="submit"
                        size={32}
                        c="var(--mantine-color-text)"
                        color="transparent"
                        aria-label="Subscribe"
                        loaderProps={{ type: 'dots', color: 'var(--mantine-color-text)' }}
                        loading={loading}
                    >
                        <IconArrowRight size={18}/>
                    </ActionIcon>
                }
            />
        </form>
    );
}