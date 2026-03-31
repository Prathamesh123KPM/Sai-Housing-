import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogs';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

const Blog: React.FC = () => {
    useEffect(() => {
        document.title = 'Real Estate Blog | Sai Housing & Realty';
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            {/* Hero Section */}
            <div className="bg-primary-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-accent-500 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Real Estate Blog</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Insights, guides, and updates about the property market in Saphale, Palghar, and beyond.
                    </p>
                </div>
            </div>

            {/* Blog List Section */}
            <div className="container mx-auto px-4 -mt-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {BLOG_POSTS.map((post) => (
                        <article
                            key={post.id}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group h-full border border-slate-100"
                        >
                            {/* Image Container */}
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur-sm text-primary-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm">
                                        <Tag size={12} />
                                        {post.category}
                                    </span>
                                </div>
                            </div>

                            {/* Content Container */}
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                                    <span className="flex items-center gap-1">
                                        <Calendar size={14} className="text-primary-500" />
                                        {post.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <User size={14} className="text-primary-500" />
                                        {post.author}
                                    </span>
                                </div>

                                <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                                </h2>

                                <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3">
                                    {post.excerpt}
                                </p>

                                <Link
                                    to={`/blog/${post.slug}`}
                                    className="inline-flex items-center gap-2 text-primary-600 font-bold text-sm group/btn"
                                >
                                    Read More
                                    <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* Newsletter / CTA Section */}
            <div className="container mx-auto px-4 mt-24">
                <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 opacity-10">
                        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0 0 L100 0 L100 100 L0 100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,5" />
                        </svg>
                    </div>

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold mb-4">Finding Your Dream Home?</h2>
                        <p className="text-primary-100 mb-8">
                            Subscribe for more property insights or browse our latest listings in Saphale and Palghar.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/properties"
                                className="bg-white text-primary-700 px-8 py-3 rounded-xl font-bold hover:bg-primary-50 transition-colors shadow-lg"
                            >
                                View Properties
                            </Link>
                            <Link
                                to="/contact"
                                className="bg-primary-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-400 transition-colors border border-primary-400/30 shadow-lg"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blog;
