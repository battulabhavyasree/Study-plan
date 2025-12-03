import React from 'react';
import { Subject } from '../types';
import { Trash2, Plus, Target, BookOpen, AlertCircle, ListChecks } from 'lucide-react';

interface SubjectInputProps {
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
}

export const SubjectInput: React.FC<SubjectInputProps> = ({ subjects, setSubjects }) => {
  const addSubject = () => {
    setSubjects([
      ...subjects,
      {
        id: crypto.randomUUID(),
        name: '',
        currentMarks: 0,
        targetMarks: 0,
        totalMarks: 100,
        topics: '',
      },
    ]);
  };

  const updateSubject = (id: string, field: keyof Subject, value: string | number) => {
    setSubjects(
      subjects.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          Subjects, Marks & Topics
        </h3>
        <button
          onClick={addSubject}
          className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Subject
        </button>
      </div>

      <div className="space-y-4">
        {subjects.map((subject, index) => (
          <div
            key={subject.id}
            className="group relative bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              
              {/* Subject Name */}
              <div className="md:col-span-4 space-y-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Subject Name</label>
                <input
                  type="text"
                  placeholder="e.g. Mathematics"
                  value={subject.name}
                  onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Current Marks */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Current</label>
                <input
                  type="number"
                  placeholder="0"
                  value={subject.currentMarks}
                  onChange={(e) => updateSubject(subject.id, 'currentMarks', Number(e.target.value))}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>

              {/* Target Marks */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide flex items-center gap-1">
                  Target <Target className="w-3 h-3" />
                </label>
                <input
                  type="number"
                  placeholder="100"
                  value={subject.targetMarks}
                  onChange={(e) => updateSubject(subject.id, 'targetMarks', Number(e.target.value))}
                  className="w-full px-3 py-2 bg-indigo-50 border border-indigo-200 text-indigo-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-semibold"
                />
              </div>

              {/* Total Marks */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total</label>
                <input
                  type="number"
                  placeholder="100"
                  value={subject.totalMarks}
                  onChange={(e) => updateSubject(subject.id, 'totalMarks', Number(e.target.value))}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-gray-500"
                />
              </div>

              {/* Remove Button */}
              <div className="md:col-span-2 flex justify-end pt-6">
                 {subjects.length > 1 && (
                  <button
                    onClick={() => removeSubject(subject.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    title="Remove Subject"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Topics Input */}
            <div className="mt-4 space-y-1">
               <label className="text-xs font-medium text-gray-500 uppercase tracking-wide flex items-center gap-1">
                  <ListChecks className="w-3 h-3" /> Topics to Cover
               </label>
               <textarea
                  placeholder="Enter topics separated by commas (e.g. Algebra, Calculus, Geometry)"
                  value={subject.topics}
                  onChange={(e) => updateSubject(subject.id, 'topics', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all h-20 text-sm resize-none"
               />
            </div>
            
            {/* Gap Indicator */}
            <div className="absolute top-2 right-2 md:top-2 md:right-2 text-xs font-medium">
               {subject.targetMarks > subject.currentMarks && (
                   <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                       <AlertCircle className="w-3 h-3" /> Gap: {subject.targetMarks - subject.currentMarks}
                   </span>
               )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};