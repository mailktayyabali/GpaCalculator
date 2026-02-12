import { gradeScale } from '../utils/gpaLogic';

const CourseItem = ({ course, index, mode, onChange, onRemove }) => {
    return (
        <div className="group relative p-4 bg-white/70 backdrop-blur-md border border-white/50 shadow-sm rounded-xl hover:shadow-md transition-all duration-300 md:grid md:grid-cols-12 md:gap-4 md:items-center">

            {/* Mobile Remove Button (Absolute Top Right) */}
            <button
                onClick={() => onRemove(index)}
                className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 transition-colors md:hidden"
                title="Remove Course"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            {/* Course Name */}
            <div className="mb-3 md:mb-0 md:col-span-5">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 md:hidden">Course Name</label>
                <input
                    type="text"
                    placeholder="e.g. Biology 101"
                    value={course.name}
                    onChange={(e) => onChange(index, 'name', e.target.value)}
                    className="w-full bg-slate-50/50 md:bg-transparent border border-slate-200/60 md:border-b-2 md:border-t-0 md:border-x-0 rounded-lg md:rounded-none py-1.5 px-3 md:px-1 text-sm text-slate-700 placeholder-slate-400 font-medium focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 md:focus:ring-0 transition-all"
                />
            </div>

            {/* Grade / Marks Input */}
            <div className="flex gap-3 md:contents">
                <div className="flex-1 md:col-span-3">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 md:hidden">
                        {mode === 'grade' ? 'Grade' : 'Marks'}
                    </label>
                    {mode === 'grade' ? (
                        <div className="relative">
                            <select
                                value={course.grade}
                                onChange={(e) => onChange(index, 'grade', e.target.value)}
                                className="w-full bg-slate-50/50 border border-slate-200/60 rounded-lg py-2 px-3 text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer appearance-none hover:bg-slate-100"
                            >
                                <option value="" disabled>Select</option>
                                {gradeScale.map((g) => (
                                    <option key={g.label} value={g.label}>
                                        {g.label} ({g.value})
                                    </option>
                                ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                                <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                            </div>
                        </div>
                    ) : (
                        <div className="relative">
                            <input
                                type="number"
                                placeholder="0-100"
                                min="0"
                                max="100"
                                value={course.marks || ''}
                                onChange={(e) => onChange(index, 'marks', e.target.value)}
                                className="w-full bg-slate-50/50 border border-slate-200/60 rounded-lg py-2 px-3 text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all hover:bg-slate-100"
                            />
                        </div>
                    )}
                </div>

                {/* Credits Input */}
                <div className="flex-1 md:col-span-3">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 md:hidden">Credits</label>
                    <input
                        type="number"
                        placeholder="Hrs"
                        min="0"
                        value={course.credits}
                        onChange={(e) => onChange(index, 'credits', e.target.value)}
                        className="w-full bg-slate-50/50 border border-slate-200/60 rounded-lg py-2 px-3 text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all hover:bg-slate-100"
                    />
                </div>
            </div>

            {/* Desktop Remove Button */}
            <div className="hidden md:flex md:col-span-1 justify-end">
                <button
                    onClick={() => onRemove(index)}
                    className="text-slate-300 hover:text-red-500 transition-colors p-1.5 rounded-full hover:bg-red-50"
                    title="Remove Course"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default CourseItem;
