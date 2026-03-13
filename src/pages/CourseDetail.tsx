import React, { useState, useEffect } from 'react';
import { ChevronLeft, Phone, Mail, MessageCircle } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';

interface CourseDetail {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  rating: number;
  featured?: boolean;
  new?: boolean;
  courseUrl: string;
  whatYouLearn?: string;
  courseOverview?: string;
  courseImpact?: {
    personalImpact?: string[];
    organizationalImpact?: string[];
  };
  courseObjectives?: string[];
  courseOutline?: string;
  prerequisites?: string;
  courseAdministration?: {
    customizedTraining?: string;
    requirements?: string;
    trainingFee?: string;
    certification?: string;
    accommodation?: string;
    payment?: string;
  };
  whoShouldAttend?: string[];
}

function cleanText(text: string | undefined): string {
  if (!text) return '';
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const response = await fetch('/data/courses-detailed.json');
        const courses = await response.json();
        const foundCourse = courses.find((c: CourseDetail) => c.id === courseId);
        setCourse(foundCourse || null);
        setLoading(false);
      } catch (error) {
        console.error('Error loading course:', error);
        setLoading(false);
      }
    };

    loadCourse();
  }, [courseId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-slate-600 font-medium">Loading course...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <p className="text-slate-600 font-medium mb-4">Course not found</p>
          <button
            onClick={() => navigate('/training-courses')}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="course-page bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen py-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/training-courses')}
          className="flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition font-semibold"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Courses
        </motion.button>

        {/* Course Title */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="course-title text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight"
        >
          {course.title}
        </motion.h1>

        {/* Course Meta */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="course-meta flex flex-wrap gap-4 mb-12 pb-8 border-b border-slate-300"
        >
          {course.duration && (
            <div className="flex items-center gap-2 text-slate-700 bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="font-semibold">Duration:</span>
              <span className="duration text-slate-600">{course.duration}</span>
            </div>
          )}
          {course.level && (
            <div className="flex items-center gap-2 text-slate-700 bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="font-semibold">Level:</span>
              <span className="text-slate-600">{course.level}</span>
            </div>
          )}
          {course.rating && (
            <div className="flex items-center gap-2 text-slate-700 bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="font-semibold">Rating:</span>
              <span className="text-slate-600">{course.rating}/5</span>
            </div>
          )}
        </motion.div>

        {/* Course Overview */}
        {course.courseOverview && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="course-overview mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Course Overview</h2>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-primary">
              <div className="text-lg text-slate-700 leading-relaxed space-y-4">
                {course.courseOverview.split('\n\n').map((paragraph, index) => (
                  <p key={index} className={index > 0 ? 'pl-6' : ''}>
                    {cleanText(paragraph)}
                  </p>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* Who Should Attend */}
        {course.whoShouldAttend && course.whoShouldAttend.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="course-audience mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Who Should Attend</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-white p-6 rounded-lg shadow-md">
              {course.whoShouldAttend.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-slate-700"
                >
                  <span className="text-primary font-bold text-xl leading-none mt-0.5">✓</span>
                  <span className="text-base">{cleanText(item)}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        )}

        {/* Course Impact */}
        {course.courseImpact &&
          (course.courseImpact.personalImpact?.length || 0 > 0 ||
            course.courseImpact.organizationalImpact?.length || 0 > 0) && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="course-impact mb-12"
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Course Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {course.courseImpact.personalImpact &&
                  course.courseImpact.personalImpact.length > 0 && (
                    <div className="personal-impact bg-blue-50 p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                      <h3 className="text-xl font-bold text-blue-900 mb-4">
                        Personal Impact
                      </h3>
                      <ul className="space-y-2">
                        {course.courseImpact.personalImpact.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-blue-800"
                          >
                            <span className="text-blue-600 font-bold">•</span>
                            <span>{cleanText(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {course.courseImpact.organizationalImpact &&
                  course.courseImpact.organizationalImpact.length > 0 && (
                    <div className="organizational-impact bg-green-50 p-6 rounded-lg shadow-md border-l-4 border-green-500">
                      <h3 className="text-xl font-bold text-green-900 mb-4">
                        Organizational Impact
                      </h3>
                      <ul className="space-y-2">
                        {course.courseImpact.organizationalImpact.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-green-800"
                          >
                            <span className="text-green-600 font-bold">•</span>
                            <span>{cleanText(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </motion.section>
          )}

        {/* Course Objectives */}
        {course.courseObjectives && course.courseObjectives.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="course-objectives mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Course Objectives</h2>
            <p className="text-slate-700 mb-4">
              By the end of this course, participants will be able to:
            </p>
            <ul className="space-y-3 bg-white p-6 rounded-lg shadow-md">
              {course.courseObjectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-4 text-slate-700">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <span className="text-base pt-0.5">{cleanText(objective)}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        )}

        {/* Course Outline */}
        {course.courseOutline && course.courseOutline.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="course-outline mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Course Outline</h2>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-primary">
              <div className="text-slate-700 leading-relaxed space-y-4">
                {course.courseOutline.split('\n\n').map((section, idx) => {
                  const lines = section.split('\n').filter(line => line.trim());
                  if (lines.length === 0) return null;

                  const firstLine = lines[0];
                  const moduleMatch = firstLine.match(/^(Module\s+\d+):\s*(.+)$/);

                  if (moduleMatch) {
                    const moduleNum = moduleMatch[1];
                    const moduleTitle = moduleMatch[2];
                    const contentLines = lines.slice(1);

                    return (
                      <div key={idx} className="mb-6">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">
                          <span className="font-bold">{moduleNum}</span>: {moduleTitle}
                        </h3>
                        <ul className="space-y-2 ml-4">
                          {contentLines.map((line, lineIdx) => {
                            const cleanedLine = cleanText(line);
                            const isCaseOrPractical = cleanedLine.match(/^(Case Study|Practical):/);

                            if (isCaseOrPractical) {
                              return (
                                <li key={lineIdx} className="flex items-start gap-3">
                                  <span className="text-primary font-bold mt-1">•</span>
                                  <span>
                                    <span className="font-bold">
                                      {isCaseOrPractical[1]}:
                                    </span>{' '}
                                    {cleanedLine.replace(/^(Case Study|Practical):\s*/, '')}
                                  </span>
                                </li>
                              );
                            } else if (cleanedLine.startsWith('•')) {
                              return (
                                <li key={lineIdx} className="flex items-start gap-3">
                                  <span className="text-primary font-bold mt-1">•</span>
                                  <span>{cleanedLine.replace(/^•\s*/, '')}</span>
                                </li>
                              );
                            } else if (cleanedLine) {
                              return (
                                <li key={lineIdx} className="flex items-start gap-3">
                                  <span className="text-primary font-bold mt-1">•</span>
                                  <span>{cleanedLine}</span>
                                </li>
                              );
                            }
                            return null;
                          })}
                        </ul>
                      </div>
                    );
                  }

                  return (
                    <div key={idx} className="text-slate-700">
                      {lines.map((line, lineIdx) => (
                        <p key={lineIdx}>{cleanText(line)}</p>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* Prerequisites */}
        {course.prerequisites && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="course-prerequisites mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Prerequisites</h2>
            <div className="bg-amber-50 p-6 rounded-lg shadow-md border-l-4 border-amber-500">
              <p className="text-amber-900 text-base">
                {cleanText(course.prerequisites)}
              </p>
            </div>
          </motion.section>
        )}

        {/* Course Requirements & Fee */}
        {course.courseAdministration &&
          (course.courseAdministration.requirements ||
            course.courseAdministration.trainingFee) && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="course-administration mb-12"
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Course Administration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {course.courseAdministration.requirements && (
                  <div className="course-requirements bg-white p-6 rounded-lg shadow-md border-l-4 border-indigo-500">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      Requirements
                    </h3>
                    <p className="text-slate-700 text-base">
                      {cleanText(course.courseAdministration.requirements)}
                    </p>
                  </div>
                )}

                {course.courseAdministration.trainingFee && (
                  <div className="course-fee bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      Training Fee
                    </h3>
                    <p className="text-slate-700 text-base">
                      {cleanText(course.courseAdministration.trainingFee)}
                    </p>
                  </div>
                )}
              </div>
            </motion.section>
          )}

        {/* Contact Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="contact-section bg-gradient-to-r from-primary to-secondary text-white p-8 rounded-lg shadow-lg mb-12"
        >
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-1">Email</h3>
                <a
                  href="mailto:info@ranksagritech.com"
                  className="text-white/90 hover:text-white transition"
                >
                  info@ranksagritech.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-1">Phone (Calls)</h3>
                <a
                  href="tel:+256781077760"
                  className="text-white/90 hover:text-white transition"
                >
                  +256 781077760
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MessageCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-1">WhatsApp</h3>
                <a
                  href="https://wa.me/447920084961"
                  className="text-white/90 hover:text-white transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +44 7920 084961
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <a
            href={`mailto:info@ranksagritech.com?subject=Inquiry about ${course.title}`}
            className="px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition shadow-md text-center"
          >
            Enroll Now
          </a>
          <button
            onClick={() => navigate('/training-courses')}
            className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/10 transition"
          >
            View More Courses
          </button>
        </motion.div>
      </div>
    </section>
  );
}
