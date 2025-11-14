export const formatYear = (date: string): number => new Date(date).getFullYear();

export const formatRangeLabel = (start?: string, end?: string): string => {
  if (!start) return '';
  const startYear = formatYear(start);
  if (!end) return `${startYear}`;
  const endYear = formatYear(end);
  return startYear === endYear ? `${startYear}` : `${startYear} - ${endYear}`;
};

