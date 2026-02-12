import CourseItem from './CourseItem';

const CourseList = ({ courses, mode, onCourseChange, onCourseRemove, onAddCourse, onClearAll }) => {
    return (
        <div className="space-y-3">
            {/* Desktop Header Labels - Subtle */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-4 mb-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-5">
                <div className="col-span-5">Course Details</div>
                <div className="col-span-3">{mode === 'grade' ? 'Grade' : 'Marks'}</div>
                <div className="col-span-3">Credits</div>
                <div className="col-span-1"></div>
            </div>

            <div className="space-y-2.5">
                {courses.map((course, index) => (
                    <CourseItem
                        key={index}
                        index={index}
                        course={course}
                        mode={mode}
                        onChange={onCourseChange}
                        onRemove={onCourseRemove}
                    />
                ))}
            </div>

            <div className="pt-4 flex justify-between items-center px-2">
                <button
                    onClick={onClearAll}
                    className="text-xs font-semibold text-slate-400 hover:text-red-500 transition-colors px-3 py-1.5 rounded hover:bg-red-50/50"
                >
                    Clear All
                </button>

                <button
                    onClick={onAddCourse}
                    className="flex items-center gap-1.5 px-5 py-2 bg-slate-800 hover:bg-slate-900 text-slate-50 text-xs font-bold rounded-full shadow-lg hover:shadow-xl hover:shadow-slate-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    Add Course
                </button>
            </div>
        </div>
    );
};

export default CourseList;
