import React from 'react';
import { UserPreferences } from '../types';
import { Clock, Calendar } from 'lucide-react';

interface PreferencesFormProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
}

export const PreferencesForm: React.FC<PreferencesFormProps> = ({ preferences, setPreferences }) => {
  const updatePreference = (field: keyof UserPreferences, value: string) => {
    setPreferences((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
      <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
        <Clock className="w-5 h-5 text-indigo-600" />
        Schedule Preferences
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Exam Date */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
             <Calendar className="w-4 h-4 text-gray-400" /> Exam Start Date
          </label>
          <input
            type="date"
            value={preferences.examDate}
            onChange={(e) => updatePreference('examDate', e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        {/* Start Time */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Daily Start Time</label>
          <input
            type="time"
            value={preferences.startTime}
            onChange={(e) => updatePreference('startTime', e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        {/* End Time */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Daily End Time</label>
          <input
            type="time"
            value={preferences.endTime}
            onChange={(e) => updatePreference('endTime', e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

      </div>
      <p className="text-sm text-gray-500 italic">
        * The AI will automatically schedule breaks within these hours.
      </p>
    </div>
  );
};