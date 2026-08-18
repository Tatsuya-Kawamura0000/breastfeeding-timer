import { useState, useEffect } from 'react';
import { TimePicker } from './TimePicker';
import { createDateFromTime } from '../utils/time';

interface SetupScreenProps {
  initialHours?: string;
  initialMinutes?: string;
  onSave: (timestamp: number) => void;
  onCancel?: () => void;
  title?: string;
  subtitle?: string;
}

export function SetupScreen({
  initialHours,
  initialMinutes,
  onSave,
  onCancel,
  title = "授乳タイマー",
  subtitle = "前回授乳時間を設定してください"
}: SetupScreenProps) {
  const [hours, setHours] = useState('00');
  const [minutes, setMinutes] = useState('00');

  useEffect(() => {
    if (initialHours) setHours(initialHours);
    else {
      const h = new Date().getHours();
      setHours(String(h).padStart(2, '0'));
    }
    
    if (initialMinutes) setMinutes(initialMinutes);
    else {
      const m = new Date().getMinutes();
      setMinutes(String(m).padStart(2, '0'));
    }
  }, [initialHours, initialMinutes]);

  const handleSave = () => {
    const timestamp = createDateFromTime(parseInt(hours, 10), parseInt(minutes, 10), Date.now());
    onSave(timestamp);
  };

  return (
    <div className="container">
      <h1 className="title">{title}</h1>
      <p className="subtitle">{subtitle}</p>
      
      <div className="flex-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <TimePicker 
          hours={hours} 
          minutes={minutes} 
          onHoursChange={setHours} 
          onMinutesChange={setMinutes} 
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: 'auto' }}>
        <button className="btn btn-primary" onClick={handleSave}>
          設定
        </button>
        {onCancel && (
          <button className="btn btn-outline" onClick={onCancel}>
            キャンセル
          </button>
        )}
      </div>
    </div>
  );
}
