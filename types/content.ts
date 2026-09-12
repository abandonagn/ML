// 核心领域模型。只描述数据结构，不做过度抽象。

// “当前的我”。
export interface Profile {
  name: string;
  currentChapter: string;
  identityTags: string[];
  bio: string;
}

// 对现实、人生或事物的个人思考。
export interface Thought {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  tags: string[];
}

// 学习笔记。
export interface Note {
  id: string;
  title: string;
  body: string;
  topic: string;
  updatedAt: string;
}

// 成长路径上的一个时间节点。
export type JourneyEventType =
  | "milestone"
  | "decision"
  | "challenge"
  | "habit";

export interface JourneyEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: JourneyEventType;
  reflection: string;
}

// 真正喜欢并希望留下原因的内容（音乐、小说、视频、电影等）。
export type FavoriteType = "music" | "novel" | "video" | "movie" | "other";

export interface Favorite {
  id: string;
  title: string;
  type: FavoriteType;
  creator: string;
  reason: string;
  link: string;
  tags: string[];
}
