export interface User {
  id: string;
  name: string;
  email: string;
  role: 'doctor' | 'technician' | 'admin';
}

export interface DetectionResult {
  id: string;
  patientId: string;
  imageUrl: string;
  prediction: 'No DR' | 'Mild' | 'Moderate' | 'Severe' | 'Proliferative DR';
  confidence: number;
  timestamp: Date;
  features: {
    microaneurysms: number;
    hemorrhages: number;
    exudates: number;
    cottonWoolSpots: number;
  };
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  auc: number;
}