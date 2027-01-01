<template>
  <main class="home">
    <HomeHero />

    <div class="shell">
      <div class="discovery">
        <section aria-labelledby="recent">
          <div class="heading">
            <h2 id="recent">
              <img :src="withBase('/xiaoba/meadow/notes.webp')" alt="" width="54" height="54" />
              <span>最近写下</span>
            </h2>
            <a class="more" :href="withBase('/blog/')">
              全部文章 <Icon :icon="arrowRight" aria-hidden="true" />
            </a>
          </div>
          <ul v-if="recentPosts.length">
            <li v-for="(post, index) in recentPosts" :key="post.url">
              <a class="post" :href="withBase(post.url)">
                <img :src="withBase(`/xiaoba/meadow/${stamps[index]}.webp`)" alt="" width="30" height="30" />
                <time :datetime="post.dateTime">{{ post.publishedText.replaceAll('/', '.') }}</time>
                <span class="post-title"><span v-for="(part, i) in post.title.split(/(?<=：)/)" :key="i">{{ part }}</span></span>
                <Icon :icon="arrowRight" aria-hidden="true" />
              </a>
            </li>
          </ul>
          <p v-else class="empty">还没有发布文章，可以先从下方精选内容开始阅读。</p>
        </section>

        <nav class="neighbors" aria-labelledby="neighbors">
          <h2 id="neighbors">
            <img :src="withBase('/xiaoba/meadow/sign.webp')" alt="" width="60" height="60" />
            <span>隔壁小屋</span>
          </h2>
          <ul>
            <li v-for="site in neighbors" :key="site.domain">
              <a class="neighbor" :href="'https://' + site.domain + '/'" target="_blank" rel="noopener noreferrer">
                <img :src="withBase(`/xiaoba/meadow/${site.image}.webp`)" alt="" width="66" height="66" />
                <span>{{ site.title }}<small>{{ site.domain }}</small></span>
                <Icon :icon="arrowUpRight" aria-hidden="true" />
                <span class="sr-only">（在新标签页打开）</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <nav class="topics" aria-labelledby="topics">
        <h2 id="topics">按主题浏览</h2>
        <a v-for="group in featuredGroups" :key="group.id" :href="withBase(group.url)">{{ group.title }}</a>
      </nav>

      <section class="block projects-block" aria-labelledby="projects">
        <div class="section-heading">
          <h2 id="projects">核心项目</h2>
          <a class="more" :href="withBase('/projects')">全部项目 <span aria-hidden="true">→</span></a>
        </div>
        <ul class="directory-list">
          <li v-for="project in coreProjects" :key="project.name">
            <div class="directory-line">
              <a :href="project.url" target="_blank" rel="noopener noreferrer">
                {{ project.name }}<span class="external-mark" aria-hidden="true">↗</span>
                <span class="sr-only">（在新标签页打开）</span>
              </a>
              <span class="post-summary" :title="project.description">{{ project.description }}</span>
            </div>
          </li>
        </ul>
      </section>

      <section class="block" aria-labelledby="featured">
        <div class="section-heading">
          <h2 id="featured">精选文章</h2>
          <a class="more" :href="withBase('/note/')">全部笔记 <span aria-hidden="true">→</span></a>
        </div>
        <div v-for="group in featuredGroups" :key="group.id" class="topic-group">
          <div class="topic-heading">
            <h3 :id="group.id">{{ group.title }}</h3>
            <a class="more" :href="withBase(group.url)">{{ group.moreText }} <span aria-hidden="true">→</span></a>
          </div>
          <ul class="directory-list">
            <li v-for="post in group.posts" :key="post.url">
              <div class="directory-line">
                <a :href="withBase(post.url)">{{ post.title }}</a>
                <span class="post-summary" :title="post.description">{{ post.description }}</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section class="block about-block" aria-labelledby="about">
        <div class="section-heading">
          <h2 id="about">关于小八博客</h2>
          <a class="more" :href="withBase('/about')">了解更多 <span aria-hidden="true">→</span></a>
        </div>
        <div class="prose">
          <p>你好，我是小八。这里是我整理计算机知识、记录 AI 开发实践的小窝。</p>
          <p>
            我希望把难懂的概念讲清楚，把零散的经验串起来：既关注 AI 应用怎么做，
            也认真补齐全栈开发与计算机基础。文章里有原理、有实践，也有学习过程中的思考。
          </p>
          <p>不求面面俱到，只求每次打开，都能带走一点真正理解的东西。</p>
        </div>
        <p class="about-links">
          <a :href="withBase('/ai/')">AI 应用开发路线</a>
          <a :href="withBase('/fullstack/')">全栈开发路线</a>
          <a href="https://github.com/ikunycj" target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span><span class="sr-only">（在新标签页打开）</span>
          </a>
        </p>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
