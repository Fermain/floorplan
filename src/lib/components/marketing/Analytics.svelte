<script lang="ts">
  import { onMount } from 'svelte'
  import { beforeNavigate } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { asking, choose, live, start, stop } from '$lib/analytics.svelte'

  // Put on the public pages only. Google's script counts every address the page moves to, so the app is opened
  // as a page of its own, without it.
  const COUNTED = ['/', '/privacy']

  onMount(start)

  beforeNavigate((move) => {
    if (!live() || move.willUnload || !move.to || COUNTED.includes(move.to.route.id ?? '')) return
    if (move.type === 'popstate') return stop()
    move.cancel()
    location.href = move.to.url.href
  })

  const button = 'min-h-11 flex-1 border-[1.5px] border-rule px-4 font-semibold hover:bg-accent'
</script>

{#if asking.now}
  <section
    aria-label="Analytics"
    class="fixed right-4 bottom-4 z-50 w-[min(400px,calc(100vw-2rem))] border-[1.5px] border-rule bg-card p-5 text-[15px] text-foreground"
  >
    <p class="m-0 leading-normal">
      May we count your visit? We use Google Analytics to see how people find this page. It sets cookies, and nothing
      loads unless you agree. Your plans are never counted.
      <a href={resolve('/privacy')} class="underline underline-offset-4">Privacy</a>
    </p>
    <div class="mt-4 flex gap-3">
      <button type="button" class={button} onclick={() => choose('granted')}>Accept</button>
      <button type="button" class={button} onclick={() => choose('denied')}>Decline</button>
    </div>
  </section>
{/if}
