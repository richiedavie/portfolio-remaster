<script lang="ts">
  import { browser } from '$app/environment';
  import { onMount } from 'svelte';

  let mobileOpen = $state(false);
  let activeId = $state('hero');

  const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#other-projects', label: 'Other Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' }
  ];

  function smoothScroll(e: MouseEvent, id: string) {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target && browser) {
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
    mobileOpen = false;
  }

  onMount(() => {
    function setActive() {
      if (!browser) return;
      const scrollY = window.scrollY + 120;
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(sec => {
        const el = sec as HTMLElement;
        if (scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          activeId = sec.id;
        }
      });
    }

    window.addEventListener('scroll', setActive);
    setActive();

    return () => {
      window.removeEventListener('scroll', setActive);
    };
  });
</script>

<div class="navbar-wrapper">
  <nav class="navbar">
    <div class="logo">My Web Portfolio</div>
    <ul class="nav-links" class:active={mobileOpen}>
      {#each navLinks as link}
        <li>
          <a
            href={link.href}
            class:active={activeId === link.href.slice(1)}
            onclick={(e) => smoothScroll(e, link.href.slice(1))}
          >
            {link.label}
          </a>
        </li>
      {/each}
    </ul>
    <button
      class="menu-toggle"
      onclick={() => mobileOpen = !mobileOpen}
      aria-label="Toggle menu"
    >
      ☰
    </button>
  </nav>
</div>