import { Icon } from '@iconify/vue'
import arrowRight from '@iconify-icons/lucide/arrow-right'
import arrowUpRight from '@iconify-icons/lucide/arrow-up-right'
import HomeHero from './Components/HomeHero.vue'
import { data } from './home.data'

const { recentPosts } = data
const stamps = ['flower', 'star', 'laptop']
const neighbors = [
  { title: 'AI 开发笔记', domain: 'ai.xiaoba.blog', image: 'house-blue' },
  { title: 'Agent 教室', domain: 'agent.xiaoba.blog', image: 'house-pink' },
]

const coreProjects = [
  {
    name: 'xiaoba.blog',
    description: '小八博客的开源站点，记录内容组织、主题定制与博客搭建实践',
    url: 'https://github.com/ikunycj/xiaoba.blog',
  },
]

const featuredGroups = [
  {
    id: 'ai-development',
    title: 'AI 应用开发',
    url: '/ai/',
    moreText: '学习路线',
    posts: [
      {
        title: 'AI Coding 最佳实践（以 Codex 为例）',
        description: '把 AI 接入需求拆解、代码实现与迭代的开发流程',
        url: '/note/AI/AI Coding/AI Coding最佳实践（codex为例子）',
      },
      {
        title: 'Agent 是什么？',
        description: '从基本概念和常见组件开始，认识智能体的工作方式',
        url: 'https://ai.xiaoba.blog/agent/introduction',
      },
      {
        title: 'Prompt 工程',
        description: '从设计原则到常见模式，建立可复用的提示词方法',
        url: 'https://ai.xiaoba.blog/agent/prompt',
      },
      {
        title: 'RAG：从检索原理到工程评估',
        description: '串起分块、索引、检索、生成与评估的完整链路',
        url: 'https://ai.xiaoba.blog/agent/rag',
      },
      {
        title: 'Memory 系统怎么设计？',
        description: '理解记忆分层、写入、召回与更新策略',
        url: 'https://ai.xiaoba.blog/agent/memory',
      },
      {
        title: 'Building Effective Agents 解读',
        description: '阅读 Anthropic 的实践建议，理解 Agent 开发中的工程取舍',
        url: 'https://ai.xiaoba.blog/agent/effective-agents',
      },
    ],
  },
  {
    id: 'computer-science',
    title: '计算机基础',
    url: '/fullstack/#四、计算机基础',
    moreText: '基础目录',
    posts: [
      {
        title: '计算机网络八股',
        description: '梳理 HTTP、TCP/IP 等面试与实战绕不开的网络基础',
        url: 'https://ai.xiaoba.blog/interview/network',
      },
      {
        title: '算法复杂度',
        description: '理解时间与空间复杂度，学会分析算法的效率',
        url: 'https://ai.xiaoba.blog/algorithm/complexity',
      },
      {
        title: 'Redis 概念与安装',
        description: '从基本概念和环境安装开始，认识内存数据库',
        url: '/note/软件工程/数据库/Redis/1.Redis入门/1.Redis概念和下载安装',
      },
    ],
  },
  {
    id: 'fullstack-development',
    title: '全栈开发',
    url: '/fullstack/',
    moreText: '学习路线',
    posts: [
      {
        title: 'JavaScript 基础',
        description: '前端语言的地基，从语法、数据类型到常用特性',
        url: 'https://ai.xiaoba.blog/interview/js-basics',
      },
      {
        title: 'React Hooks',
        description: '理解函数式组件中的状态、副作用与逻辑复用',
        url: 'https://ai.xiaoba.blog/interview/react-hooks',
      },
      {
        title: 'Vue 基础',
        description: '从模板语法和响应式数据开始，逐步认识 Vue',
        url: 'https://ai.xiaoba.blog/interview/vue',
      },
      {
        title: 'Node.js 基础',
        description: '从运行环境、模块机制开始了解 JavaScript 服务端开发',
        url: 'https://ai.xiaoba.blog/fullstack/node',
      },
    ],
  },
  {
    id: 'development-tools',
    title: '开发工具与实践',
    url: '/fullstack/#五、开发工具',
    moreText: '工具目录',
    posts: [
      {
        title: 'Git 详细教程',
        description: '从提交、分支到团队协作，掌握常用的版本管理流程',
        url: '/note/工具/Git/Git详细教程',
      },
      {
        title: 'Linux 命令',
        description: '整理日常开发、服务器排查与运维常用的命令',
        url: '/note/软件工程/运维/Linux/Linux命令',
      },
      {
        title: '从 0 开始 Vibe Coding',
        description: '从需求文档到执行与测试，记录 AI 辅助开发的实践步骤',
        url: '/note/AI/AI Coding/从0开始Vibe Coding',
      },
    ],
  },
]
</script>

