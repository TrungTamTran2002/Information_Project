import { buildYearTicks, type YearTick } from '../libs/axis';

interface YearRailProps {
  width: number;
}

export const YearRail = ({ width }: YearRailProps) => {
  const ticks = buildYearTicks(width);

  return (
    <div className="year-rail">
      <div className="year-line" />
      {ticks.map((tick: YearTick) => (
        <div
          key={tick.year}
          className={`year-tick ${tick.year % 5 === 0 ? 'major' : 'minor'}`}
          style={{ left: tick.position }}
        >
          {tick.year % 5 === 0 && <span>{tick.year}</span>}
        </div>
      ))}
    </div>
  );
};

