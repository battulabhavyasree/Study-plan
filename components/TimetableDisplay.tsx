import React from 'react';
import { StudyPlanResponse } from '../types';
import { Download, Coffee, BookCheck, TrendingUp, CalendarDays } from 'lucide-react';

interface TimetableDisplayProps {
  plan: StudyPlanResponse;
  onReset: () => void;
}

export const TimetableDisplay: React.FC<TimetableDisplayProps> = ({ plan, onReset }) => {
  return (
    <div className="animate-fade-in space-y-8">
      
      {/* Header / Strategy */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-8 rounded-2xl shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-indigo-200" />
            Your Strategy
          </h2>
          <button 
            onClick={() => window.print()}
            className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition-all flex items-center gap-2 text-sm font-medium"
          >
            <Download className="w-4 h-4" /> Print / Save PDF
          </button>
        </div>
        <p className="text-indigo-100 text-lg leading-relaxed max-w-4xl">
          {plan.strategyOverview}
        </p>
      </div>

      {/* Daily Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {plan.dailySchedules.map((day, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-indigo-500" />
                {day.day}
              </h3>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                {day.slots.length} Sessions
              </span>
            </div>
            
            <div className="divide-y divide-gray-100 flex-1">
              {day.slots.map((slot, sIdx) => (
                <div 
                  key={sIdx} 
                  className={`p-4 transition-colors ${slot.isBreak ? 'bg-amber-50/50' : 'hover:bg-gray-50'}`}
                >
                  <div className="flex items-start gap-4">
                    {/* Time */}
                    <div className="w-24 flex-shrink-0 pt-1">
                      <span className="text-sm font-mono font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {slot.timeRange}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-semibold ${slot.isBreak ? 'text-amber-700' : 'text-indigo-900'}`}>
                          {slot.subject}
                        </h4>
                        {slot.isBreak && <Coffee className="w-4 h-4 text-amber-500" />}
                        {!slot.isBreak && <BookCheck className="w-4 h-4 text-indigo-300" />}
                      </div>
                      
                      <p className="text-gray-600 text-sm">
                        {slot.activity}
                      </p>
                      
                      {!slot.isBreak && slot.focusReason && (
                        <div className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                          {slot.focusReason}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <button
          onClick={onReset}
          className="text-gray-500 hover:text-gray-800 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-800 transition-all"
        >
          Create New Schedule
        </button>
      </div>

    </div>
  );
};