<style scoped>
.home {
  --ink: #402b30;
  --muted: #796366;
  --home-rule: #dcd3cd;
  --home-link: #116487;
  --marker-blue: #c5effd;
  --marker-yellow: #ffe087;
  --gutter: clamp(1.25rem, 4vw, 4rem);
  --hand: 'Chalkboard SE', 'Arial Rounded MT Bold', var(--xb-body-font);
  background: var(--surface-raised);
  color: var(--ink);
}

.dark .home {
  --ink: #fff5e8;
  --muted: #c7bfbe;
  --home-rule: #525665;
  --home-link: #98dcff;
  --marker-blue: #225875;
  --marker-yellow: #715329;
}

.shell {
  width: min(100% - 2 * var(--gutter), 73.5rem);
  margin-inline: auto;
  padding: clamp(1.75rem, 3vw, 3rem) 0 5rem;
}

.discovery {
  display: grid;
  grid-template-columns: minmax(0, 2.1fr) minmax(17.5rem, 1fr);
  gap: clamp(1.75rem, 3.8vw, 3.5rem);
}

.neighbors {
  padding-left: clamp(1.75rem, 3.8vw, 3.5rem);
  border-left: 2px dashed var(--home-rule);
}

.heading,
.discovery h2,
.section-heading,
.topic-heading {
  display: flex;
  align-items: center;
}

.heading,
.section-heading,
.topic-heading {
  justify-content: space-between;
  gap: 1rem;
}

.discovery h2 {
  height: 48px;
  font-size: 1.8125rem;
  font-weight: 800;
  gap: .5rem;
}

.discovery h2 img {
  width: 3.375rem;
  margin-left: -.25rem;
}

.discovery h2 span {
  position: relative;
  isolation: isolate;
}

.discovery h2 span::before {
  position: absolute;
  z-index: -1;
  inset: auto -3px 12%;
  height: .38em;
  border-radius: 8px;
  background: var(--marker-blue);
  content: '';
  transform: rotate(-1deg);
}

.neighbors h2 span::before {
  background: var(--marker-yellow);
}

.discovery ul {
  list-style: none;
  padding: 0;
  margin: 1.25rem 0 0;
}

.discovery .neighbors ul {
  margin-top: .75rem;
}

.discovery li + li {
  border-top: 2px dashed var(--home-rule);
}

.post,
.neighbor {
  display: grid;
  align-items: center;
  gap: 1.25rem;
  line-height: 1.5;
  font-weight: 650;
  font-size: 1.25rem;
  overflow-wrap: anywhere;
}

.post {
  grid-template-columns: 2rem 7.625rem 1fr 1.5rem;
  min-height: 4.8125rem;
  padding-block: .875rem;
}

.neighbor {
  grid-template-columns: 4.125rem 1fr 1.5rem;
  min-height: 6.5rem;
  gap: 1rem;
}

.post time,
.neighbor small {
  display: block;
  font-family: var(--hand);
  font-size: 1rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--muted);
}

.discovery .more {
  color: var(--muted);
  font-size: 1rem;
  font-weight: 600;
}

.discovery svg {
  font-size: 1.5rem;
}

.discovery a:hover,
.discovery a:focus-visible {
  color: var(--home-link);
}

@media (prefers-reduced-motion: no-preference) {
  .discovery svg,
  .neighbor img {
    transition: transform 180ms ease-out;
  }

  .post:hover svg,
  .more:hover svg {
    transform: translateX(4px);
  }

  .neighbor:hover img {
    transform: rotate(-5deg);
  }
}

.topics,
.block {
  margin-top: 3.5rem;
}

.topics {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  column-gap: 2rem;
  border-block: 2px dashed var(--home-rule);
  padding-block: 1rem;
}

