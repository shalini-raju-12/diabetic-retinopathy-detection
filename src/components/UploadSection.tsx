import React, { useState, useCallback } from 'react';
import { Upload, Camera, FileImage, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

const UploadSection: React.FC = () => {
  const [dragOver, setDragOver] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      handleImageUpload(files[0]);
    }
  }, []);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      processImage();
    };
    reader.readAsDataURL(file);
  };

  const processImage = () => {
    setIsProcessing(true);
    
    // Simulate CNN processing
    setTimeout(() => {
      setResult({
        prediction: 'Moderate DR',
        confidence: 0.87,
        features: {
          microaneurysms: 12,
          hemorrhages: 5,
          exudates: 8,
          cottonWoolSpots: 2
        },
        riskLevel: 'Medium'
      });
      setIsProcessing(false);
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Retinal Image Analysis</h2>
        
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upload Area */}
          <div className="space-y-4">
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                dragOver
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Upload className="h-8 w-8 text-gray-400" />
                </div>
                
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Upload Retinal Image
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Drag and drop your retinal fundus image or click to browse
                </p>
                
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Choose File
                </label>
              </div>
            </div>

            {/* Image Preview */}
            {uploadedImage && (
              <div className="border rounded-xl p-4">
                <h4 className="font-medium text-gray-900 mb-3">Uploaded Image</h4>
                <div className="relative">
                  <img
                    src={uploadedImage}
                    alt="Uploaded retinal"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  {isProcessing && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                      <div className="text-white text-center">
                        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                        <p>Processing with CNN...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Results Panel */}
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-medium text-gray-900 mb-4 flex items-center">
                <Camera className="h-5 w-5 mr-2" />
                CNN Analysis Results
              </h4>
              
              {!result ? (
                <div className="text-center py-8">
                  <FileImage className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Upload an image to see analysis results</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                    <div>
                      <p className="font-medium text-gray-900">Diagnosis</p>
                      <p className="text-lg font-semibold text-orange-600">{result.prediction}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Confidence</p>
                      <p className="text-2xl font-bold text-blue-600">{(result.confidence * 100).toFixed(1)}%</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white p-3 rounded-lg border">
                      <p className="text-xs text-gray-500">Microaneurysms</p>
                      <p className="text-lg font-semibold">{result.features.microaneurysms}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border">
                      <p className="text-xs text-gray-500">Hemorrhages</p>
                      <p className="text-lg font-semibold">{result.features.hemorrhages}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border">
                      <p className="text-xs text-gray-500">Exudates</p>
                      <p className="text-lg font-semibold">{result.features.exudates}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border">
                      <p className="text-xs text-gray-500">Cotton Wool Spots</p>
                      <p className="text-lg font-semibold">{result.features.cottonWoolSpots}</p>
                    </div>
                  </div>

                  <div className={`flex items-center p-4 rounded-lg ${
                    result.riskLevel === 'High' ? 'bg-red-50 text-red-800' :
                    result.riskLevel === 'Medium' ? 'bg-yellow-50 text-yellow-800' :
                    'bg-green-50 text-green-800'
                  }`}>
                    {result.riskLevel === 'High' ? (
                      <AlertCircle className="h-5 w-5 mr-2" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5 mr-2" />
                    )}
                    <div>
                      <p className="font-medium">Risk Level: {result.riskLevel}</p>
                      <p className="text-sm opacity-80">
                        {result.riskLevel === 'Medium' && 'Regular monitoring recommended'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadSection;