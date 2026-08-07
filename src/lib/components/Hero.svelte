<script lang="ts">
  import { onMount } from 'svelte';

  const fullText = "Hey Folks, I'm Jer!";
  let typedText = $state('');

  onMount(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        typedText = fullText.slice(0, i + 1);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  });
</script>

<section id="hero">
  <div class="profile-container">
    <div class="text-container">
      <span class="hero-eyebrow">Web Developer &amp; Creator</span>
      <h1>
        {typedText}<span class="typing-cursor"></span>
      </h1>
      <div class="hero-divider"></div>
      <p class="hero-subtitle">welcome to my Portfolio :)</p>
      <p class="hero-subtitle">feel free to check my portfolio below here!</p>
      <div class="hero-button-group">
        <a href="#about" class="hero-button">See more!</a>
        <a href="/CV ATS Jeremy Mauretz.pdf" class="hero-button hero-button--secondary" target="_blank" rel="noopener">
          See full portofolio
        </a>
      </div>
    </div>
    <img src="/images/Kyouko.jpeg" alt="Profile Image" class="profile-pic" />
  </div>
</section>
