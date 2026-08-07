<script lang="ts">
  import { browser } from '$app/environment';
  import { onMount } from 'svelte';
  import { popupContent, closePopup } from '$lib/stores/popup';

  onMount(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && $popupContent) {
        closePopup();
      }
    }

    if (browser) {
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
  });

  $effect(() => {
    if (browser) {
      if ($popupContent) {
        document.body.classList.add('popup-open');
      } else {
        document.body.classList.remove('popup-open');
      }
    }
  });

  function onBackdropClick(e: MouseEvent) {
    if (e.target === e.currentTarget) {
      closePopup();
    }
  }
</script>

{#if $popupContent}
  <div
    class="image-popup is-open"
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    onclick={onBackdropClick}
  >
    <div class="image-popup-panel" onclick={(e) => e.stopPropagation()}>
      <button class="image-popup-close" type="button" onclick={closePopup} aria-label="Close">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <div class="image-popup-content">
        <div class="popup-media-container">
          {#if $popupContent.isVideo}
            <video
              src={$popupContent.mediaSrc}
              controls
              autoplay
              muted
            ></video>
          {:else}
            <img src={$popupContent.mediaSrc} alt={$popupContent.title || 'Project Preview'} />
          {/if}
        </div>
        <div class="popup-details">
          {#if $popupContent.badge}
            <span class="popup-badge">{$popupContent.badge}</span>
          {/if}
          {#if $popupContent.title}
            <h3>{$popupContent.title}</h3>
          {/if}
          {#if $popupContent.desc}
            <p class="popup-desc">{$popupContent.desc}</p>
          {/if}
          {#if $popupContent.submeta}
            <div class="popup-submeta">{$popupContent.submeta}</div>
          {/if}
        </div>
      </div>
    </div>
  </div>
{/if}
