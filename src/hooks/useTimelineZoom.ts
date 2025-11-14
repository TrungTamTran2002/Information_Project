import { useMemo, useState } from 'react';
import { scaleTime } from 'd3-scale';
import { TIMELINE_END_YEAR, TIMELINE_START_YEAR } from '../common/constants';

const BASE_YEAR_WIDTH = 48; // px

export const useTimelineZoom = () => {
  const [zoom, setZoom] = useState(1);
  const [panOffset, setPanOffset] = useState(0);

  const totalYears = TIMELINE_END_YEAR - TIMELINE_START_YEAR + 1;
  const viewportWidth = totalYears * BASE_YEAR_WIDTH * zoom;

  const scale = useMemo(() => {
    const startDate = new Date(`${TIMELINE_START_YEAR}-01-01`);
    const endDate = new Date(`${TIMELINE_END_YEAR}-12-31`);

    return scaleTime()
      .domain([startDate, endDate])
      .range([0, viewportWidth]);
  }, [viewportWidth]);

  const zoomIn = () => setZoom((prev) => Math.min(prev + 0.2, 3));
  const zoomOut = () => setZoom((prev) => Math.max(prev - 0.2, 0.6));
  const resetPan = () => setPanOffset(0);

  return {
    zoom,
    setZoom,
    scale,
    viewportWidth,
    panOffset,
    setPanOffset,
    zoomIn,
    zoomOut,
    resetPan,
  };
};

