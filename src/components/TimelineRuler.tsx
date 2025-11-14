import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TIMELINE_END_YEAR, TIMELINE_START_YEAR } from "../common/constants";
import { buildYearTicks } from "../libs/axis";
import { useI18n } from "../libs/i18n";

interface TimelineRulerProps {
  value: number;
  onChange: (year: number) => void;
  startYear?: number;
  endYear?: number;
}

const clamp = (val: number, min: number, max: number) =>
  Math.min(Math.max(val, min), max);

export const TimelineRuler = ({
  value,
  onChange,
  startYear = TIMELINE_START_YEAR,
  endYear = TIMELINE_END_YEAR,
}: TimelineRulerProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);
  const totalYears = endYear - startYear;
  const ratio = (value - startYear) / totalYears;
  const handlePosition = trackWidth * ratio;

  const ticks = useMemo(() => buildYearTicks(trackWidth || 1), [trackWidth]);
  const { t } = useI18n();

  const updateFromPointer = useCallback(
    (clientX: number) => {
      if (!trackRef.current) return;
      const { left, width } = trackRef.current.getBoundingClientRect();
      const pos = clamp(clientX - left, 0, width);
      const percent = pos / width;
      const year = Math.round(startYear + percent * totalYears);
      onChange(clamp(year, startYear, endYear));
    },
    [onChange, startYear, totalYears, endYear]
  );

  useEffect(() => {
    if (!trackRef.current) return;
    const ResizeObs =
      typeof window !== "undefined" ? window.ResizeObserver : undefined;
    if (!ResizeObs) {
      setTrackWidth(trackRef.current.clientWidth);
      return;
    }

    const observer = new ResizeObs((entries) => {
      for (const entry of entries) {
        setTrackWidth(entry.contentRect.width);
      }
    });
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      event.preventDefault();
      updateFromPointer(event.clientX);
    };

    const handlePointerUp = () => setIsDragging(false);

    if (isDragging) {
      if (typeof window === "undefined") return undefined;
      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp, { once: true });
    }

    return () => {
      if (typeof window === "undefined") return;
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [isDragging, updateFromPointer]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(event.target.value);
    if (Number.isNaN(newValue)) return;
    onChange(clamp(newValue, startYear, endYear));
  };

  return (
    <div className="timeline-ruler">
      <div className="ruler-input">
        <label>{t("ruler.currentYear")}</label>
        <input
          type="number"
          min={startYear}
          max={endYear}
          value={value}
          onChange={handleInputChange}
        />
      </div>

      <div
        className="ruler-track"
        ref={trackRef}
        onPointerDown={(event) => {
          updateFromPointer(event.clientX);
          setIsDragging(true);
        }}
      >
        <div className="ruler-gradient" />
        {ticks.map((tick) => (
          <div
            key={tick.year}
            className={`ruler-tick ${
              tick.year % 50 === 0
                ? "major"
                : tick.year % 10 === 0
                ? "mid"
                : "minor"
            }`}
            style={{ left: `${tick.position}px` }}
          >
            {tick.year % 50 === 0 && <span>{tick.year}</span>}
          </div>
        ))}
        <div
          className={`ruler-handle ${isDragging ? "dragging" : ""}`}
          style={{ left: `${handlePosition}px` }}
          onPointerDown={(event) => {
            event.stopPropagation();
            setIsDragging(true);
          }}
        >
          <div className="handle-dot" />
          <div className="handle-label">
            <span>{value}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
