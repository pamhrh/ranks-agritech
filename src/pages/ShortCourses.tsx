import React, { useState, useEffect } from 'react';
import { ChevronRight, BookOpen, Star, Clock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface Course {
    id: string;
    title: string;
    description: string;
    duration: string;
    level: string;
    rating: number;
    featured?: boolean;
    new?: boolean;
    courseUrl: string;
}

export default function ShortCoursesPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
    const [selectedLevel, setSelectedLevel] = useState<string>('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const coursesPerPage = 12;

    useEffect(() => {
        const loadCourses = async () => {
            try {
                const response = await fetch('/data/courses.json');
                const data = await response.json();
                setCourses(data);
                setFilteredCourses(data);
                setLoading(false);
            } catch (error) {
                console.error('Error loading courses:', error);
                setLoading(false);
            }
        };

        loadCourses();
    }, []);

    // Filter courses by level
    useEffect(() => {
        if (selectedLevel === 'All') {
            setFilteredCourses(courses);
        } else {
            setFilteredCourses(courses.filter(course => course.level === selectedLevel));
        }
        setCurrentPage(1);
    }, [selectedLevel, courses]);

    // Pagination
    const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
    const startIndex = (currentPage - 1) * coursesPerPage;
    const paginatedCourses = filteredCourses.slice(startIndex, startIndex + coursesPerPage);

    const levels = ['All', 'Foundation', 'Intermediate', 'Advanced'];
    const levelCounts = {
        'All': courses.length,
        'Foundation': courses.filter(c => c.level === 'Foundation').length,
        'Intermediate': courses.filter(c => c.level === 'Intermediate').length,
        'Advanced': courses.filter(c => c.level === 'Advanced').length,
    };

    if (loading) {
        return (
            <div className="bg-background-light min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <p className="mt-4 text-slate-600 font-medium">Loading courses...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-background-light min-h-screen">
            {/* Hero Section */}
            <section className="bg-secondary text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 dot-pattern"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="flex items-center gap-2 text-sm text-primary font-bold mb-4">
                            <Link to="/">Home</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span>Training Courses</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black mb-6">Agri-Advisory, Agriculture and Agribusiness Short Courses</h1>
                        <p className="text-xl text-slate-300 max-w-3xl">
                            Practical, expert-led agri-tech training programs designed to empower farmers, agribusiness owners, and agricultural professionals across Africa. Explore {courses.length}+ comprehensive courses covering all aspects of modern precision agriculture and agri-advisory.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Content Area */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                        {/* Sidebar (Filters) */}
                        <div className="lg:col-span-1 border-r border-slate-200 pr-0 lg:pr-8">
                            <div className="sticky top-28 space-y-8">
                                <div>
                                    <h3 className="text-xl font-bold text-secondary mb-4 pb-2 border-b-2 border-primary/20">Filter by Level</h3>
                                    <ul className="space-y-3">
                                        {levels.map(level => (
                                            <li 
                                                key={level}
                                                onClick={() => setSelectedLevel(level)}
                                                className={`flex items-center gap-3 cursor-pointer font-medium transition-all p-2 rounded-lg ${
                                                    selectedLevel === level
                                                        ? 'text-primary font-bold bg-primary/5'
                                                        : 'text-slate-600 hover:text-primary'
                                                }`}
                                            >
                                                <ChevronRight className="w-4 h-4" /> 
                                                {level} ({(levelCounts as any)[level]})
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-2xl border border-primary/20">
                                    <h4 className="font-bold text-secondary mb-2 flex items-center gap-2">
                                        <Zap className="w-5 h-5 text-primary" />
                                        Featured Benefits
                                    </h4>
                                    <ul className="text-sm text-slate-700 space-y-3">
                                        <li className="flex items-start gap-2">
                                            <span className="text-primary font-bold mt-1">✓</span>
                                            <span>Expert-led instruction</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-primary font-bold mt-1">✓</span>
                                            <span>Industry certifications</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-primary font-bold mt-1">✓</span>
                                            <span>Flexible schedules</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center">
                                    <h4 className="font-bold text-secondary mb-2">Need Custom Training?</h4>
                                    <p className="text-sm text-slate-500 mb-4">We can tailor a program specifically for your organization.</p>
                                    <Link to="/contact" className="px-6 py-3 w-full inline-block bg-secondary text-white font-bold text-sm hover:bg-secondary/90 transition-all rounded-lg">
                                        Contact Our Team
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Course Grid */}
                        <div className="lg:col-span-3">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-2xl font-black text-secondary">Available Courses ({filteredCourses.length})</h2>
                                <div className="text-sm text-slate-600">
                                    Page {currentPage} of {totalPages}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-8">
                                {paginatedCourses.map((course, i) => (
                                    <motion.div
                                        key={course.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-primary transition-all group flex flex-col h-full"
                                    >
                                        {/* Course Image with Badges */}
                                        <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden relative">
                                            <img
                                                src={`https://picsum.photos/seed/${course.id}/600/400?random=${Math.random()}`}
                                                alt={course.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                onError={(e) => {
                                                    (e.target as any).src = `https://images.unsplash.com/photo-1500382017468-f049863256f9?w=600&h=400&fit=crop`;
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 group-hover:to-black/40 transition-all"></div>
                                            
                                            {/* Badges */}
                                            <div className="absolute top-4 right-4 flex flex-col gap-2">
                                                {course.new && (
                                                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                                                        NEW
                                                    </div>
                                                )}
                                                {course.featured && (
                                                    <div className="bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                                                        FEATURED
                                                    </div>
                                                )}
                                            </div>

                                            {/* Duration & Level */}
                                            <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
                                                <span className="inline-block bg-white/90 backdrop-blur text-secondary px-3 py-1 rounded-full text-xs font-bold">
                                                    {course.duration}
                                                </span>
                                                <span className="inline-block bg-white/90 backdrop-blur text-secondary px-3 py-1 rounded-full text-xs font-bold">
                                                    {course.level}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-6 flex flex-col flex-grow">
                                            {/* Rating */}
                                            <div className="flex items-center gap-2 mb-3">
                                                <div className="flex items-center gap-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            className={`w-4 h-4 ${
                                                                i < Math.floor(course.rating)
                                                                    ? 'fill-amber-400 text-amber-400'
                                                                    : 'text-slate-300'
                                                            }`}
                                                        />
                                                    ))}
                                                </div>
                                                <span className="text-sm font-bold text-slate-700">{course.rating}</span>
                                            </div>

                                            {/* Title */}
                                            <h3 className="font-bold text-lg text-secondary leading-tight group-hover:text-primary transition-colors mb-3">
                                                {course.title}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                                {course.description}
                                            </p>

                                            {/* CTA Button */}
                                            <Link 
                                                to={`/courses/${course.id}`}
                                                className="w-full px-6 py-3 bg-slate-50 border-2 border-slate-200 text-secondary font-black uppercase tracking-wider text-sm hover:bg-primary hover:border-primary hover:text-white transition-all rounded-lg text-center block"
                                            >
                                                View Details
                                            </Link>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex items-center justify-center gap-2 mt-12">
                                    <button
                                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                        disabled={currentPage === 1}
                                        className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        Previous
                                    </button>
                                    
                                    {[...Array(totalPages)].map((_, i) => (
                                        <button
                                            key={i + 1}
                                            onClick={() => setCurrentPage(i + 1)}
                                            className={`px-3 py-2 rounded-lg font-medium transition-all ${
                                                currentPage === i + 1
                                                    ? 'bg-primary text-white'
                                                    : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                                            }`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                    
                                    <button
                                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                        disabled={currentPage === totalPages}
                                        className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        Next
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}

