<script lang="ts">
    import type { OchreItem, OchreProperty } from '$lib/types';
    import { Input } from '$lib/components/ui/input/index.js';
    import * as Table from '$lib/components/ui/table/index.js';
    import { MapLibre, DefaultMarker } from 'svelte-maplibre';

    let { data }: { data: { items: Array<OchreItem>; setLabel: string } } = $props();

    let search: string = $state('');

    let filteredItems = $derived(
        search === ''
            ? data.items
            : data.items.filter((item: OchreItem) => {
                  const q = search.toLowerCase();
                  const nameMatch = item.name.toLowerCase().includes(q);
                  const propMatch = item.properties.some(
                      (prop: OchreProperty) => prop.value?.toLowerCase().includes(q)
                  );
                  return nameMatch || propMatch;
              })
    );
</script>

<main class="mx-auto max-w-5xl px-6 py-10">
    <h1 class="text-2xl font-bold mb-2">{data.setLabel}</h1>

    <div class="mb-6 h-[400px] rounded-lg overflow-hidden">
        <MapLibre
            center={[36, 35]}
            zoom={4}
            class="h-full w-full"
            style="https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json"
        >
            {#each filteredItems as item}
                {#if item.latitude && item.longitude}
                    <DefaultMarker lngLat={[item.longitude, item.latitude]} />
                {/if}
            {/each}
        </MapLibre>
    </div>

    <Input
        bind:value={search}
        placeholder="Filter by name, object type, and material"
        class="mb-6 max-w-sm"
    />

    <h2 class="text-xl font-bold mb-4">Objects</h2>

    <Table.Root>
        <Table.Header>
            <Table.Row>
                <Table.Head>Name</Table.Head>
                <Table.Head>Object type</Table.Head>
                <Table.Head>Museum Number</Table.Head>
                <Table.Head>Full TEO Findspot</Table.Head>
                <Table.Head>Script</Table.Head>
                <Table.Head>Language</Table.Head>
                <Table.Head>Material</Table.Head>
            </Table.Row>
        </Table.Header>
        <Table.Body>
            {#each filteredItems as item}
                <Table.Row>
                    <Table.Cell>
                        <a href="/{item.uuid}" class="text-blue-600 hover:underline">
                            {item.name}
                        </a>
                    </Table.Cell>
                    <Table.Cell>{item.properties.find((prop: OchreProperty) => prop.label === 'Object type')?.value ?? ''}</Table.Cell>
                    <Table.Cell>{item.properties.find((prop: OchreProperty) => prop.label === 'Museum Number')?.value ?? ''}</Table.Cell>
                    <Table.Cell>{item.properties.find((prop: OchreProperty) => prop.label === 'Full TEO Findspot')?.value ?? ''}</Table.Cell>
                    <Table.Cell>{item.properties.find((prop: OchreProperty) => prop.label === 'Script')?.value ?? ''}</Table.Cell>
                    <Table.Cell>{item.properties.find((prop: OchreProperty) => prop.label === 'Language')?.value ?? ''}</Table.Cell>
                    <Table.Cell>{item.properties.find((prop: OchreProperty) => prop.label === 'Material')?.value ?? ''}</Table.Cell>
                </Table.Row>
            {/each}
        </Table.Body>
    </Table.Root>
</main>