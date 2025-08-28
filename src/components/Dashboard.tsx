import React, { useState } from 'react';
import { User } from '../types';
import Header from './Header';
import Sidebar from './Sidebar';
import UploadSection from './UploadSection';
import ResultsSection from './ResultsSection';
import ModelMetricsSection from './ModelMetricsSection';
import VisualizationSection from './VisualizationSection';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('upload');

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto p-6">
          {activeTab === 'upload' && <UploadSection />}
          {activeTab === 'results' && <ResultsSection />}
          {activeTab === 'metrics' && <ModelMetricsSection />}
          {activeTab === 'visualization' && <VisualizationSection />}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;