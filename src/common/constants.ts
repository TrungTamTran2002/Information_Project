import type { TimelineBand } from '../types/timeline';

export const TIMELINE_START_YEAR = 1946;
export const TIMELINE_END_YEAR = 1975;

export const BAND_CONFIGS: TimelineBand[] = [
  {
    id: 'warEvents',
    label: 'SỰ KIỆN CHIẾN TRANH',
    color: '#820000',
    height: 72,
    events: [],
  },
  {
    id: 'wars',
    label: 'CHIẾN TRANH',
    color: '#B30000',
    height: 48,
    events: [],
  },
  {
    id: 'operations',
    label: 'CHIẾN DỊCH / OPERATIONS',
    color: '#22223B',
    height: 72,
    events: [],
  },
  {
    id: 'battles',
    label: 'TRẬN ĐÁNH',
    color: '#5E0B15',
    height: 90,
    events: [],
  },
  {
    id: 'politics',
    label: 'CHÍNH TRỊ',
    color: '#0F4C75',
    height: 72,
    events: [],
  },
  {
    id: 'leaders',
    label: 'LÃNH ĐẠO',
    color: '#00509D',
    height: 90,
    events: [],
  },
];

