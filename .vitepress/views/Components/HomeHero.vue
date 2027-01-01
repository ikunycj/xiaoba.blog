<template>
  <header class="meadow">
    <div class="scene">
      <h1>
        <img :src="withBase('/xiaoba/meadow/wordmark.webp')" width="1356" height="440"
          alt="小八博客" fetchpriority="high" />
      </h1>
      <p>写写代码，记记生活，偶尔去讨伐。</p>
      <picture>
        <source media="(max-width: 559px), (max-width: 767px) and (orientation: portrait)"
          :srcset="withBase('/xiaoba/meadow/xiaoba-small.webp')"
          width="688" height="418" />
        <img :src="withBase('/xiaoba/meadow/xiaoba.webp')" width="1208" height="862"
          alt="小八笑着跑过草地，说「写完啦！」" fetchpriority="high" />
      </picture>
    </div>
  </header>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<style scoped>
.meadow {
  position: relative;
  background: var(--meadow) center / 100% 100% no-repeat;
}

/* 保持原稿的 1440 × 576 和 390 × 456 构图，宽屏只延展远景。 */
.scene {
  position: relative;
  width: min(100%, 100rem, max(48rem, 165svh));
  aspect-ratio: 1440 / 576;
  margin-inline: auto;
}

.scene h1,
.scene picture,
.scene p {
  position: absolute;
  margin: 0;
}

.scene h1 {
  left: 6.67%;
  top: 19.1%;
  width: 47.08%;
}

.scene picture {
  left: 51.94%;
  top: 15.45%;
  width: 41.94%;
}

.scene img {
  display: block;
  width: 100%;
  height: auto;
}

.scene p {
  left: 31%;
  top: 62%;
  transform: translate(-50%, -50%);
  white-space: nowrap;
  font-size: 1.4375rem;
  font-weight: 650;
}

.dark .scene img {
  filter: brightness(.9);
}

@media (max-width: 1250px), (max-height: 730px) {
  .scene p {
    font-size: 1.125rem;
  }
}

@media (max-width: 1000px), (max-height: 600px) {
  .scene p {
    font-size: .9375rem;
  }
}

@media (max-width: 767px) {
  .scene p {
    font-size: .875rem;
  }
}

@media (max-width: 559px), (max-width: 767px) and (orientation: portrait) {
  .meadow {
    background-image: url('/xiaoba/meadow/field-small.webp');
  }

  .dark .meadow {
    background-image: url('/xiaoba/meadow/field-small-night.webp');
  }

  .scene {
    width: min(100%, 29rem);
    aspect-ratio: 390 / 456;
  }

  .scene h1 {
    width: 90%;
    top: 13.4%;
    left: 3.2%;
  }

  .scene picture {
    top: 44.52%;
    left: 11.54%;
    width: 88.2%;
  }

  .scene p {
    top: 42.3%;
    left: 50%;
    font-size: 1rem;
  }
}
</style>
