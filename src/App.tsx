import { useState, useEffect } from 'react';
import ActivationPage from './components/ActivationPage';
import IntroductionPage from './components/IntroductionPage';
import QuestionnairePage from './components/QuestionnairePage';
import ResultsPage from './components/ResultsPage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { Answer, TestResult } from './types';
import { calculateResults } from './utils/calculator';
import { getActivationCode } from './utils/sessionManager';

type AppState = 'activation' | 'introduction' | 'questionnaire' | 'results' | 'admin-login' | 'admin-dashboard';

function App() {
  const [state, setState] = useState<AppState>('activation');
  const [result, setResult] = useState<TestResult | null>(null);
  const [adminPassword, setAdminPassword] = useState<string>('');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const isAdmin = urlParams.get('admin') === 'true' || window.location.pathname === '/admin';

    if (isAdmin) {
      setState('admin-login');
    } else {
      const savedCode = getActivationCode();
      if (savedCode) {
        setState('introduction');
      }
    }
  }, []);

  const handleVerified = () => {
    setState('introduction');
  };

  const handleStartTest = () => {
    setState('questionnaire');
  };

  const handleComplete = (answers: Answer[]) => {
    const testResult = calculateResults(answers);
    setResult(testResult);
    setState('results');
  };

  const handleRestart = () => {
    setResult(null);
    setState('introduction');
  };

  const handleAdminLogin = (password: string) => {
    setAdminPassword(password);
    setState('admin-dashboard');
  };

  const handleAdminLogout = () => {
    setAdminPassword('');
    setState('admin-login');
  };

  if (state === 'admin-login') {
    return <AdminLogin onLogin={handleAdminLogin} />;
  }

  if (state === 'admin-dashboard') {
    return <AdminDashboard password={adminPassword} onLogout={handleAdminLogout} />;
  }

  if (state === 'activation') {
    return <ActivationPage onVerified={handleVerified} />;
  }

  if (state === 'introduction') {
    return <IntroductionPage onStart={handleStartTest} />;
  }

  if (state === 'questionnaire') {
    return <QuestionnairePage onComplete={handleComplete} />;
  }

  if (state === 'results' && result) {
    return <ResultsPage result={result} onRestart={handleRestart} />;
  }

  return null;
}

export default App;
