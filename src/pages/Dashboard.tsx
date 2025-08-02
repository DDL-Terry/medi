import React from 'react';
import { 
  Pill, 
  Activity, 
  Calendar, 
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      title: 'Active Medications',
      value: '5',
      icon: Pill,
      color: 'bg-blue-500',
      change: '+2 this month'
    },
    {
      title: 'Symptoms Tracked',
      value: '12',
      icon: Activity,
      color: 'bg-green-500',
      change: '+3 this week'
    },
    {
      title: 'Upcoming Appointments',
      value: '3',
      icon: Calendar,
      color: 'bg-purple-500',
      change: 'Next: Tomorrow'
    },
    {
      title: 'Health Score',
      value: '85%',
      icon: TrendingUp,
      color: 'bg-orange-500',
      change: '+5% this month'
    }
  ];

  const recentActivities = [
    {
      type: 'medication',
      message: 'Took Lisinopril 10mg',
      time: '2 hours ago',
      status: 'completed'
    },
    {
      type: 'symptom',
      message: 'Logged headache (mild)',
      time: '4 hours ago',
      status: 'logged'
    },
    {
      type: 'appointment',
      message: 'Cardiology appointment scheduled',
      time: '1 day ago',
      status: 'scheduled'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome to Your Health Dashboard
        </h1>
        <p className="text-xl text-gray-600">
          Track your medications, symptoms, and appointments all in one place
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  {activity.status === 'completed' && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                  {activity.status === 'logged' && (
                    <Activity className="w-5 h-5 text-blue-500" />
                  )}
                  {activity.status === 'scheduled' && (
                    <Calendar className="w-5 h-5 text-purple-500" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Health Alerts</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="text-sm font-medium text-yellow-800">Medication Reminder</p>
                <p className="text-xs text-yellow-600">Take your evening medications in 2 hours</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-blue-800">Upcoming Appointment</p>
                <p className="text-xs text-blue-600">Dr. Smith - Tomorrow at 2:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;