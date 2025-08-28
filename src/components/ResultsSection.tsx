import React from 'react';
import { Calendar, User, Eye, TrendingUp, Download, Filter } from 'lucide-react';

const ResultsSection: React.FC = () => {
  const mockResults = [
    {
      id: '1',
      patientId: 'P001',
      patientName: 'John Smith',
      imageUrl: 'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=150',
      prediction: 'Mild DR',
      confidence: 0.92,
      timestamp: new Date('2024-01-15T10:30:00'),
      riskLevel: 'Low'
    },
    {
      id: '2',
      patientId: 'P002',
      patientName: 'Emma Davis',
      imageUrl: 'https://images.pexels.com/photos/7659565/pexels-photo-7659565.jpeg?auto=compress&cs=tinysrgb&w=150',
      prediction: 'Severe DR',
      confidence: 0.89,
      timestamp: new Date('2024-01-15T11:45:00'),
      riskLevel: 'High'
    },
    {
      id: '3',
      patientId: 'P003',
      patientName: 'Michael Johnson',
      imageUrl: 'https://images.pexels.com/photos/7659566/pexels-photo-7659566.jpeg?auto=compress&cs=tinysrgb&w=150',
      prediction: 'No DR',
      confidence: 0.95,
      timestamp: new Date('2024-01-15T14:20:00'),
      riskLevel: 'None'
    },
    {
      id: '4',
      patientId: 'P004',
      patientName: 'Sarah Wilson',
      imageUrl: 'https://images.pexels.com/photos/7659567/pexels-photo-7659567.jpeg?auto=compress&cs=tinysrgb&w=150',
      prediction: 'Moderate DR',
      confidence: 0.87,
      timestamp: new Date('2024-01-15T15:10:00'),
      riskLevel: 'Medium'
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High': return 'text-red-600 bg-red-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'Low': return 'text-blue-600 bg-blue-50';
      default: return 'text-green-600 bg-green-50';
    }
  };

  const getPredictionColor = (prediction: string) => {
    if (prediction.includes('Severe')) return 'text-red-700';
    if (prediction.includes('Moderate')) return 'text-orange-600';
    if (prediction.includes('Mild')) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Detection Results</h2>
            <p className="text-gray-600">Recent diabetic retinopathy analysis results</p>
          </div>
          
          <div className="flex space-x-3">
            <button className="flex items-center px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </button>
            <button className="flex items-center px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-lg text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Scans</p>
                <p className="text-2xl font-bold">127</p>
              </div>
              <Eye className="h-8 w-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 rounded-lg text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">No DR Detected</p>
                <p className="text-2xl font-bold">89</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-4 rounded-lg text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm">Mild/Moderate</p>
                <p className="text-2xl font-bold">31</p>
              </div>
              <Calendar className="h-8 w-8 text-yellow-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-red-500 to-red-600 p-4 rounded-lg text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">Severe DR</p>
                <p className="text-2xl font-bold">7</p>
              </div>
              <User className="h-8 w-8 text-red-200" />
            </div>
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left py-4 px-6 font-medium text-gray-900">Patient</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900">Image</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900">Diagnosis</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900">Confidence</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900">Risk Level</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900">Date</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockResults.map((result) => (
                <tr key={result.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-gray-900">{result.patientName}</p>
                      <p className="text-sm text-gray-500">{result.patientId}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <img
                      src={result.imageUrl}
                      alt="Retinal scan"
                      className="w-16 h-16 rounded-lg object-cover border"
                    />
                  </td>
                  <td className="py-4 px-6">
                    <span className={`font-medium ${getPredictionColor(result.prediction)}`}>
                      {result.prediction}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {(result.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(result.riskLevel)}`}>
                      {result.riskLevel}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-600">
                    {result.timestamp.toLocaleDateString()}
                    <br />
                    <span className="text-xs text-gray-400">
                      {result.timestamp.toLocaleTimeString()}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ResultsSection;