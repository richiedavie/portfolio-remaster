<script lang="ts">
  import '../app.css';
  import Navbar from '$lib/components/Navbar.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <title>My Portfolio</title>
</svelte:head>

<Navbar />
{@render children()}
