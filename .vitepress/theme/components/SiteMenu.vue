<template>
  <div
    class="site-links"
    :class="{ mobile: screenMenu }"
    :style="{ '--section': section }"
    @keydown.esc="closeSubmenu"
  >
    <div
      v-for="(item, index) in links"
      :key="item.href"
      class="site-item"
      @focusout="onFocusOut"
      @pointerleave="closeOnMouseLeave"
    >
      <a
        :href="withBase(item.href)"
        :aria-current="section === index ? 'page' : undefined"
        @click="navigate"
      >{{ item.label }}</a>
      <template v-if="item.more">
        <button
          v-if="!screenMenu"
          type="button"
          :aria-label="item.label + '的更多链接'"
          :aria-expanded="expanded === index"
          :aria-controls="'site-submenu-' + index"
          @click="expanded = expanded === index ? -1 : index"
        >
          <Icon :icon="chevronDown" aria-hidden="true" />
        </button>
        <div v-show="screenMenu || expanded === index" class="submenu" :id="screenMenu ? undefined : 'site-submenu-' + index">
          <a
            v-for="link in item.more"
            :key="link.href"
            :href="withBase(link.href)"
            :target="link.href.startsWith('https:') ? '_blank' : undefined"
            rel="noopener noreferrer"
            @click="navigate"
          >{{ link.label }}</a>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { Icon } from '@iconify/vue'
import chevronDown from '@iconify-icons/lucide/chevron-down'

const props = defineProps<{ screenMenu?: boolean }>()
const route = useRoute()
const closeScreen = inject<() => void>('close-screen')
const expanded = ref(-1)

const links = [
  { label: '首页', href: '/', paths: ['', 'home'] },
  { label: '文章', href: '/blog/', paths: ['blog', 'share'] },
  {
    label: '笔记', href: '/note/', paths: ['note', 'ai', 'fullstack'],
    more: [
      { label: '小八 AI · 学习路线', href: 'https://ai.xiaoba.blog/roadmap/' },
      { label: 'AI 应用开发', href: '/ai/' },
      { label: '全栈开发', href: '/fullstack/' },
    ],
  },
  { label: '项目', href: '/projects', paths: ['projects'] },
  {
    label: '关于', href: '/about', paths: ['about'],
    more: [{ label: 'GitHub', href: 'https://github.com/ikunycj/xiaoba.blog' }],
  },
]

const section = computed(() => {
  const first = route.path.slice(withBase('/').length).split('/')[0].replace(/\.html$/, '')
  return links.findIndex(item => item.paths.includes(first))
})

watch(() => route.path, () => { expanded.value = -1 })

function navigate() {
  expanded.value = -1
  if (props.screenMenu) closeScreen?.()
}

function closeSubmenu(event: KeyboardEvent) {
  if (expanded.value < 0) return
  const menu = event.currentTarget as HTMLElement
  menu.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus()
  expanded.value = -1
}

function onFocusOut(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    expanded.value = -1
  }
}

function closeOnMouseLeave(event: PointerEvent) {
  if (event.pointerType === 'mouse') expanded.value = -1
}
</script>

<style scoped>
.site-links {
  --step: clamp(4.5rem, 6.9vw, 6.75rem);
  position: relative;
  display: flex;
  isolation: isolate;
  color: var(--sky-ink);
  font-size: 1.1875rem;
  font-weight: 750;
}

.site-links:not(.mobile):has([aria-current])::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: calc(50% + 4px);
  left: calc(var(--step) / 2 - 24px);
  width: 48px;
  height: 10px;
  border-radius: 8px;
  background: var(--sky-marker);
  transform: translateX(calc(var(--section) * var(--step))) rotate(-3deg);
}

.site-item {
  position: relative;
  width: var(--step);
  display: grid;
  justify-items: center;
}

.site-item > a,
.site-item button {
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
}

.site-item button {
  position: absolute;
  z-index: 1;
  left: calc(50% + 22px);
  min-width: 28px;
  font-size: 15px;
}

button[aria-expanded="true"] svg {
  transform: rotate(180deg);
}

.submenu {
  position: absolute;
  top: 100%;
  min-width: 10rem;
  padding: .375rem;
  background: var(--surface-raised);
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow: 0 8px 20px #33242c14;
  color: var(--text-primary);
  font-size: .9375rem;
  font-weight: 550;
}

.submenu a {
  display: block;
  padding-inline: .75rem;
  line-height: 44px;
}

.site-item a:hover,
.site-item button:hover {
  color: var(--accent-fg);
}

.dark .site-item a:hover,
.dark .site-item button:hover {
  color: #98dcff;
}

.mobile {
  display: block;
  color: var(--text-primary);
}

.mobile .site-item {
  display: block;
  width: auto;
  justify-items: normal;
  padding-block: .4rem;
  border-bottom: 1px dashed var(--border);
}

.mobile .site-item > a {
  width: 100%;
  justify-items: start;
}

.mobile [aria-current] {
  text-decoration: underline .3em var(--sky-marker);
  text-underline-offset: .1em;
}

.mobile .submenu {
  position: static;
  width: 100%;
  text-align: left;
  padding: 0;
  border: 0;
  background: none;
  box-shadow: none;
  color: var(--text-secondary);
}

@media (max-width: 1000px) {
  .site-links {
    font-size: 1rem;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .site-links::before {
    transition: transform 260ms cubic-bezier(.2, .8, .23, 1);
  }
}
</style>
