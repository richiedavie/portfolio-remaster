<script lang="ts">
  import OtherProjectCard from './OtherProjectCard.svelte';
  import { otherProjects } from '$lib/data/otherProjects';
</script>

<section id="other-projects">
  <div class="section-heading">
    <h2>Other Projects</h2>
    <p>These are smaller custom experiments and creative pieces that explore a more personal visual direction outside the main portfolio.</p>
  </div>
  <div class="other-project-grid">
    {#each otherProjects as project, i}
      <OtherProjectCard {project} index={i} />
    {/each}
  </div>
</section>
