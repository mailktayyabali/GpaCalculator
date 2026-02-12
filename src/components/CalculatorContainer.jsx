import { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import ModeToggle from './ModeToggle';
import CourseList from './CourseList';
import SummaryCard from './SummaryCard';
import { calculateGpa } from '../utils/gpaLogic';

const CalculatorContainer = () => {
    const [courses, setCourses] = useState([
        { name: '', grade: '', marks: '', credits: '' },
        { name: '', grade: '', marks: '', credits: '' },
        { name: '', grade: '', marks: '', credits: '' },
        { name: '', grade: '', marks: '', credits: '' },
    ]);
    const [mode, setMode] = useState('grade'); // 'grade' or 'marks'
    const [gpa, setGpa] = useState(0);
    const [totalCredits, setTotalCredits] = useState(0);

    useEffect(() => {
        const calculatedGpa = calculateGpa(courses, mode);
        setGpa(calculatedGpa);

        const credits = courses.reduce((sum, course) => {
            // Only count credits if there's a valid grade/mark to go with it
            if (mode === 'grade' && !course.grade) return sum;
            if (mode === 'marks' && !course.marks) return sum;

            const credit = parseFloat(course.credits);
            return !isNaN(credit) ? sum + credit : sum;
        }, 0);
        setTotalCredits(credits);
    }, [courses, mode]);

    const handleCourseChange = (index, field, value) => {
        const newCourses = [...courses];
        newCourses[index][field] = value;
        setCourses(newCourses);
    };

    const addCourse = () => {
        setCourses([...courses, { name: '', grade: '', marks: '', credits: '' }]);
    };

    const removeCourse = (index) => {
        if (courses.length > 1) {
            const newCourses = courses.filter((_, i) => i !== index);
            setCourses(newCourses);
        }
    };

    const clearAll = () => {
        if (window.confirm('Are you sure you want to clear all courses?')) {
            setCourses([{ name: '', grade: '', marks: '', credits: '' }]);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto px-4 md:px-0">
            <Header />

            <ModeToggle mode={mode} setMode={setMode} />

            <CourseList
                courses={courses}
                mode={mode}
                onCourseChange={handleCourseChange}
                onCourseRemove={removeCourse}
                onAddCourse={addCourse}
                onClearAll={clearAll}
            />

            <SummaryCard gpa={gpa} totalCredits={totalCredits} />

            <Footer />
        </div>
    );
};

export default CalculatorContainer;
