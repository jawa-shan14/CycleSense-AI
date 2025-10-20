import React, { useState, useCallback, useEffect } from 'react';
import { DailyLog, HealthMetrics, HistoricalData, TodaysRecommendation } from '../types';
import { getDailyInsight, getRecommendations, getMealRecommendations } from '../services/geminiService';
import { calculateHealthMetrics } from '../services/healthService';
import { getHistoricalData } from '../services/dataService';
import * as reminderService from '../services/reminderService';

import Header from './Header';
import Tabs from './Tabs';
import DailyLogForm from './DailyLogForm';
import HealthBalanceScoreCard from './cards/HealthBalanceScoreCard';
import PcodRiskCard from './cards/PcodRiskCard';
import HealthTrendChart from './charts/HealthTrendChart';
import LifestyleChart from './charts/LifestyleChart';
import Card from './ui/Card';
import InsightsView from './InsightsView';
import TodaysRecommendationView from './TodaysRecommendationView';
import ReminderSettingsModal from './ReminderSettingsModal';
import { User } from '../App';

interface HomePageProps {
    user: User;
    onLogout: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ user, onLogout }) => {
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [latestMetrics, setLatestMetrics] = useState<HealthMetrics | null>(null);
  const [todaysRecommendation, setTodaysRecommendation] = useState<TodaysRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'Overview' | 'Track' | 'Insights' | 'Recommended for Today'>('Overview');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  
  // State for reminder feature
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
  const [reminderSettings, setReminderSettings] = useState(reminderService.loadSettings());

  useEffect(() => {
    // Initialize reminder on app load if enabled
    const settings = reminderService.loadSettings();
    if (settings.enabled) {
      reminderService.scheduleNotification(settings.time);
    }

    const loadInitialData = async () => {
      setError('');
      setIsInitialLoading(true);
      try {
        const initialLogs = await getHistoricalData();
        setLogs(initialLogs);

        if (initialLogs.length > 0) {
            const initialHistoricalData = initialLogs.map(log => {
                const metrics = calculateHealthMetrics(log);
                return { 
                    ...log, 
                    ...metrics,
                    insight: 'This is a sample entry. Submit a new log to get a personalized AI insight.',
                    recommendations: 'Sample recommendations will appear here based on your log.',
                    mealPlan: 'A sample meal plan will appear here after you submit a log.',
                };
            });
            setHistoricalData(initialHistoricalData);

            const lastIndex = initialHistoricalData.length - 1;
            setLatestMetrics(initialHistoricalData[lastIndex]);
            setSelectedDate(initialHistoricalData[lastIndex].date);
        }
      } catch (e) {
        console.error("Failed to load initial data", e);
        setError("Could not load your health data. Please try refreshing the page.");
      } finally {
        setIsInitialLoading(false);
      }
    };

    loadInitialData();
  }, []); // Eslint-disable-line react-hooks/exhaustive-deps

  const processLog = useCallback(async (log: DailyLog) => {
    setIsLoading(true);
    setError('');
    // Note: Do not clear todaysRecommendation here for a smoother UX. The loading state will handle the UI.

    try {
      const metrics = calculateHealthMetrics(log);
      
      const insightPromise = getDailyInsight(log, metrics);
      const recommendationsPromise = metrics.healthScore < 85 ? getRecommendations(log, metrics) : Promise.resolve('Your health score is great today! Keep up the fantastic work with your current routine.');
      const mealPlanPromise = getMealRecommendations(log, metrics);

      const [insightResult, recommendationsResult, mealPlanResult] = await Promise.all([insightPromise, recommendationsPromise, mealPlanPromise]);
      
      const newHistoricalEntry: HistoricalData = { 
        ...log, 
        ...metrics,
        insight: insightResult,
        recommendations: recommendationsResult,
        mealPlan: mealPlanResult,
      };

      // Persist the log to Firestore and attach current user's uid if available
      try {
        const { saveDailyLogForCurrentUser } = await import('../services/dataService');
        // Save a lightweight record (include userId and date/day)
        saveDailyLogForCurrentUser({ ...log, ...metrics, date: log.date });
      } catch (e) {
        console.warn('Could not persist daily log:', e);
      }

      setTodaysRecommendation({
        insight: insightResult,
        recommendations: recommendationsResult,
        mealPlan: mealPlanResult,
      });
      
      setLatestMetrics(metrics);
      setLogs(prevLogs => [...prevLogs, log]);
      setHistoricalData(prevData => [...prevData, newHistoricalEntry]);
      setSelectedDate(newHistoricalEntry.date);

      setActiveTab('Recommended for Today');
    } catch (e: any) {
      console.error(e);
      const msg = e?.message || 'Failed to get insights from AI. Please check your API key and try again.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSubmit = (newLog: Omit<DailyLog, 'day' | 'date'>) => {
    const logWithDate: DailyLog = {
      ...newLog,
      day: logs.length + 1,
      date: new Date().toISOString().split('T')[0],
    };
    processLog(logWithDate);
  };
  
  const handleSaveReminder = async (newSettings: { enabled: boolean, time: string }) => {
    // Request permission if enabling for the first time
    if (newSettings.enabled && Notification.permission !== 'granted') {
      const permission = await reminderService.requestPermission();
      if (permission !== 'granted') {
        alert("Notification permission is required to enable reminders.");
        setIsReminderModalOpen(false);
        return;
      }
    }

    reminderService.saveSettings(newSettings);
    setReminderSettings(newSettings);

    if (newSettings.enabled) {
      reminderService.scheduleNotification(newSettings.time);
    } else {
      reminderService.cancelNotification();
    }
    setIsReminderModalOpen(false);
  };

  const renderContent = () => {
    if (isInitialLoading) {
      return (
        <div className="text-center p-8 flex justify-center items-center text-brand-text-secondary">
          <svg className="animate-spin h-6 w-6 text-brand-primary mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Connecting to backend and loading your health dashboard...
        </div>
      );
    }
    
    if (error && !isLoading) {
      return <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl" role="alert">{error}</div>
    }

    if (historicalData.length === 0 && activeTab !== 'Track') {
      return (
        <Card>
          <div className="text-center py-20">
            <h3 className="text-lg font-semibold text-brand-text-main">Welcome to CycleSense AI, {user.name.split(' ')[0]}!</h3>
            <p className="text-brand-text-secondary mt-2 max-w-md mx-auto">Start by logging your daily signs in the 'Track' tab to build your health profile and get your first AI insight.</p>
          </div>
        </Card>
      );
    }
    
    switch (activeTab) {
      case 'Track':
        return <DailyLogForm onSubmit={handleSubmit} isLoading={isLoading} />;
      case 'Recommended for Today':
        return <TodaysRecommendationView data={todaysRecommendation} isLoading={isLoading} error={error} />;
      case 'Insights':
        return (
          <InsightsView 
            data={historicalData}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
        );
      case 'Overview':
      default:
        if (!latestMetrics) {
          return (
             <Card>
              <div className="text-center py-20">
                <h3 className="text-lg font-semibold text-brand-text-main">Welcome to CycleSense AI</h3>
                <p className="text-brand-text-secondary mt-2 max-w-md mx-auto">Start by logging your daily signs in the 'Track' tab to build your health profile and get your first AI insight.</p>
              </div>
            </Card>
          );
        }
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <HealthBalanceScoreCard score={latestMetrics.healthScore} />
              <PcodRiskCard risk={latestMetrics.pcodRisk} />
            </div>
            <Card>
                <h3 className="text-lg font-bold text-brand-text-main mb-1">Health Trends</h3>
                <p className="text-brand-text-secondary text-sm mb-4">Track your health metrics over time as you add more logs.</p>
                <HealthTrendChart data={historicalData} />
            </Card>
            <Card>
                 <h3 className="text-lg font-bold text-brand-text-main mb-1">Lifestyle Parameters</h3>
                 <p className="text-brand-text-secondary text-sm mb-4">Charts show your tracked data. Keep tracking daily for more accurate patterns and better AI insights.</p>
                <LifestyleChart data={logs} />
            </Card>
          </div>
        );
    }
  }

  return (
    <div className="min-h-screen font-sans text-brand-text-main">
      <Header
        onOpenReminderSettings={() => setIsReminderModalOpen(true)}
        user={user}
        onLogout={onLogout}
      />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          isRecommendationReady={!!todaysRecommendation}
        />
        <div className="mt-8">
            {renderContent()}
        </div>
      </main>
      <ReminderSettingsModal
        isOpen={isReminderModalOpen}
        onClose={() => setIsReminderModalOpen(false)}
        onSave={handleSaveReminder}
        initialSettings={reminderSettings}
      />
    </div>
  );
};

export default HomePage;
