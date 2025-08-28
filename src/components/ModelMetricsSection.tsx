import React from 'react';
import { BarChart3, TrendingUp, Target, Zap } from 'lucide-react';

const ModelMetricsSection: React.FC = () => {
  const metrics = {
    accuracy: 0.94,
    precision: 0.92,
    recall: 0.89,
    f1Score: 0.90,
    auc: 0.96
  };

  const trainingData = [
    { epoch: 1, accuracy: 0.65, loss: 0.89 },
    { epoch: 5, accuracy: 0.78, loss: 0.67 },
    { epoch: 10, accuracy: 0.85, loss: 0.45 },
    { epoch: 15, accuracy: 0.90, loss: 0.32 },
    { epoch: 20, accuracy: 0.93, loss: 0.23 },
    { epoch: 25, accuracy: 0.94, loss: 0.18 }
  ];

  const confusionMatrix = [
    [95, 3, 1, 1],
    [2, 88, 7, 3],
    [1, 5, 91, 3],
    [0, 2, 4, 94]
  ];

  const classes = ['No DR', 'Mild', 'Moderate', 'Severe'];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">CNN Model Performance</h2>
        <p className="text-gray-600">Comprehensive metrics and evaluation results</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Accuracy</p>
              <p className="text-2xl font-bold text-blue-600">{(metrics.accuracy * 100).toFixed(1)}%</p>
            </div>
            <Target className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Precision</p>
              <p className="text-2xl font-bold text-green-600">{(metrics.precision * 100).toFixed(1)}%</p>
            </div>
            <BarChart3 className="h-8 w-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Recall</p>
              <p className="text-2xl font-bold text-orange-600">{(metrics.recall * 100).toFixed(1)}%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-orange-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">F1-Score</p>
              <p className="text-2xl font-bold text-purple-600">{(metrics.f1Score * 100).toFixed(1)}%</p>
            </div>
            <Zap className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">AUC-ROC</p>
              <p className="text-2xl font-bold text-teal-600">{(metrics.auc * 100).toFixed(1)}%</p>
            </div>
            <BarChart3 className="h-8 w-8 text-teal-600" />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Training Progress */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Training Progress</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Accuracy Over Epochs</p>
              <div className="relative h-32 bg-gray-50 rounded-lg p-4">
                <svg className="w-full h-full" viewBox="0 0 300 100">
                  <polyline
                    points={trainingData.map((d, i) => `${i * 50},${100 - d.accuracy * 100}`).join(' ')}
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="2"
                    className="drop-shadow-sm"
                  />
                  {trainingData.map((d, i) => (
                    <circle
                      key={i}
                      cx={i * 50}
                      cy={100 - d.accuracy * 100}
                      r="3"
                      fill="#3B82F6"
                    />
                  ))}
                </svg>
              </div>
            </div>
            
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Loss Over Epochs</p>
              <div className="relative h-32 bg-gray-50 rounded-lg p-4">
                <svg className="w-full h-full" viewBox="0 0 300 100">
                  <polyline
                    points={trainingData.map((d, i) => `${i * 50},${d.loss * 100}`).join(' ')}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2"
                    className="drop-shadow-sm"
                  />
                  {trainingData.map((d, i) => (
                    <circle
                      key={i}
                      cx={i * 50}
                      cy={d.loss * 100}
                      r="3"
                      fill="#EF4444"
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Confusion Matrix */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Confusion Matrix</h3>
          <div className="grid grid-cols-4 gap-1 mb-4">
            {confusionMatrix.flat().map((value, index) => {
              const row = Math.floor(index / 4);
              const col = index % 4;
              const isCorrect = row === col;
              const intensity = value / 100;
              
              return (
                <div
                  key={index}
                  className={`h-12 flex items-center justify-center text-xs font-medium rounded ${
                    isCorrect 
                      ? `bg-green-${Math.min(900, Math.max(100, Math.floor(intensity * 900)))} text-white`
                      : `bg-red-${Math.min(900, Math.max(100, Math.floor(intensity * 900)))} text-white`
                  }`}
                  style={{
                    backgroundColor: isCorrect 
                      ? `rgba(34, 197, 94, ${intensity})` 
                      : `rgba(239, 68, 68, ${intensity})`
                  }}
                >
                  {value}
                </div>
              );
            })}
          </div>
          <div className="text-xs text-gray-500 space-y-1">
            <p className="font-medium">Classes:</p>
            {classes.map((cls, i) => (
              <p key={i}>{i}: {cls}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Model Architecture */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">CNN Architecture</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Input Layer</h4>
            <p className="text-sm text-blue-800">224x224x3 RGB Images</p>
            <p className="text-xs text-blue-600">Normalized retinal fundus images</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Feature Extraction</h4>
            <p className="text-sm text-green-800">ResNet50 Backbone</p>
            <p className="text-xs text-green-600">Transfer learning + Fine-tuning</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-medium text-purple-900 mb-2">Classification</h4>
            <p className="text-sm text-purple-800">Dense + Softmax</p>
            <p className="text-xs text-purple-600">5-class DR severity</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelMetricsSection;