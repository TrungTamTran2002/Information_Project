export type TimelineCategory =
  | "warEvents"
  | "wars"
  | "battles"
  | "operations"
  | "politics"
  | "leaders";

export type MediaType = "image" | "video" | "link";

export interface TimelineMedia {
  type: MediaType;
  url: string;
  label?: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  start: string;
  end?: string;
  category: TimelineCategory;
  location?: string;
  tags?: string[];
  media?: TimelineMedia[];
  colorOverride?: string;
}

export interface TimelineBand {
  id: TimelineCategory;
  label: string;
  color: string;
  height: number;
  events: TimelineEvent[];
}
