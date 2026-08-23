import { useState } from 'react';
import type { AppData } from '../utils/time';
import { getNextNormalFeedingTime, formatTime,getScheduledFeedingTimes, } from '../utils/time';
import { Moon } from 'lucide-react';

interface MainScreenProps {
  data: AppData;
  onEditBaseTime: () => void;
  onActivateSixHourMode: () => void;
  onDeactivateSixHourMode: () => void;
}

export function MainScreen({ data, onEditBaseTime, onActivateSixHourMode, onDeactivateSixHourMode,}: MainScreenProps) {
  const [showDialog, setShowDialog] = useState(false);
  const [showAllScheduledTimes, setShowAllScheduledTimes] = useState(false);
  const [showDeactivateDialog, setShowDeactivateDialog] = useState(false);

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

  const visibleScheduledTimes = showAllScheduledTimes
   ? scheduledTimes
   : scheduledTimes.slice(0, 2);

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
  <div className="next-feeding-info">
    <div className="next-feeding-label">
      <span>次の授乳</span>
      <svg
  className="bottle-icon"
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="var(--primary-color)"
  strokeWidth="1.8"
  strokeLinecap="round"
  strokeLinejoin="round"
  role="img"
  aria-label="哺乳瓶"
>
  <path d="M9 3h6" />
  <path d="M10 3v3l-2 2v10a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3V8l-2-2V3" />
  <path d="M8 10h8" />
  <path d="M10 14h4" />
  <path d="M10 17h4" />
</svg>
    </div>

    <div className="time-value">{nextTimeDisplay}</div>
  </div>
</div>

    <div
  className="scheduled-box"
  onClick={() => setShowAllScheduledTimes((current) => !current)}
  role="button"
  tabIndex={0}
>
  <div className="scheduled-title">予定</div>

  {visibleScheduledTimes.map((time) => (
    <div className="scheduled-time" key={time}>
      {formatTime(time)}
    </div>
  ))}
</div>
  </div>

  {data.isSixHourMode && (
  <button
    className="mode-badge"
    onClick={() => setShowDeactivateDialog(true)}
    type="button"
  >
    <Moon size={18} />
    6時間モード中
  </button>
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

      {showDeactivateDialog && (
        <div className="dialog-overlay">
         <div className="dialog-content">
           <h3 style={{ marginBottom: '16px' }}>6時間モードを解除しますか？</h3>
           <p style={{ opacity: 0.8, marginBottom: '24px' }}>
             次の授乳:{' '}
             <strong>
              {data.sixHourNextTime !== null
               ? formatTime(data.sixHourNextTime - 2 * 60 * 60 * 1000)
               : ''}
             </strong>
          </p>

      <div className="dialog-actions">
        <button
          className="btn btn-primary"
           onClick={() => {
             setShowDeactivateDialog(false);
             onDeactivateSixHourMode();
            }}
           >
            はい
           </button>

           <button
             className="btn btn-outline"
             onClick={() => setShowDeactivateDialog(false)}
           >
            キャンセル
           </button>
          </div>
         </div>
        </div>
      )}

    </div>
  );
}
