export const ssr = false;

import type { OchreItem } from '$lib/types';

const API_BASE = 'https://ochre.lib.uchicago.edu/ochre/v2/ochre.php';

function getLabel(obj: any): string {
    return obj?.content?.string ?? obj?.string ?? '';
}

export async function load({ params, fetch }: { params: { uuid: string }; fetch: typeof globalThis.fetch }) {
    const url = `${API_BASE}?uuid=${params.uuid}&format=json`;
    const response = await fetch(url);
    const data = await response.json();

    const raw = data.result.ochre.spatialUnit;

    const uuid: string = params.uuid;
    const name: string = getLabel(raw.identification?.label);
    const imageHref: string | null = raw.image?.href ?? null;

    const rawProps = raw.observations?.observation?.properties?.property ?? [];
    const propsArray = Array.isArray(rawProps) ? rawProps : [rawProps];

    const properties = propsArray.map((p: any) => ({
        label: getLabel(p.label),
        value: p.value?.content?.string ?? p.value?.content ?? null
    }));

    const item: OchreItem = {
        uuid,
        name,
        latitude: null,
        longitude: null,
        properties,
        imageHref
    };

    return { item };
}
