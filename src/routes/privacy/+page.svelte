<script lang="ts">
  import { asset, resolve } from '$app/paths'
  import { asking } from '$lib/analytics.svelte'
  import Analytics from '$lib/components/marketing/Analytics.svelte'

  const EMAIL = 'oliver@ferma.in'
</script>

<svelte:head>
  <title>Privacy · Floorplan</title>
</svelte:head>

<Analytics />

<div class="min-h-dvh bg-background text-foreground">
  <header class="border-b-[1.5px] border-rule">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
      <a href={resolve('/')} class="block py-1.5" aria-label="Fermain Floorplan, home">
        <img src={asset('/brand/floorplan.svg')} alt="" width="155" height="32" class="block dark:hidden" />
        <img src={asset('/brand/floorplan-dark.svg')} alt="" width="155" height="32" class="hidden dark:block" />
      </a>
      <a href={resolve('/')} class="py-2.5 text-[15px] hover:underline">Back to the front page</a>
    </div>
  </header>

  <!-- DRAFT, not yet read by a lawyer. -->
  <main class="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16 lg:px-12">
    <div class="legal">
      <h1>Privacy</h1>
      <p><small>Last changed 21 December 2026</small></p>
      <p>The short of it: what you draw stays on your machine. If you agree, we count visits to the front page.</p>

      <h3>Who we are</h3>
      <p>
        Floorplan is made by Fermain, a software studio in South Africa. You can reach us at
        <a href="mailto:{EMAIL}">{EMAIL}</a>, or by post at 4a Church St, Durban, 4339, KZN, South Africa.
      </p>

      <h3>Your plans</h3>
      <p>
        Your projects and settings are kept in your own browser. We do not get them and cannot see them. There is no
        account, and the site has no forms. If you clear your browser's storage your projects go with it, so keep a
        backup from Settings.
      </p>

      <h3>Counting visits</h3>
      <p>
        If you agree, we use Google Analytics to see how many people visit the front page and this one, and how they
        found them. It sets cookies in your browser to tell one visit from the next, and tells Google which of those
        pages you open, what kind of device you use and roughly where you are. We keep what it records about a visit
        for fourteen months.
      </p>
      <p>
        It does not run in the app itself, so Google is not told what you draw. Nothing is fetched from Google unless
        you agree, and Floorplan works the same if you decline. Your answer is kept in your own browser. If you change
        your mind, the cookies are removed and the counting stops.
      </p>
      <p><button type="button" onclick={() => (asking.now = true)}>Change your choice about analytics</button></p>
      <p>There is no advertising on this site, and we have turned off Google's advertising features.</p>

      <h3>Others who see your visit</h3>
      <p>
        Loading any web page shows your internet address to whoever serves it. This site's pages are served by GitHub,
        which keeps its own short-lived logs under its own policy. We do not get them and could not match them to you.
        Unless you agree to Google Analytics, nothing is fetched from anyone else.
      </p>

      <h3>Your rights</h3>
      <p>
        You can ask us what we hold about you, ask us to correct it, or ask us to delete it, at any time and without
        giving a reason. South Africa's Protection of Personal Information Act gives you these rights, and the data
        protection law of the European Union and the United Kingdom gives much the same to people there. If you think
        we have handled your details wrongly you can complain to South Africa's Information Regulator, or to the data
        protection authority where you live.
      </p>

      <h3>Changes</h3>
      <p>If this notice changes, the date at the top of this page changes with it.</p>
    </div>
  </main>
</div>
