<script lang="ts">
  export let data: any;

  const SHOW_DEBUG = false;

  // 你的 load 返回结构是 { item: {...} }
  const item = data?.item ?? data?.data?.item ?? data?.data ?? data;

  const title =
    item?.identification?.label ??
    item?.name ??
    item?.label ??
    'Untitled';

  // ✅ 图片在 imageHref
  const imageUrl =
    item?.imageHref ??
    item?.images?.[0]?.url ??
    item?.images?.[0]?.uri ??
    item?.image?.url ??
    item?.image?.uri ??
    item?.thumbnail ??
    item?.thumbnailUrl ??
    null;

  const props: Record<string, string> = {};
  const arr = item?.properties;

  if (Array.isArray(arr)) {
    for (const p of arr) {
      const k = p?.label ?? p?.property?.label ?? p?.name ?? p?.key;
      const v =
        p?.value ??
        p?.propertyValue ??
        p?.content ??
        p?.text ??
        p?.uri ??
        p?.id;

      if (k && v !== undefined && v !== null && String(v).trim() !== '') {
        props[String(k)] = String(v);
      }
    }
  }
</script>

<main class="mx-auto max-w-3xl px-6 py-10">
  <a class="text-sm text-muted-foreground hover:underline" href="/">← Back to list</a>

  {#if SHOW_DEBUG}
    <pre class="mt-4 max-h-[280px] overflow-auto rounded-lg border bg-white p-4 text-xs">
{JSON.stringify(data, null, 2)}
    </pre>
    <pre class="mt-4 max-h-[280px] overflow-auto rounded-lg border bg-white p-4 text-xs">
{JSON.stringify(item, null, 2)}
    </pre>
  {/if}

  <h1 class="mt-6 text-4xl font-semibold tracking-tight">{title}</h1>

  <div class="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
    {#if imageUrl}
      <img
        src={imageUrl}
        alt={title}
        class="mx-auto max-h-[360px] w-auto rounded-xl object-contain"
      />
    {:else}
      <p class="text-sm text-muted-foreground">[ No image available ]</p>
    {/if}

    {#if Object.keys(props).length > 0}
      <div class="mt-6 grid gap-3 text-sm">
        {#each Object.entries(props) as [k, v]}
          <div class="grid grid-cols-1 gap-1 sm:grid-cols-[220px_1fr]">
            <div class="font-semibold">{k}</div>
            <div class="break-words text-muted-foreground">{v}</div>
          </div>
        {/each}
      </div>
    {:else}
      <p class="mt-6 text-sm text-muted-foreground">[ No properties found in this item ]</p>
    {/if}
  </div>
</main>