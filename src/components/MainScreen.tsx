import { useState } from 'react';
import type { AppData } from '../utils/time';
import { getNextNormalFeedingTime, formatTime } from '../utils/time';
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

  const handleConfirmSixHour = () => {
    setShowDialog(false);
    onActivateSixHourMode();
  };

  return (
    <div className="container">
      <h1 className="title" style={{ marginTop: '16px' }}>授乳タイマー</h1>
      
      <div className="flex-1 time-display">
        {/* Baby Bottle Icon */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="48" 
          height="48" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="var(--primary-color)" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          style={{ marginBottom: '16px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
        >
          <path d="M10 2v5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2V2" />
          <path d="M10 2h4" />
          <path d="M8 9h8" />
          <path d="M8 15h8" />
          <path d="M12 2v5" />
        </svg>

        <div className="time-label">次の授乳</div>
        <div className="time-value">{nextTimeDisplay}</div>
        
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
