import { mockEvents } from "../common/mockTimeline";
import type { TimelineEvent } from "../types/timeline";

export const fetchTimelineEvents = async (): Promise<TimelineEvent[]> => {
  // Giả lập thời gian gọi API để sau dễ tích hợp backend
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockEvents;
};
