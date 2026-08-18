import { useRef, useEffect, useState } from 'react';

interface WheelPickerProps {
  items: string[];
  value: string;
  onChange: (value: string) => void;
}

const ITEM_HEIGHT = 50;

function WheelPicker({ items, value, onChange }: WheelPickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    // Initial scroll to value
    if (containerRef.current && !isScrolling) {
      const index = items.indexOf(value);
      if (index !== -1) {
        containerRef.current.scrollTop = index * ITEM_HEIGHT;
      }
    }
  }, [value, items]); // removed isScrolling to not fight user scroll initially, but wait, need to be careful

  const handleScroll = () => {
    if (scrollTimeoutRef.current) {
      window.clearTimeout(scrollTimeoutRef.current);
    }
    setIsScrolling(true);

    scrollTimeoutRef.current = window.setTimeout(() => {
      setIsScrolling(false);
      if (containerRef.current) {
        const scrollTop = containerRef.current.scrollTop;
        const index = Math.round(scrollTop / ITEM_HEIGHT);
        if (index >= 0 && index < items.length) {
          const newValue = items[index];
          if (newValue !== value) {
            onChange(newValue);
          }
        }
      }
    }, 150); // wait for scroll to stop
  };

  return (
    <div className="picker-column" ref={containerRef} onScroll={handleScroll}>
      {/* Spacer to allow first item to be centered */}
      <div style={{ height: ITEM_HEIGHT }} />
      {items.map((item) => (
        <div key={item} className={`picker-item ${item === value ? 'active' : ''}`}>
          {item}
        </div>
      ))}
      {/* Spacer to allow last item to be centered */}
      <div style={{ height: ITEM_HEIGHT }} />
    </div>
  );
}

interface TimePickerProps {
  hours: string; // '00' to '23'
  minutes: string; // '00' to '59'
  onHoursChange: (h: string) => void;
  onMinutesChange: (m: string) => void;
}

export function TimePicker({ hours, minutes, onHoursChange, onMinutesChange }: TimePickerProps) {
  const hoursList = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
  const minutesList = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

  return (
    <div className="picker-container">
      <div className="picker-highlight" />
      <WheelPicker items={hoursList} value={hours} onChange={onHoursChange} />
      <div className="picker-separator">:</div>
      <WheelPicker items={minutesList} value={minutes} onChange={onMinutesChange} />
    </div>
  );
}
