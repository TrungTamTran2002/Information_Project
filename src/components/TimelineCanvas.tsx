import { useEffect, useMemo, useRef, useState } from "react";
import { useTimelineData } from "../hooks/useTimelineData";
import { useTimelineZoom } from "../hooks/useTimelineZoom";
import { TimelineBand } from "./TimelineBand";
import { YearRail } from "./YearRail";
import { TimelineRuler } from "./TimelineRuler";
import { TIMELINE_END_YEAR, TIMELINE_START_YEAR } from "../common/constants";
import { useI18n } from "../libs/i18n";

export const TimelineCanvas = () => {
  const { bands, loading } = useTimelineData();
  const { scale, viewportWidth, zoom, zoomIn, zoomOut, resetPan } =
    useTimelineZoom();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState(1968);
  const { t } = useI18n();

  const canvasStyle = useMemo(
    () => ({
      width: viewportWidth,
    }),
    [viewportWidth]
  );

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const maxScroll = viewportWidth - container.clientWidth;
    if (maxScroll <= 0) return;
    const percent =
      (currentYear - TIMELINE_START_YEAR) /
      (TIMELINE_END_YEAR - TIMELINE_START_YEAR);
    container.scrollTo({
      left: percent * maxScroll,
      behavior: "smooth",
    });
  }, [currentYear, viewportWidth]);

  if (loading) {
    return <div className="loading">{t("timeline.loading")}</div>;
  }

  return (
    <section className="timeline-wrapper">
      <TimelineRuler value={currentYear} onChange={setCurrentYear} />

      <div className="timeline-toolbar">
        <div>
          <p className="section-title">{t("timeline.heading")}</p>
          <p className="section-description">{t("timeline.description")}</p>
        </div>
        <div className="toolbar-controls">
          <button onClick={zoomOut}>{t("timeline.zoomOut")}</button>
          <span>{zoom.toFixed(1)}x</span>
          <button onClick={zoomIn}>{t("timeline.zoomIn")}</button>
          <button onClick={resetPan}>{t("timeline.reset")}</button>
        </div>
      </div>

      <div className="timeline-scroll" ref={scrollRef}>
        <div className="timeline-canvas" style={canvasStyle}>
          <YearRail width={viewportWidth} />
          {bands.map((band) => (
            <TimelineBand key={band.id} band={band} scale={scale} />
          ))}
        </div>
      </div>
    </section>
  );
};
