import { scaleTime } from "d3-scale";
import { timeYear } from "d3-time";
import { TIMELINE_END_YEAR, TIMELINE_START_YEAR } from "../common/constants";

export interface YearTick {
  year: number;
  position: number;
}

export const buildYearTicks = (rangeWidth: number): YearTick[] => {
  const scale = scaleTime()
    .domain([
      new Date(`${TIMELINE_START_YEAR}-01-01`),
      new Date(`${TIMELINE_END_YEAR}-12-31`),
    ])
    .range([0, rangeWidth]);

  return timeYear
    .range(
      new Date(`${TIMELINE_START_YEAR}-01-01`),
      new Date(`${TIMELINE_END_YEAR + 1}-01-01`),
      1
    )
    .map((date: Date) => ({
      year: date.getFullYear(),
      position: scale(date) ?? 0,
    }));
};
