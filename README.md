# 个人网站（现代极简风 · React + Vite + TypeScript）

这是一个定位为**综合型个人主页**的现代极简风站点，包含：
- **首屏展示（Hero）**：开放状态胶囊、个人标语、身份标签、核心行动按钮、一键复制邮箱与带实时时钟的个人名片卡
- **关于我（About）**：个人简介、创作理念、经历时间线与分组技术栈
- **精选作品集（Projects）**：按分类筛选、现代极简矢量封面（支持替换为真实截图）与点击可展开的完整案例详情弹窗
- **文章与动态（Articles）**：分类筛选、编辑式列表与站内完整文章阅读弹窗
- **联系方式（Contact）**：一键复制邮箱/微信、社交链接卡片与快捷邮件留言表单
- **明暗主题切换**：支持跟随系统偏好、手动一键切换，并记忆在 `localStorage` 中无首屏闪烁

## 快速开始

在项目根目录（`personal-website`）下运行：

```bash
npm.cmd install
npm.cmd run dev
```

构建生产版本：

```bash
npm.cmd run build
```

## 如何替换成你的真实个人资料

所有文案、个人信息、作品集、文章与社交链接都已集中在唯一配置文件中：

- 编辑 `src/data/siteConfig.ts`
- 如需更换个人头像或项目截图，把图片放到 `public/images/`，并在 `siteConfig.ts` 中填写对应路径（例如 `avatarUrl: '/images/avatar.jpg'` 或 `coverImage: '/images/project-1.png'`）
- 如需调整强调色或明暗配色，编辑 `src/styles/tokens.css` 中的 CSS 变量即可

## 部署建议

运行 `npm.cmd run build` 会生成纯静态 `dist/` 目录，可直接部署至：
- **Vercel / Netlify / Cloudflare Pages**：关联 Git 仓库，构建命令填 `npm run build`，输出目录填 `dist`
- **GitHub Pages**：推送 `dist/` 或使用 GitHub Actions 自动部署
