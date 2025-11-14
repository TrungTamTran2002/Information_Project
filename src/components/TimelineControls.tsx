interface TimelineControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}

export const TimelineControls = ({ zoom, onZoomIn, onZoomOut, onReset }: TimelineControlsProps) => (
  <div className="timeline-controls">
    <span>Zoom: {zoom.toFixed(1)}x</span>
    <div className="control-buttons">
      <button onClick={onZoomOut}>-</button>
      <button onClick={onZoomIn}>+</button>
      <button onClick={onReset}>Reset</button>
    </div>
  </div>
);

