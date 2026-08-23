import { useState } from 'react';
import { useAppStorage } from './hooks/useAppStorage';
import { SetupScreen } from './components/SetupScreen';
import { MainScreen } from './components/MainScreen';
import { activateSixHourMode, deactivateSixHourMode, getLatestNormalFeedingTime } from './utils/time';

function App() {
  const { data, setData } = useAppStorage();
  const [isEditingBaseTime, setIsEditingBaseTime] = useState(false);

  const handleInitialSetup = (timestamp: number) => {
    setData({
      isInitialized: true,
      baseTime: timestamp,
      isSixHourMode: false,
      sixHourNextTime: null,
    });
  };

  const handleEditBaseTime = (timestamp: number) => {
    setData({
      isInitialized: true,
      baseTime: timestamp,
      isSixHourMode: false, // Reset 6-hour mode on base time change
      sixHourNextTime: null,
    });
    setIsEditingBaseTime(false);
  };

  const handleActivateSixHourMode = () => {
    setData((current) => activateSixHourMode(current, Date.now()));
  };

  const handleDeactivateSixHourMode = () => {
  setData((current) => deactivateSixHourMode(current));
};

  if (!data.isInitialized) {
    return <SetupScreen onSave={handleInitialSetup} />;
  }

  if (isEditingBaseTime) {
    // Show the latest feeding time rather than the original base time.
    // For example, when 17:00 has passed and the next time is 21:00,
    // the picker starts at 17:00.
    const initialTime = data.baseTime === null
      ? Date.now()
      : getLatestNormalFeedingTime(data.baseTime, Date.now());
    const d = new Date(initialTime);
    return (
      <SetupScreen
        title="基準時間を修正"
        subtitle="授乳時間を設定してください"
        initialHours={String(d.getHours()).padStart(2, '0')}
        initialMinutes={String(d.getMinutes()).padStart(2, '0')}
        onSave={handleEditBaseTime}
        onCancel={() => setIsEditingBaseTime(false)}
      />
    );
  }

  return (
    <MainScreen 
      data={data} 
      onEditBaseTime={() => setIsEditingBaseTime(true)} 
      onActivateSixHourMode={handleActivateSixHourMode} 
      onDeactivateSixHourMode={handleDeactivateSixHourMode}
    />
  );
}

export default App;
