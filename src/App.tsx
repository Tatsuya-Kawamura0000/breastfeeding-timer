import { useState } from 'react';
import { useAppStorage } from './hooks/useAppStorage';
import { SetupScreen } from './components/SetupScreen';
import { MainScreen } from './components/MainScreen';
import { activateSixHourMode } from './utils/time';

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

  if (!data.isInitialized) {
    return <SetupScreen onSave={handleInitialSetup} />;
  }

  if (isEditingBaseTime) {
    const d = new Date(data.baseTime || Date.now());
    return (
      <SetupScreen
        title="基準時間を修正"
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
    />
  );
}

export default App;
