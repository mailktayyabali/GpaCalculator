const SummaryCard = ({ gpa, totalCredits }) => {
    const gpaValue = parseFloat(gpa);

    // Dynamic Gradient based on GPA
    let gradient = 'from-slate-700 to-slate-900';

    if (gpaValue >= 3.5) {
        gradient = 'from-emerald-500 to-teal-600 shadow-emerald-500/20';
    } else if (gpaValue >= 3.0) {
        gradient = 'from-blue-500 to-indigo-600 shadow-blue-500/20';
    } else if (gpaValue >= 2.0) {
        gradient = 'from-amber-400 to-orange-500 shadow-amber-500/20';
    } else if (gpaValue > 0) {
        gradient = 'from-red-400 to-pink-500 shadow-red-500/20';
    }

    return (
        <div className="mt-8">
            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-6 text-white shadow-xl shadow-slate-200/50 transform transition-all duration-500`}>

                {/* Background decoration */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-white opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-black opacity-10 rounded-full blur-2xl"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4 md:gap-0">
                    <div>
                        <h2 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-0.5">Semester GPA</h2>
                        <div className="flex items-baseline justify-center md:justify-start gap-1.5">
                            <span className="text-5xl font-extrabold tracking-tight">
                                {gpa}
                            </span>
                            <span className="text-sm opacity-60 font-medium">/ 4.00</span>
                        </div>
                    </div>

                    <div className="w-full md:w-auto md:pl-8 md:border-l border-white/20">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl py-2 px-6 flex flex-col items-center md:items-start">
                            <div className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-0.5">Total Credits</div>
                            <div className="text-2xl font-bold">{totalCredits}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SummaryCard;
