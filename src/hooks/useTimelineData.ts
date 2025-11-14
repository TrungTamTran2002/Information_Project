import { useEffect, useState } from 'react';
import { fetchTimelineEvents } from '../services/timelineService';
import type { TimelineBand, TimelineEvent } from '../types/timeline';
import { BAND_CONFIGS } from '../common/constants';

export interface UseTimelineDataResult {
  loading: boolean;
  bands: TimelineBand[];
  events: TimelineEvent[];
}

export const useTimelineData = (): UseTimelineDataResult => {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchTimelineEvents()
      .then((data) => {
        if (mounted) {
          setEvents(data);
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const bands: TimelineBand[] = BAND_CONFIGS.map((band) => ({
    ...band,
    events: events.filter((event) => event.category === band.id),
  }));

  return {
    loading,
    bands,
    events,
  };
};

