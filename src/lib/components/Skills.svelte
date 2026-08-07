<script lang="ts">
  import { skills } from '$lib/data/skills';
</script>

<section id="skills" class="container my-5">
  <h2>Skills</h2>
  <div class="skill-grid">
    {#each skills as skill}
      <div class="skill-box">
        <i class="{skill.icon} fa-2x mb-3"></i>
        <h4>{skill.title}</h4>
        <p>{skill.description}</p>
      </div>
    {/each}
  </div>
</section>
