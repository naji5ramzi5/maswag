import { useState, useEffect } from 'react';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import BottomNav from './components/BottomNav';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState('home');

  useEffect(() => {
    const handleNavigate = (e: CustomEvent) => {
      setCurrentScreen(e.detail);
    };
    document.addEventListener('navigate', handleNavigate as EventListener);
    return () => document.removeEventListener('navigate', handleNavigate as EventListener);
  }, []);

  // Handle tab changes
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentScreen(tab);
  };

  return (
    <div className="min-h-screen bg-gray-200 flex justify-center sm:py-8">
      {/* Mobile Device Mockup Container */}
      <div className="w-full max-w-[400px] bg-white sm:rounded-[40px] min-h-screen sm:min-h-[850px] sm:h-[850px] relative shadow-2xl overflow-hidden flex flex-col border-[8px] border-gray-900">
        
        {/* Dynamic Island / Notch Placeholder for realism on desktop */}
        <div className="hidden sm:block absolute top-0 inset-x-0 h-7 flex justify-center z-50 pointer-events-none">
          <div className="w-32 h-7 bg-gray-900 rounded-b-3xl"></div>
        </div>

        {/* Main Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-28 hide-scrollbar relative z-0 mt-2 sm:mt-6">
          {currentScreen === 'home' && <HomeScreen />}
          {currentScreen === 'search' && <SearchScreen onBack={() => setCurrentScreen('home')} />}
          
          {/* Placeholders for other tabs */}
          {currentScreen === 'cart' && (
            <div className="flex items-center justify-center h-full text-gray-500 font-medium">
              سلة المشتريات (قريباً)
            </div>
          )}
          {currentScreen === 'favorites' && (
            <div className="flex items-center justify-center h-full text-gray-500 font-medium">
              المفضلة (قريباً)
            </div>
          )}
          {currentScreen === 'profile' && (
            <div className="flex items-center justify-center h-full text-gray-500 font-medium">
              الملف الشخصي (قريباً)
            </div>
          )}
        </div>

        {/* Floating Bottom Navigation */}
        <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
      </div>
    </div>
  );
}
