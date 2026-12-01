import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),           // 影评标题
    movieName: z.string(),       // 电影名
    date: z.coerce.date(),       // 观影日期
    year: z.number(),            // 上映年份
    rating: z.number().min(0).max(10), // 评分 0-10
    tags: z.array(z.string()).default([]), // 标签/类型
    cover: image(),              // 海报图（同目录相对路径）
    draft: z.boolean().default(true),    // 草稿
    description: z.string().optional(),  // 一句话简介
  }),
});

export const collections = { posts };
