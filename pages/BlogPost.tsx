import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogs';
import {
    Calendar,
    User,
    Tag,
    ArrowLeft,
    Share2,
    MessageCircle,
    Clock,
    ChevronRight,
    Facebook,
    Twitter,
    Linkedin,
    CheckCircle2,
    Phone,
    ArrowRight
} from 'lucide-react';
import { CONTACT_INFO, COMPANY_NAME } from '../constants';

const BlogPost: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [readingProgress, setReadingProgress] = useState(0);
    const post = BLOG_POSTS.find((p) => p.slug === slug);

    useEffect(() => {
        if (post) {
            document.title = `${post.title} | ${COMPANY_NAME} Blog`;
            window.scrollTo(0, 0);

            const handleScroll = () => {
                const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = (window.scrollY / totalHeight) * 100;
                setReadingProgress(progress);
            };

            window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
        } else {
            navigate('/blog');
        }
    }, [post, navigate]);

    if (!post) return null;

    const shareUrl = window.location.href;

    const handleShare = (platform: string) => {
        let url = '';
        switch (platform) {
            case 'facebook':
                url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
                break;
            case 'twitter':
                url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`;
                break;
            case 'linkedin':
                url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
                break;
            default:
                if (navigator.share) {
                    navigator.share({ title: post.title, text: post.excerpt, url: shareUrl });
                } else {
                    navigator.clipboard.writeText(shareUrl);
                    alert('Link copied to clipboard!');
                }
                return;
        }
        window.open(url, '_blank', 'width=600,height=400');
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Reading Progress Bar */}
            <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-slate-100">
                <div
                    className="h-full bg-primary-600 transition-all duration-150"
                    style={{ width: `${readingProgress}%` }}
                ></div>
            </div>

            {/* Breadcrumbs */}
            <div className="bg-white border-b border-slate-100 py-3 mb-0">
                <div className="container mx-auto px-4 max-w-6xl">
                    <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
                        <Link to="/" className="hover:text-primary-600">Home</Link>
                        <ChevronRight size={12} />
                        <Link to="/blog" className="hover:text-primary-600">Blog</Link>
                        <ChevronRight size={12} />
                        <span className="text-slate-400 truncate max-w-[200px]">{post.title}</span>
                    </nav>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-6xl py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Main Content Area */}
                    <article className="lg:col-span-8">
                        {/* Header */}
                        <header className="mb-10">
                            <span className="bg-primary-100 text-primary-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">
                                {post.category}
                            </span>
                            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-8">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 py-6 border-y border-slate-200">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary-900 flex items-center justify-center text-white font-bold">
                                        {post.author.charAt(0)}
                                    </div>
                                    <div>
                                        <span className="block text-sm font-bold text-slate-900">{post.author}</span>
                                        <span className="text-xs text-slate-500">Expert Consultant</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <Calendar size={16} className="text-primary-500" />
                                    {post.date}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <Clock size={16} className="text-primary-500" />
                                    {post.readTime}
                                </div>
                            </div>
                        </header>

                        {/* Featured Image */}
                        <div className="rounded-3xl overflow-hidden shadow-2xl mb-12 aspect-[16/9] lg:aspect-[2/1]">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Content Body */}
                        <div
                            className="prose prose-lg prose-slate max-w-none 
                prose-headings:text-slate-900 prose-headings:font-bold
                prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8
                prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6
                prose-p:text-slate-700 prose-p:leading-relaxed prose-p:mb-8
                prose-strong:text-slate-900 prose-strong:font-bold
                prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-8
                prose-li:mb-3
                prose-blockquote:border-l-4 prose-blockquote:border-accent-500 prose-blockquote:italic prose-blockquote:bg-slate-50 prose-blockquote:p-6 prose-blockquote:rounded-r-2xl prose-blockquote:my-10"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Footer / Share Box */}
                        <div className="mt-20 pt-10 border-t-2 border-slate-100">
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1">Enjoyed this article?</h3>
                                    <p className="text-slate-500 text-sm">Share it with your family and friends looking for homes.</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button onClick={() => handleShare('facebook')} className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all">
                                        <Facebook size={20} />
                                    </button>
                                    <button onClick={() => handleShare('twitter')} className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-[#1DA1F2] hover:bg-[#1DA1F2] hover:text-white transition-all">
                                        <Twitter size={20} />
                                    </button>
                                    <button onClick={() => handleShare('linkedin')} className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all">
                                        <Linkedin size={20} />
                                    </button>
                                    <button onClick={() => handleShare('default')} className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center text-white hover:bg-primary-700 transition-all shadow-lg shadow-primary-200">
                                        <Share2 size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* Sidebar Area */}
                    <aside className="lg:col-span-4 space-y-10">
                        {/* CTA Box */}
                        <div className="bg-primary-900 text-white rounded-3xl p-8 overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 rounded-full filter blur-3xl opacity-20 -mr-16 -mt-16"></div>

                            <h3 className="text-2xl font-bold mb-4 relative z-10">Finding Your Perfect Home?</h3>
                            <p className="text-slate-400 text-sm mb-8 relative z-10">
                                Contact our experts today to get a curated list of properties in Saphale and Palghar that match your budget.
                            </p>

                            <ul className="space-y-4 mb-10 relative z-10">
                                <li className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 size={18} className="text-accent-500" />
                                    Premium Verified Listings
                                </li>
                                <li className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 size={18} className="text-accent-500" />
                                    Hassle-free Documentation
                                </li>
                                <li className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 size={18} className="text-accent-500" />
                                    Lowest Interest Rate Guidance
                                </li>
                            </ul>

                            <div className="space-y-4 relative z-10">
                                <a
                                    href={`tel:${CONTACT_INFO.phone}`}
                                    className="flex items-center justify-center gap-2 w-full py-4 bg-white text-primary-900 rounded-xl font-bold hover:bg-primary-50 transition-all shadow-xl"
                                >
                                    <Phone size={18} /> Call Specialist
                                </a>
                                <a
                                    href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                                    className="flex items-center justify-center gap-2 w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-all"
                                >
                                    <MessageCircle size={18} /> WhatsApp Now
                                </a>
                            </div>
                        </div>

                        {/* Related Posts */}
                        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                            <h4 className="text-xl font-bold text-slate-900 mb-6">Recent Articles</h4>
                            <div className="space-y-8">
                                {BLOG_POSTS.filter(p => p.id !== post.id).map(related => (
                                    <Link key={related.id} to={`/blog/${related.slug}`} className="group flex gap-4">
                                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                                            <img src={related.image} alt={related.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                                        </div>
                                        <div>
                                            <h5 className="text-sm font-bold text-slate-900 group-hover:text-primary-600 transition-colors line-clamp-2 leading-tight mb-1">
                                                {related.title}
                                            </h5>
                                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{related.date}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                            <Link to="/blog" className="mt-8 flex items-center justify-center gap-2 text-primary-600 font-bold text-sm bg-primary-50 py-3 rounded-xl hover:bg-primary-100 transition-colors">
                                View All Posts <ArrowRight size={16} />
                            </Link>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Newsletter Section */}
            <section className="bg-white py-24 border-t border-slate-100">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Stay Ahead of the Market</h2>
                    <p className="text-slate-500 mb-10 max-w-lg mx-auto">
                        Get the latest property updates and investment opportunities in your inbox every two weeks.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-grow px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                        />
                        <button className="bg-primary-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-200">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BlogPost;
