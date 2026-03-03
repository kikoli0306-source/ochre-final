export const ssr = false;

import type { OchreItem } from '$lib/types';

const SET_UUID = '240e6e06-9d05-4210-aa83-f4190639886d';
const API_BASE = 'https://ochre.lib.uchicago.edu/ochre/v2/ochre.php';

function getLabel(obj: any): string {
    return obj?.content?.string ?? obj?.string ?? '';
}

function parseItem(raw: any): OchreItem {
    const uuid: string = raw.uuid;
    const name: string = getLabel(raw.identification?.label);
    const lat: number | null = raw.coordinates?.coord?.latitude ?? null;
    const lng: number | null = raw.coordinates?.coord?.longitude ?? null;

    const rawProps = raw.properties?.property ?? [];
    const propsArray = Array.isArray(rawProps) ? rawProps : [rawProps];

    const properties = propsArray.map((p: any) => ({
        label: getLabel(p.label),
        value: p.value?.content?.string ?? p.value?.content ?? null
    }));

    return { uuid, name, latitude: lat, longitude: lng, properties, imageHref: null };
}

export async function load({ fetch }: { fetch: typeof globalThis.fetch }) {
    const url = `${API_BASE}?uuid=${SET_UUID}&format=json`;
    const response = await fetch(url);
    const data = await response.json();

    const rawItems = data.result.ochre.set.items.spatialUnit;
    const items: Array<OchreItem> = rawItems.map(parseItem);

    const setLabel: string = getLabel(data.result.ochre.set.identification.label);

    return { items, setLabel };
}