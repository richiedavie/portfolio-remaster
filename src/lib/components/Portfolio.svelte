<script lang="ts">
  import PortfolioItem from './PortfolioItem.svelte';
  import { portfolioItems } from '$lib/data/portfolio';
</script>

<section id="portfolio" class="container my-5">
  <h2 class="text-center mb-5">Portfolio</h2>
  <div class="portfolio-grid">
    {#each portfolioItems as item}
      <PortfolioItem {item} />
    {/each}
  </div>
</section>