.topics a,
.block a {
  color: var(--home-link);
  text-underline-offset: 4px;
}

.topics a {
  line-height: 44px;
  font-weight: 600;
}

.topics a:hover,
.block a:hover {
  text-decoration: underline;
}

.topics h2,
.block h2 {
  font-size: 1.375rem;
  font-weight: 750;
}

.section-heading {
  margin-bottom: 1rem;
}

.topic-group + .topic-group {
  margin-top: 1.5rem;
}

.topic-heading h3 {
  font-size: 1.125rem;
  font-weight: 700;
}

.directory-list {
  margin: 0;
  padding-left: 1.125rem;
  list-style: disc;
}

.directory-list li {
  font-size: 1rem;
  line-height: 1.8;
}

.directory-list li::marker {
  color: var(--muted);
  font-size: 0.75em;
}

.directory-line > a {
  font-weight: 650;
}

.directory-line {
  display: flex;
  align-items: baseline;
  min-width: 0;
}

.directory-line > a {
  display: inline-flex;
  min-height: 44px;
  flex-shrink: 0;
  align-items: center;
  max-width: 100%;
}

.post-summary {
  display: block;
  min-width: 0;
  overflow: hidden;
  color: var(--muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.directory-line .post-summary::before {
  content: '：';
  padding-inline: 0.25rem;
}

.external-mark {
  display: inline-block;
  margin-left: var(--space-1);
  font-size: 0.875rem;
  font-weight: 400;
}

.more {
  display: inline-flex;
  min-height: 44px;
  flex-shrink: 0;
  align-items: center;
  gap: var(--space-1);
  font-size: 0.875rem;
  line-height: 1.5;
}

.prose {
  max-width: 76ch;
  color: var(--muted);
  font-size: 1rem;
  line-height: 1.9;
}

.prose p {
  margin: 0;
}

.prose p + p {
  margin-top: var(--space-3);
}

.about-links {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-5);
  margin: var(--space-3) 0 0;
}

.about-links a {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: var(--space-1);
  font-size: 0.9375rem;
}

.empty {
  margin: var(--space-3) 0;
  color: var(--muted);
}

.home a:focus-visible {
  outline: 3px solid var(--primary-400);
  outline-offset: 4px;
  border-radius: 4px;
}


@media (min-width: 900px) and (max-width: 1100px) {
  .post {
    grid-template-columns: 2rem 6.5rem 1fr 1.375rem;
    gap: .625rem;
  }

  .neighbor {
    gap: .5rem;
    grid-template-columns: 3rem 1fr 1.375rem;
  }

  .post,
  .neighbor {
    font-size: 1.125rem;
  }

  .neighbor small {
    font-size: .875rem;
  }
}

@media (max-width: 899px) {
  .discovery {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }

  .neighbors {
    padding-left: 0;
    border-left: 0;
  }

  .neighbors ul {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 2rem;
  }

  .neighbors li + li {
    border: 0;
  }

  .directory-line {
    display: block;
  }

  .directory-line .post-summary::before {
    content: none;
  }

  .directory-list li {
    padding-bottom: .5rem;
  }
}

@media (max-width: 767px) {
  .shell {
    padding-top: .875rem;
  }

  .discovery h2 {
    font-size: 1.375rem;
    gap: .375rem;
  }

  .discovery h2 img {
    width: 42px;
  }

  .discovery .more {
    font-size: .875rem;
  }

  .discovery svg {
    font-size: 1.25rem;
  }

  .discovery ul,
  .discovery .neighbors ul {
    display: block;
    margin-top: 0;
  }

  .discovery li + li {
    border-top: 2px dashed var(--home-rule);
  }

  .post,
  .neighbor {
    min-height: 4.625rem;
    gap: .25rem .875rem;
    font-size: 1.0625rem;
  }

  .post {
    grid-template-columns: 1fr 1.25rem;
    padding: .6875rem 0;
  }

  .post img {
    display: none;
  }

  .post time {
    grid-area: 2 / 1;
  }

  .post svg {
    grid-area: 1 / 2 / 3;
  }

  .post-title span {
    display: inline-block;
    max-width: 100%;
    text-wrap: balance;
  }

  .neighbor {
    grid-template-columns: 3.125rem 1fr 1.25rem;
  }

  .post time,
  .neighbor small {
    font-size: .875rem;
  }

  .topics h2 {
    flex-basis: 100%;
  }

  .topics,
  .block {
    margin-top: 2.25rem;
  }
}
</style>
