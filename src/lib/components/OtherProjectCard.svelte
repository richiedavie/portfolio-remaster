<script lang="ts">
  import type { OtherProject } from '$lib/data/otherProjects';
  import { openPopup } from '$lib/stores/popup';

  let { project, index }: { project: OtherProject; index: number } = $props();

  function handleClick() {
    openPopup({
      mediaSrc: project.isVideo ? (project.videoSrc || project.image) : project.image,
      isVideo: project.isVideo || false,
      badge: project.badge,
      title: project.title,
      desc: project.description,
      submeta: project.submeta
    });
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  }
</script>

<article
  class="other-project-card other-project-card--{index + 1}"
  role="button"
  tabindex="0"
  onclick={handleClick}
  onkeydown={handleKeydown}
>
  <span class="project-badge">{project.badge}</span>
  <h3>{project.title}</h3>
</article>
