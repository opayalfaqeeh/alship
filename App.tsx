
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { RecordForm } from './components/RecordForm';
import { Dashboard } from './components/Dashboard';
import { Stats } from './components/Stats';
import { ConfigView } from './components/ConfigView';
import { AccountMgmt } from './components/AccountMgmt';
import { LoginView } from './components/LoginView';
import { ViewType, SaleRecord, UserAccount } from './types';
import { storageService } from './services/storage';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [currentView, setView] = useState<ViewType>('entry');
  const [prefillData, setPrefillData] = useState<Partial<SaleRecord> | null>(null);

  useEffect(() => {
    (async () => {
      await storageService.migratePasswords();
      const savedUser = localStorage.getItem('uniship_session');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    })();
  }, []);

  const handleLogin = (user: UserAccount) => {
    setCurrentUser(user);
    localStorage.setItem('uniship_session', JSON.stringify(user));
    // Set first available view based on permissions
    if (user.permissions.views.length > 0) {
      setView(user.permissions.views[0] as ViewType);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('uniship_session');
  };

  const handleSetView = (view: ViewType) => {
    if (view !== 'entry') {
      setPrefillData(null);
    }
    setView(view);
  };

  const handleStartNewCall = (data: Partial<SaleRecord>) => {
    setPrefillData(data);
    setView('entry');
  };

  if (!currentUser) {
    return <LoginView onLogin={handleLogin} />;
  }

  const renderView = () => {
    switch(currentView) {
      case 'entry': return <RecordForm prefill={prefillData} currentUser={currentUser} />;
      case 'dashboard': return <Dashboard onNewCall={handleStartNewCall} />;
      case 'stats': return <Stats />;
      case 'config': return <ConfigView />;
      case 'accounts': return <AccountMgmt />;
      default: return <RecordForm prefill={prefillData} currentUser={currentUser} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-row-reverse overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setView={handleSetView} 
        onLogout={handleLogout}
        permissions={currentUser.permissions.views}
      />
      
      <main className="flex-1 mr-64 h-screen overflow-y-auto overflow-x-hidden no-scrollbar">
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 px-8 py-4 border-b border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-4">
             <div className="h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {currentUser.name.charAt(0)}
             </div>
             <div>
               <p className="text-xs text-slate-500 font-semibold">مرحباً بك،</p>
               <p className="text-sm font-bold text-slate-800">{currentUser.name} ({currentUser.jobTitle})</p>
             </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="hidden md:flex flex-col text-left">
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">النظام</p>
               <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                  <p className="text-xs font-bold text-slate-600">متصل الآن</p>
               </div>
             </div>
          </div>
        </header>

        <div className="pb-20">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
