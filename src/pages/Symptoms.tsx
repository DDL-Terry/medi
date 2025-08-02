import React, { useState } from 'react';
import { Plus, Activity, Calendar, TrendingUp, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface Symptom {
  id: string;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  date: string;
  time: string;
  duration?: string;
  triggers?: string;
  notes?: string;
}

const Symptoms = () => {
  const [symptoms, setSymptoms] = useState<Symptom[]>([
    {
      id: '1',
      name: 'Headache',
      severity: 'mild',
      date: '2024-01-20',
      time: '14:30',
      duration: '2 hours',
      triggers: 'Stress, lack of sleep',
      notes: 'Felt better after rest'
    },
    {
      id: '2',
      name: 'Fatigue',
      severity: 'moderate',
      date: '2024-01-19',
      time: '10:00',
      duration: 'All day',
      notes: 'Persistent tiredness despite adequate sleep'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingSymptom, setEditingSymptom] = useState<Symptom | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    severity: 'mild' as 'mild' | 'moderate' | 'severe',
    date: '',
    time: '',
    duration: '',
    triggers: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingSymptom) {
      setSymptoms(symptoms.map(symptom => 
        symptom.id === editingSymptom.id 
          ? { ...formData, id: editingSymptom.id }
          : symptom
      ));
      toast.success('Symptom updated successfully!');
    } else {
      const newSymptom: Symptom = {
        ...formData,
        id: Date.now().toString()
      };
      setSymptoms([...symptoms, newSymptom]);
      toast.success('Symptom logged successfully!');
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      severity: 'mild',
      date: '',
      time: '',
      duration: '',
      triggers: '',
      notes: ''
    });
    setShowForm(false);
    setEditingSymptom(null);
  };

  const handleEdit = (symptom: Symptom) => {
    setFormData(symptom);
    setEditingSymptom(symptom);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setSymptoms(symptoms.filter(symptom => symptom.id !== id));
    toast.success('Symptom deleted successfully!');
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild': return 'bg-green-100 text-green-800 border-green-200';
      case 'moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'severe': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Symptoms</h1>
        <p className="text-xl text-gray-600">Track and monitor your symptoms over time</p>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2 shadow-lg"
        >
          <Plus className="w-5 h-5" />
          <span>Log New Symptom</span>
        </button>
      </div>

      {showForm && (
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {editingSymptom ? 'Edit Symptom' : 'Log New Symptom'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Symptom Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="e.g., Headache, Fatigue, Nausea"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Severity
                </label>
                <select
                  required
                  value={formData.severity}
                  onChange={(e) => setFormData({ ...formData, severity: e.target.value as 'mild' | 'moderate' | 'severe' })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="mild">Mild</option>
                  <option value="moderate">Moderate</option>
                  <option value="severe">Severe</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration (Optional)
                </label>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="e.g., 2 hours, All day"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Triggers (Optional)
                </label>
                <input
                  type="text"
                  value={formData.triggers}
                  onChange={(e) => setFormData({ ...formData, triggers: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="e.g., Stress, Food, Weather"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (Optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                rows={3}
                placeholder="Additional details about the symptom..."
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                {editingSymptom ? 'Update Symptom' : 'Log Symptom'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {symptoms.map((symptom) => (
          <div key={symptom.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-indigo-100 p-2 rounded-lg">
                  <Activity className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{symptom.name}</h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(symptom.severity)}`}>
                    {symptom.severity.charAt(0).toUpperCase() + symptom.severity.slice(1)}
                  </span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(symptom)}
                  className="text-gray-400 hover:text-indigo-600 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(symptom.id)}
                  className="text-gray-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">
                  {new Date(symptom.date).toLocaleDateString()} at {symptom.time}
                </span>
              </div>
              {symptom.duration && (
                <div className="flex items-center space-x-2 text-gray-600">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">Duration: {symptom.duration}</span>
                </div>
              )}
              {symptom.triggers && (
                <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                  <p className="text-sm text-orange-800">
                    <strong>Triggers:</strong> {symptom.triggers}
                  </p>
                </div>
              )}
              {symptom.notes && (
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">{symptom.notes}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {symptoms.length === 0 && !showForm && (
        <div className="text-center py-12">
          <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-500 mb-2">No symptoms logged yet</h3>
          <p className="text-gray-400">Click "Log New Symptom" to get started</p>
        </div>
      )}
    </div>
  );
};

export default Symptoms;