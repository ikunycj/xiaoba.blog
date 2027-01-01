<template>
  <header class="chapter-hero">
    <div class="chapter-scene">
      <div class="chapter-copy">
        <h1 :id="chapter + '-title'">
          <img :src="withBase('/xiaoba/meadow/' + chapter + '-title.webp')" :alt="page.title"
            width="1064" height="312" fetchpriority="high" />
        </h1>
        <p>{{ page.subtitle }}</p>
        <nav :aria-label="page.title + '快捷入口'">
          <a v-for="link in page.links" :key="link.href" :href="withBase(link.href)"
            :target="link.href.startsWith('https:') ? '_blank' : undefined" rel="noopener noreferrer">
            {{ link.text }}
            <Icon :icon="link.href.startsWith('https:') ? arrowUpRight : arrowRight" aria-hidden="true" />
          </a>
        </nav>
      </div>
      <img class="chapter-art" :src="withBase('/xiaoba/meadow/' + chapter + '-scene.webp')"
        :alt="page.scene" width="1120" height="620" fetchpriority="high" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { Icon } from '@iconify/vue'
import arrowRight from '@iconify-icons/lucide/arrow-right'
import arrowUpRight from '@iconify-icons/lucide/arrow-up-right'

const pages = {
  blog: {
    title: '博客文章',
    subtitle: '把写代码时踩过的坑，写成下一篇文章。',
    scene: '小八抱着大铅笔写日记，纸飞机从书页旁飞过。',
    links: [
      { text: '返回首页', href: '/' },
      { text: '浏览笔记', href: '/note/' },
    ],
  },
  notes: {
    title: '学习抽屉',
    subtitle: '学到的新知识，分门别类收进抽屉。',
    scene: '小八拉开彩色抽屉，找到一张画着花的笔记卡。',
    links: [
      { text: '浏览 AI 笔记', href: '/note/AI/' },
      { text: '浏览编程语言', href: '/note/编程语言/' },
    ],
  },
  projects: {
    title: '我的项目',
    subtitle: '从第一行代码，到第一次上线。',
    scene: '小八正对着电脑敲代码，身旁的小火箭升空了。',
    links: [
      { text: 'GitHub 主页', href: 'https://github.com/ikunycj' },
      { text: '读博客文章', href: '/blog/' },
    ],
  },
  about: {
    title: '关于小八',
    subtitle: '你好，我是小八。欢迎来我的小窝！',
    scene: '小八站在蓝屋顶的小屋前，笑着挥手。',
    links: [
      { text: '读最近的文章', href: '/blog/' },
      { text: '在 GitHub 找到我', href: 'https://github.com/ikunycj' },
    ],
  },
}

const props = defineProps<{ chapter: keyof typeof pages }>()
const page = computed(() => pages[props.chapter])
</script>

<style scoped>
.chapter-hero {
  background: url('/xiaoba/meadow/valley.webp') center / 100% 100% no-repeat;
  color: var(--sky-ink);
  padding-top: var(--vp-nav-height);
}

.dark .chapter-hero {
  background-image: url('/xiaoba/meadow/valley-night.webp');
}

.chapter-scene {
  width: min(94%, 76rem);
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  justify-items: center;
  margin-inline: auto;
  padding-block: 8px 20px;
}

.chapter-copy {
  text-align: center;
  width: 100%;
  padding-bottom: 28px;
}

.chapter-copy h1 {
  width: min(90%, 30rem);
  margin: 0 auto;
}

.chapter-copy img,
.chapter-art {
  display: block;
  width: 100%;
  height: auto;
}

.chapter-art {
  max-width: 35rem;
}

.dark .chapter-hero img {
  filter: brightness(.92);
}

.chapter-copy p {
  margin: 12px 0;
  font-size: 1.1875rem;
  font-weight: 650;
  line-height: 1.6;
  text-wrap: balance;
}

.chapter-copy nav {
  display: flex;
  justify-content: center;
  gap: 2rem;
}

.chapter-copy a {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  color: inherit;
  font-weight: 700;
}

.chapter-copy a::before {
  position: absolute;
  z-index: -1;
  inset: 58% -3px auto;
  height: 8px;
  content: '';
  background: var(--sky-marker);
  border-radius: 65% 25% 48% 26%;
  transform: rotate(-1deg);
}

.chapter-copy a:hover::before {
  height: 12px;
}

.chapter-copy svg {
  font-size: 1.2em;
}

@media (max-width: 1000px) {
  .chapter-copy p {
    margin: 8px 0 2px;
    font-size: 1rem;
  }

  .chapter-copy nav {
    gap: 1.25rem;
    font-size: .9375rem;
  }
}

@media (max-width: 720px) {
  .chapter-hero {
    background-image: url('/xiaoba/meadow/field-small.webp');
  }

  .dark .chapter-hero {
    background-image: url('/xiaoba/meadow/field-small-night.webp');
  }

  .chapter-scene {
    width: min(100% - 1rem, 26rem);
    grid-template-columns: 1fr;
    padding-block: 0 12px;
  }

  .chapter-copy {
    padding-bottom: 0;
  }

  .chapter-copy h1 {
    width: min(86%, 20rem);
  }

  .chapter-copy p {
    font-size: .9375rem;
    margin-bottom: 0;
  }

  .chapter-art {
    width: min(95%, 22rem);
    margin-top: 6px;
  }
}
</style>
