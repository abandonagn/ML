import type { Favorite } from "@/types/content";

// 占位数据：仅用于验证类型与 Playground 页面读取流程。
export const favorites: Favorite[] = [
  {
    id: "favorite-1",
    title: "占位内容",
    type: "music",
    creator: "占位创作者",
    reason: "占位理由，后续替换为真实内容。",
    link: "https://example.com",
    tags: ["占位"],
  },
];
