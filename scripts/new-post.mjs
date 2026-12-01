#!/usr/bin/env node
/**
 * 新建文章脚本
 * 用法：npm run new-post "文章标题"
 *
 * 功能：
 * 1. 自动创建文章文件夹（src/content/posts/文章slug/）
 * 2. 生成带 frontmatter 的 index.md（默认 draft: true）
 * 3. 文件夹名由标题自动转换为 kebab-case
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const postsDir = path.join(__dirname, '..', 'src', 'content', 'posts');

// 获取命令行参数
const args = process.argv.slice(2);
const title = args[0];

if (!title) {
  console.error('❌ 请提供文章标题');
  console.error('用法：npm run new-post "文章标题"');
  process.exit(1);
}

// 将标题转换为 kebab-case 的 slug
function toSlug(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\w\u4e00-\u9fa5-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const slug = toSlug(title);

if (!slug) {
  console.error('❌ 无法生成有效的文件夹名，请检查标题');
  process.exit(1);
}

const postDir = path.join(postsDir, slug);
const mdPath = path.join(postDir, 'index.md');

// 检查文件夹是否已存在
if (fs.existsSync(postDir)) {
  console.error(`❌ 文章文件夹已存在：src/content/posts/${slug}/`);
  process.exit(1);
}

// 创建文件夹
fs.mkdirSync(postDir, { recursive: true });

// 生成当前日期
const today = new Date();
const dateStr = today.toISOString().split('T')[0];

// 生成 frontmatter 内容
const frontmatter = `---
title: "${title}"
description: "在这里填写文章简介"
pubDate: ${dateStr}
tags: []
draft: true
---

在这里开始写你的文章内容...

## 小标题

正文内容...
`;

// 写入 index.md
fs.writeFileSync(mdPath, frontmatter, 'utf-8');

console.log(`✅ 文章创建成功！`);
console.log(`   文件夹：src/content/posts/${slug}/`);
console.log(`   文件：  src/content/posts/${slug}/index.md`);
console.log(``);
console.log(`📝 提示：`);
console.log(`   - 默认 draft: true（草稿状态，不会出现在生产构建中）`);
console.log(`   - 文章写完后，把 draft 改为 false 即可发布`);
console.log(`   - 配图放在同一文件夹下，使用相对路径引用，如：![图片](./image.jpg)`);
