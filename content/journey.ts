import type { JourneyEvent } from "@/types/content";

// 占位数据：仅用于验证类型与 Journey 页面读取流程。
export const journeyEvents: JourneyEvent[] = [
  {
    id: "journey-1",
    date: "2026-09-01",
    title: "占位节点",
    description: "用于验证 Journey 页面读取流程的占位事件。",
    type: "milestone",
    reflection: "占位反思，后续替换为真实内容。",
  },
];
