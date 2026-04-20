'use client';

import {APIProvider, Map, AdvancedMarker, Pin, InfoWindow} from '@vis.gl/react-google-maps';
import { useState } from 'react';

const center = { lat: 34.9963171, lng: 135.7788461 };

export function ContactMap() {
    const [open, setOpen] = useState(false);
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string;
    const mapId = process.env.NEXT_PUBLIC_MAP_ID as string;

    return (
        <div style={{ height: '100%', width: '100%', borderRadius: '0', overflow: 'hidden' }}>
            <APIProvider apiKey={apiKey}>
                <Map
                    defaultCenter={center}
                    defaultZoom={13}
                    mapId={mapId}
                    disableDefaultUI={true}
                >
                    <AdvancedMarker position={center} onClick={() => setOpen(true)} >
                        <Pin
                            background={'var(--mantine-color-body)'}
                            borderColor={'var(--mantine-color-body)'}
                            glyphColor={'var(--mantine-color-text)'}
                        />
                    </AdvancedMarker>
                    {open && (
                        <InfoWindow position={center} onCloseClick={() => setOpen(false)}>
                            <p style={{ color: '#000' }}>Kiyomizu-dera Temple ⛩️</p>
                        </InfoWindow>
                    )}
                </Map>
            </APIProvider>
        </div>
    );
}