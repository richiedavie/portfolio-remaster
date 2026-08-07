<script lang="ts">
  import type { PortfolioItem } from '$lib/data/portfolio';
  import { openPopup } from '$lib/stores/popup';

  let { item }: { item: PortfolioItem } = $props();
</script>

<div class="portfolio-item">
  <h4 class="fw-bold">{item.title}</h4>
  <p class="text-muted">{item.date}</p>
  <div class="project-description">
    <p>{item.description}</p>
  </div>
  {#if item.media.type === 'video'}
    <video
      class="img-fluid rounded mt-3"
      muted
      loop
      autoplay
      playsinline
      preload="metadata"
      onclick={() => {
        const isVideo = item.media.type === 'video';
        openPopup({
          mediaSrc: item.media.src,
          isVideo,
          badge: 'MAIN PORTFOLIO',
          title: item.title,
          desc: item.description,
          submeta: item.date
        });
      }}
    >
      <source src={item.media.src} type="video/mp4" />
    </video>
  {:else}
    <button
      type="button"
      class="portfolio-media-btn"
      onclick={() => {
        const isVideo = item.media.type === 'video';
        openPopup({
          mediaSrc: item.media.src,
          isVideo,
          badge: 'MAIN PORTFOLIO',
          title: item.title,
          desc: item.description,
          submeta: item.date
        });
      }}
    >
      <img
        src={item.media.src}
        alt={item.title}
        class="img-fluid rounded mt-3"
      />
    </button>
  {/if}
</div>
