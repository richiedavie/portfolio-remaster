<script lang="ts">
  import { experiences } from '$lib/data/experience';
</script>

<section id="experience">
  <div class="container">
    <h1 class="page-title">Experiences</h1>
    <div class="experience-grid">
      {#each experiences as exp}
        <article class="experience-box">
          <h4>{exp.title}</h4>
          <time>{exp.date}</time>
          <p>{exp.description}</p>
        </article>
      {/each}
    </div>
  </div>
</section>
