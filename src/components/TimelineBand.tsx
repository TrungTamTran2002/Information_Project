import { formatRangeLabel } from '../utils/date';
import type { TimelineBand as TimelineBandType, TimelineEvent } from '../types/timeline';

interface TimelineBandProps {
  band: TimelineBandType;
  scale: (value: Date) => number;
}

const getWidth = (event: TimelineEvent, scale: (value: Date) => number) => {
  if (!event.end) return 8;
  const start = scale(new Date(event.start));
  const end = scale(new Date(event.end));
  return Math.max(end - start, 6);
};

export const TimelineBand = ({ band, scale }: TimelineBandProps) => (
  <div className="band-row" style={{ height: band.height }}>
    <div className="band-label" style={{ borderColor: band.color }}>
      <span>{band.label}</span>
    </div>
    <div className="band-track">
      {band.events.map((event) => {
        const left = scale(new Date(event.start));
        const width = getWidth(event, scale);
        return (
          <div
            key={event.id}
            className="event-chip"
            style={{
              left,
              width,
              background: event.colorOverride ?? band.color,
            }}
          >
            <div className="event-marker" />
            <div className="event-tooltip">
              <p className="event-title">{event.title}</p>
              <p className="event-range">{formatRangeLabel(event.start, event.end)}</p>
              <p className="event-desc">{event.description}</p>
              {event.tags && (
                <div className="event-tags">
                  {event.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

