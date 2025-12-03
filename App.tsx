import React, { useState } from 'react';
import { Subject, UserPreferences, AppState, StudyPlanResponse } from './types';
import { SubjectInput } from './components/SubjectInput';
import { PreferencesForm } from './components/PreferencesForm';
import { TimetableDisplay } from './components/TimetableDisplay';
import { generateStudyPlan } from './services/geminiService';
import { BrainCircuit, ChevronRight, Loader2, Sparkles } from 'lucide-react';

const INITIAL_SUBJECTS: Subject[] = [
  { 
    id: '1', 
    name: 'Mathematics', 
    currentMarks: 65, 
    targetMarks: 90, 
    totalMarks: 100, 
    topics: 'Calculus, Vectors, Probability' 
  },
  { 
    id: '2', 
    name: 'Physics', 
    currentMarks: 55, 
    targetMarks: 85, 
    totalMarks: 100, 
    topics: 'Thermodynamics, Newton\'s Laws, Optics' 
  },
  { 
    id: '3', 
    name: 'English', 
    currentMarks: 75, 
    targetMarks: 85, 
    totalMarks: 100, 
    topics: 'Essay Writing, Hamlet, Poetry Analysis' 
  },
];

const INITIAL_PREFS: UserPreferences = {
  startTime: '09:00',
  endTime: '18:00',
  examDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 1 week from now
};

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [preferences, setPreferences] = useState<UserPreferences>(INITIAL_PREFS);
  const [studyPlan, setStudyPlan] = useState<StudyPlanResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleGenerate = async () => {
    if (subjects.length === 0) {
      setErrorMsg("Please add at least one subject.");
      return;
    }
    setErrorMsg('');
    setAppState(AppState.LOADING);
    
    try {
      const plan = await generateStudyPlan(subjects, preferences);
      setStudyPlan(plan);
      setAppState(AppState.RESULT);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to generate plan. Please check your connection or try again.");
      setAppState(AppState.ERROR);
    }
  };

  const renderLanding = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-fade-in">
      <div className="relative">
        <div className="absolute -inset-4 bg-indigo-500 rounded-full opacity-20 blur-xl animate-pulse"></div>
        <BrainCircuit className="w-24 h-24 text-indigo-600 relative z-10" />
      </div>
      <div className="space-y-4 max-w-2xl">
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
          Turn Exam Stress into <span className="text-indigo-600">Success</span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Stop wondering what to study. Our AI analyzes your weak spots and specific topics to build a personalized timetable.
        </p>
      </div>
      <button
        onClick={() => setAppState(AppState.INPUT)}
        className="group bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-300 transition-all flex items-center gap-3"
      >
        Create My Plan 
        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );

  const renderInput = () => (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Configure Your Schedule</h2>
        <p className="text-gray-500">Tell us about your subjects, marks, and the specific topics you need to cover.</p>
      </div>

      <PreferencesForm preferences={preferences} setPreferences={setPreferences} />
      
      <SubjectInput subjects={subjects} setSubjects={setSubjects} />

      {errorMsg && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r shadow-sm">
           <p className="text-red-700 font-medium">{errorMsg}</p>
        </div>
      )}

      <div className="flex justify-center pt-6">
        <button
          onClick={handleGenerate}
          disabled={subjects.length === 0}
          className="bg-indigo-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl text-lg font-semibold shadow-md hover:bg-indigo-700 transition-all flex items-center gap-2"
        >
          <Sparkles className="w-5 h-5" /> Generate Timetable
        </button>
      </div>
    </div>
  );

  const renderLoading = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
      <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-gray-800">Structuring Your Topics...</h3>
        <p className="text-gray-500 max-w-md">
          We are allocating your specific topics to the best time slots based on your mark gaps.
        </p>
      </div>
    </div>
  );

  const renderResult = () => (
    <div className="max-w-6xl mx-auto pb-12">
       {studyPlan && (
         <TimetableDisplay 
            plan={studyPlan} 
            onReset={() => setAppState(AppState.INPUT)} 
         />
       )}
    </div>
  );

  const renderError = () => (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      <div className="bg-red-100 p-4 rounded-full">
        <BrainCircuit className="w-12 h-12 text-red-500" />
      </div>
      <h3 className="text-xl font-bold text-gray-800">Oops! Something went wrong.</h3>
      <p className="text-gray-600">{errorMsg}</p>
      <button
        onClick={() => setAppState(AppState.INPUT)}
        className="text-indigo-600 font-semibold hover:underline"
      >
        Try Again
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setAppState(AppState.LANDING)}
          >
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">AcePlan<span className="text-indigo-600">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
             {appState !== AppState.LANDING && (
                <>
                  <span className={`${appState === AppState.INPUT ? 'text-indigo-600' : ''}`}>1. Configure</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                  <span className={`${appState === AppState.RESULT ? 'text-indigo-600' : ''}`}>2. Schedule</span>
                </>
             )}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {appState === AppState.LANDING && renderLanding()}
        {appState === AppState.INPUT && renderInput()}
        {appState === AppState.LOADING && renderLoading()}
        {appState === AppState.RESULT && renderResult()}
        {appState === AppState.ERROR && renderError()}
      </main>

    </div>
  );
}