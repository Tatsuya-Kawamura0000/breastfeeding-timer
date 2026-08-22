import { useState } from 'react';
import type { AppData } from '../utils/time';
import { getNextNormalFeedingTime, formatTime,getScheduledFeedingTimes, } from '../utils/time';
import { Moon } from 'lucide-react';

interface MainScreenProps {
  data: AppData;
  onEditBaseTime: () => void;
  onActivateSixHourMode: () => void;
}

export function MainScreen({ data, onEditBaseTime, onActivateSixHourMode }: MainScreenProps) {
  const [showDialog, setShowDialog] = useState(false);

  // Determine what time to display
  let nextTimeDisplay = '';
  if (data.isSixHourMode && data.sixHourNextTime !== null) {
    nextTimeDisplay = formatTime(data.sixHourNextTime);
  } else if (data.baseTime !== null) {
    const normalNext = getNextNormalFeedingTime(data.baseTime, Date.now());
    nextTimeDisplay = formatTime(normalNext);
  }

  let scheduledTimes: number[] = [];

if (data.isSixHourMode && data.sixHourNextTime !== null) {
  scheduledTimes = getScheduledFeedingTimes(data.sixHourNextTime);
} else if (data.baseTime !== null) {
  const normalNext = getNextNormalFeedingTime(data.baseTime, Date.now());
  scheduledTimes = getScheduledFeedingTimes(normalNext);
}

  const handleConfirmSixHour = () => {
    setShowDialog(false);
    onActivateSixHourMode();
  };

  return (
    <div className="container">
      <h1 className="title" style={{ marginTop: '16px' }}>授乳タイマー</h1>
      
      <div className="flex-1 time-display">
  <div className="next-feeding-area">
    <div className="next-feeding-main">
      {/* Baby bottle icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="44"
        height="44"
        viewBox="0 0 64 64"
        fill="none"
        stroke="var(--primary-color)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-label="哺乳瓶"
      >
        <path d="M25 8h14v8l5 5v29a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6V21l5-5V8Z" />
        <path d="M25 8h14" />
        <path d="M20 26h24" />
        <path d="M25 35h14" />
        <path d="M25 43h14" />
        <path d="M30 16h4" />
      </svg>

      <div className="next-feeding-info">
        <div className="time-label">次の授乳</div>
        <div className="time-value">{nextTimeDisplay}</div>
      </div>
    </div>

    <div className="scheduled-box">
      <div className="scheduled-title">予定</div>

      {scheduledTimes.map((time) => (
        <div className="scheduled-time" key={time}>
          {formatTime(time)}
        </div>
      ))}
    </div>
  </div>

  {data.isSixHourMode && (
    <div className="mode-badge">
      <Moon size={18} />
      6時間モード中
    </div>
  )}
</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
        <button className="btn btn-outline" onClick={onEditBaseTime}>
          基準時間を修正
        </button>

        {!data.isSixHourMode && (
          <button className="btn btn-secondary" onClick={() => setShowDialog(true)}>
            6時間モード
          </button>
        )}
      </div>

      {showDialog && (
        <div className="dialog-overlay">
          <div className="dialog-content">
            <h3 style={{ marginBottom: '16px' }}>6時間モードに切り替えますか？</h3>
            <p style={{ opacity: 0.8, marginBottom: '24px' }}>
              次の授乳: <strong>{data.baseTime !== null ? formatTime(getNextNormalFeedingTime(data.baseTime, Date.now()) + 2 * 60 * 60 * 1000) : ''}</strong>
            </p>
            <div className="dialog-actions">
              <button className="btn btn-primary" onClick={handleConfirmSixHour}>
                設定する
              </button>
              <button className="btn btn-outline" onClick={() => setShowDialog(false)}>
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
