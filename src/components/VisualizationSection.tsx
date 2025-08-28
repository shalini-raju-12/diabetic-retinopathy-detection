import React, { useState } from 'react';
import { Layers, Zap, Eye, BarChart3, PieChart, TrendingUp } from 'lucide-react';

const VisualizationSection: React.FC = () => {
  const [activeVisualization, setActiveVisualization] = useState('severity-distribution');

  const severityData = [
    { severity: 'No DR', count: 892, percentage: 65.2, color: 'bg-green-500' },
    { severity: 'Mild', count: 234, percentage: 17.1, color: 'bg-yellow-500' },
    { severity: 'Moderate', count: 156, percentage: 11.4, color: 'bg-orange-500' },
    { severity: 'Severe', count: 67, percentage: 4.9, color: 'bg-red-500' },
    { severity: 'Proliferative', count: 19, percentage: 1.4, color: 'bg-red-700' }
  ];

  const ageDistribution = [
    { ageGroup: '20-30', nodr: 45, mild: 5, moderate: 2, severe: 1 },
    { ageGroup: '31-40', nodr: 89, mild: 23, moderate: 8, severe: 3 },
    { ageGroup: '41-50', nodr: 156, mild: 67, moderate: 34, severe: 12 },
    { ageGroup: '51-60', nodr: 234, mild: 89, moderate: 67, severe: 23 },
    { ageGroup: '61-70', nodr: 198, mild: 45, moderate: 38, severe: 19 },
    { ageGroup: '70+', nodr: 170, mild: 5, moderate: 7, severe: 9 }
  ];

  const featureActivations = [
    { feature: 'Microaneurysms', activation: 0.89, color: 'bg-blue-500' },
    { feature: 'Hemorrhages', activation: 0.76, color: 'bg-red-500' },
    { feature: 'Exudates', activation: 0.82, color: 'bg-yellow-500' },
    { feature: 'Cotton Wool Spots', activation: 0.67, color: 'bg-gray-500' },
    { feature: 'Neovascularization', activation: 0.43, color: 'bg-purple-500' }
  ];

  const monthlyTrends = [
    { month: 'Jan', scans: 234, positive: 67 },
    { month: 'Feb', scans: 267, positive: 78 },
    { month: 'Mar', scans: 298, positive: 89 },
    { month: 'Apr', scans: 312, positive: 94 },
    { month: 'May', scans: 345, positive: 102 },
    { month: 'Jun', scans: 378, positive: 115 }
  ];

  const visualizations = [
    { id: 'severity-distribution', label: 'DR Severity Distribution', icon: PieChart },
    { id: 'age-analysis', label: 'Age Group Analysis', icon: BarChart3 },
    { id: 'feature-activation', label: 'CNN Feature Activation', icon: Layers },
    { id: 'monthly-trends', label: 'Monthly Trends', icon: TrendingUp }
  ];

  const renderSeverityDistribution = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart Representation */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribution Overview</h3>
          <div className="relative w-64 h-64 mx-auto">
            <svg className="w-full h-full" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="80" fill="none" stroke="#e5e7eb" strokeWidth="2" />
              {severityData.map((item, index) => {
                let cumulativePercentage = 0;
                for (let i = 0; i < index; i++) {
                  cumulativePercentage += severityData[i].percentage;
                }
                const startAngle = (cumulativePercentage / 100) * 360 - 90;
                const endAngle = ((cumulativePercentage + item.percentage) / 100) * 360 - 90;
                
                const startX = 100 + 70 * Math.cos((startAngle * Math.PI) / 180);
                const startY = 100 + 70 * Math.sin((startAngle * Math.PI) / 180);
                const endX = 100 + 70 * Math.cos((endAngle * Math.PI) / 180);
                const endY = 100 + 70 * Math.sin((endAngle * Math.PI) / 180);
                
                const largeArcFlag = item.percentage > 50 ? 1 : 0;
                const pathData = [
                  'M', 100, 100,
                  'L', startX, startY,
                  'A', 70, 70, 0, largeArcFlag, 1, endX, endY,
                  'Z'
                ].join(' ');

                const colors = {
                  'bg-green-500': '#10b981',
                  'bg-yellow-500': '#f59e0b',
                  'bg-orange-500': '#f97316',
                  'bg-red-500': '#ef4444',
                  'bg-red-700': '#b91c1c'
                };

                return (
                  <path
                    key={index}
                    d={pathData}
                    fill={colors[item.color as keyof typeof colors]}
                    stroke="white"
                    strokeWidth="1"
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* Legend and Statistics */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Severity Breakdown</h3>
          <div className="space-y-3">
            {severityData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${item.color}`}></div>
                  <span className="font-medium text-gray-900">{item.severity}</span>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{item.count}</p>
                  <p className="text-sm text-gray-500">{item.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAgeAnalysis = () => (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">DR Severity by Age Group</h3>
      <div className="space-y-4">
        {ageDistribution.map((group, index) => {
          const total = group.nodr + group.mild + group.moderate + group.severe;
          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">{group.ageGroup} years</span>
                <span className="text-sm text-gray-500">Total: {total}</span>
              </div>
              <div className="flex h-6 rounded-full overflow-hidden bg-gray-100">
                <div 
                  className="bg-green-500" 
                  style={{ width: `${(group.nodr / total) * 100}%` }}
                  title={`No DR: ${group.nodr}`}
                />
                <div 
                  className="bg-yellow-500" 
                  style={{ width: `${(group.mild / total) * 100}%` }}
                  title={`Mild: ${group.mild}`}
                />
                <div 
                  className="bg-orange-500" 
                  style={{ width: `${(group.moderate / total) * 100}%` }}
                  title={`Moderate: ${group.moderate}`}
                />
                <div 
                  className="bg-red-500" 
                  style={{ width: `${(group.severe / total) * 100}%` }}
                  title={`Severe: ${group.severe}`}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-xs">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span>No DR</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span>Mild</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-orange-500 rounded"></div>
          <span>Moderate</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span>Severe</span>
        </div>
      </div>
    </div>
  );

  const renderFeatureActivation = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Feature Activation Map</h3>
        <div className="space-y-4">
          {featureActivations.map((feature, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">{feature.feature}</span>
                <span className="text-sm font-semibold text-gray-900">
                  {(feature.activation * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${feature.color}`}
                  style={{ width: `${feature.activation * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">CNN Layer Visualization</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-8 gap-1 p-3 bg-blue-50 rounded-lg">
            <div className="col-span-8 text-xs font-medium text-blue-800 mb-2">Conv Layer 1 (64 filters)</div>
            {Array.from({ length: 32 }).map((_, i) => (
              <div key={i} className="w-full h-4 bg-blue-400 rounded opacity-75" />
            ))}
          </div>
          
          <div className="grid grid-cols-16 gap-1 p-3 bg-green-50 rounded-lg">
            <div className="col-span-16 text-xs font-medium text-green-800 mb-2">Conv Layer 2 (128 filters)</div>
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="w-full h-3 bg-green-400 rounded opacity-75" />
            ))}
          </div>
          
          <div className="grid grid-cols-4 gap-1 p-3 bg-purple-50 rounded-lg">
            <div className="col-span-4 text-xs font-medium text-purple-800 mb-2">Dense Layer (5 classes)</div>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="w-full h-6 bg-purple-400 rounded opacity-75" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderMonthlyTrends = () => (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Screening Trends</h3>
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {monthlyTrends.map((month, index) => (
            <div key={index} className="text-center">
              <div className="space-y-2 mb-2">
                <div 
                  className="bg-blue-500 rounded-t"
                  style={{ height: `${(month.scans / 400) * 120}px`, minHeight: '20px' }}
                />
                <div 
                  className="bg-red-500 rounded-b"
                  style={{ height: `${(month.positive / 120) * 60}px`, minHeight: '10px' }}
                />
              </div>
              <div className="text-xs font-medium text-gray-700">{month.month}</div>
              <div className="text-xs text-gray-500">
                <div>Total: {month.scans}</div>
                <div>Positive: {month.positive}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span>Total Scans</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span>DR Detected</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Data Visualization Dashboard</h2>
        <p className="text-gray-600">Comprehensive analysis and insights from DR detection data</p>
      </div>

      {/* Visualization Tabs */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {visualizations.map((viz) => {
            const Icon = viz.icon;
            return (
              <button
                key={viz.id}
                onClick={() => setActiveVisualization(viz.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeVisualization === viz.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{viz.label}</span>
              </button>
            );
          })}
        </div>

        {/* Visualization Content */}
        <div className="min-h-96">
          {activeVisualization === 'severity-distribution' && renderSeverityDistribution()}
          {activeVisualization === 'age-analysis' && renderAgeAnalysis()}
          {activeVisualization === 'feature-activation' && renderFeatureActivation()}
          {activeVisualization === 'monthly-trends' && renderMonthlyTrends()}
        </div>
      </div>
    </div>
  );
};

export default VisualizationSection;