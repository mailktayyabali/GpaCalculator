const ModeToggle = ({ mode, setMode }) => {
    return (
        <div className="flex justify-center mb-8 relative z-10">
            <div className="bg-white/80 backdrop-blur-md p-1 rounded-full inline-flex border border-slate-200 shadow-sm">
                <button
                    onClick={() => setMode('grade')}
                    className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${mode === 'grade'
                            ? 'bg-slate-800 text-white shadow-md transform scale-105'
                            : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                >
                    By Grade
                </button>
                <button
                    onClick={() => setMode('marks')}
                    className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${mode === 'marks'
                            ? 'bg-slate-800 text-white shadow-md transform scale-105'
                            : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                >
                    By Marks
                </button>
            </div>
        </div>
    );
};

export default ModeToggle;
