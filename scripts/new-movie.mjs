#!/usr/bin/env node
/**
 * 新建观影记录脚本
 * 用法：npm run new "电影名称"
 *
 * 功能：
 * 1. 自动创建电影文件夹（src/content/posts/电影slug/）
 * 2. 生成带 frontmatter 的 index.md（默认 draft: true）
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const postsDir = path.join(__dirname, '..', 'src', 'content', 'posts');

const args = process.argv.slice(2);
const movieName = args[0];

if (!movieName) {
  console.error('❌ 请提供电影名称');
  console.error('用法：npm run new "电影名称"');
  process.exit(1);
}

// 生成 slug（保留中文，去掉特殊字符）
function toSlug(str) {
  return str
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\w\u4e00-\u9fa5-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const slug = toSlug(movieName);

if (!slug) {
  console.error('❌ 无法生成有效的文件夹名');
  process.exit(1);
}

const postDir = path.join(postsDir, slug);
const mdPath = path.join(postDir, 'index.md');

if (fs.existsSync(postDir)) {
  console.error(`❌ 文件夹已存在：src/content/posts/${slug}/`);
  process.exit(1);
}

fs.mkdirSync(postDir, { recursive: true });

const today = new Date();
const dateStr = today.toISOString().split('T')[0];

const frontmatter = `---
title: "${movieName} 观影笔记"
movieName: "${movieName}"
date: ${dateStr}
year: ${today.getFullYear()}
rating: 0
tags: []
cover: ./cover.jpg
draft: true
description: "在这里写一句话简介"
---

## 观影感受

在这里写下你的观影感受...

## 剧情简评

剧情简介或评价...

> 印象最深的一句台词

## 经典镜头

（可以放截图，用相对路径：![镜头](./screenshot.jpg)）
`;

fs.writeFileSync(mdPath, frontmatter, 'utf-8');

console.log(`✅ 观影记录创建成功！`);
console.log(`   文件夹：src/content/posts/${slug}/`);
console.log(`   文件：  src/content/posts/${slug}/index.md`);
console.log(``);
console.log(`📝 提示：`);
console.log(`   - 默认 draft: true（草稿状态，不会出现在线上）`);
console.log(`   - 把海报图命名为 cover.jpg 放在同一文件夹`);
console.log(`   - 写完后把 draft 改为 false 即可发布`);
console.log(`   - 评分 rating 是 0-10 的数字`);
