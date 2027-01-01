import { h, watch } from 'vue'
import { inBrowser, useData, useRoute, type Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './tailwind.css'
import './pages.css'
import './navigation.css'

// 页面级 layout：frontmatter 里写 `layout: <Name>` 即可，
// 组件实现全部留在 .vitepress/ 内，保证 content/ 里只有纯 markdown。
import XiaobaHome from '../views/index.vue'
import ChapterHero from '../views/Components/ChapterHero.vue'
import XiaobaProjects from '../views/Project.vue'
import XiaobaBlogIndex from '../views/Blog/index.vue'
import XiaobaShare from '../views/Share/index.vue'

import Mycomponent from './components/Mycomponent.vue'
import GiscusComments from './components/GiscusComments.vue'
import ReadingProgress from './components/ReadingProgress.vue'
import BackToTop from './components/BackToTop.vue'
import NotFound from './components/NotFound.vue'
import SiteMenu from './components/SiteMenu.vue'

export default {
  extends: DefaultTheme,
  setup() {
    if (!inBrowser) return
    const { frontmatter } = useData()
    watch(() => frontmatter.value.movedTo, target => {
      if (target) location.replace(target + location.search + location.hash)
    }, { immediate: true })

    const route = useRoute()
    watch(() => route.path, (_, __, onCleanup) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // 只动正文，保留页头插画、文档侧栏和目录的位置。
      const content = document.querySelector('#VPContent .chapter-hero + *')
        ?? document.querySelector('#VPContent > .home .shell, #VPContent > .VPDoc .content-container, #VPContent > :not(.home, .VPDoc)')
      if (!content) return

      // 跨页锚点会用正文坐标计算滚动距离。
      const animation = content.animate([
        { opacity: 0.35, transform: location.hash ? 'none' : 'translateY(6px)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 200, easing: 'cubic-bezier(.2, .75, .25, 1)' })
      onCleanup(() => animation.cancel())
    }, { flush: 'post' })
  },
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'layout-top': () => h(ReadingProgress),
      'page-top': () => {
        const { chapter } = useData().frontmatter.value
        return chapter && h(ChapterHero, { chapter })
      },
      'not-found': () => h(NotFound),
      'doc-after': () => h(GiscusComments),
      'layout-bottom': () => h(BackToTop),
    }),
  enhanceApp({ app }) {
    app.component('SiteMenu', SiteMenu)
    app.component('MyComponent', Mycomponent)
    // 具名 layout（由 frontmatter.layout 解析）
    app.component('XiaobaHome', XiaobaHome)
    app.component('XiaobaProjects', XiaobaProjects)
    app.component('XiaobaBlogIndex', XiaobaBlogIndex)
    app.component('XiaobaShare', XiaobaShare)
  },
} satisfies Theme
