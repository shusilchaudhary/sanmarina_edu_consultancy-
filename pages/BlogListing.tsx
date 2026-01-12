
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { Calendar, Clock, ArrowRight, Search, Tag } from 'lucide-react';

const BlogListing: React.FC = () => {
  return (
    <main className="min-h-screen pt-40 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Tag size={16} />
            <span>Consultancy Insights & News</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-[#001F3F] mb-6">Latest Updates for International Students</h1>
          <p className="text-xl text-gray-500 leading-relaxed">Factual guides, visa updates, and academic resources curated by our professional consultants.</p>
        </div>

        {/* Categories Bar (Optional but professional) */}
        <div className="flex flex-wrap gap-4 mb-12 pb-8 border-b border-gray-100">
          {['All Posts', 'Visa Guide', 'Test Prep', 'Admissions', 'Scholarships'].map((cat) => (
            <button 
              key={cat}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                cat === 'All Posts' ? 'bg-[#001F3F] text-white shadow-lg shadow-blue-100' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-blue-500/5 transition-all">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#001F3F] text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
                  {post.category}
                </span>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-gray-400 font-medium mb-4">
                  <span className="flex items-center gap-1.5"><Calendar size={14} /> {post.date}</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readTime}</span>
                </div>
                <h3 className="text-2xl font-bold text-[#001F3F] mb-4 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto">
                  <a href={`#/blog/${post.id}`} className="inline-flex items-center gap-2 text-blue-600 font-bold group/link">
                    Read Full Article <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter / CTA */}
        <div className="mt-24 bg-[#001F3F] rounded-[3rem] p-12 lg:p-20 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Search className="w-96 h-96 absolute -top-20 -right-20" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Stay Informed on Global Education</h2>
            <p className="text-blue-100/70 mb-10 text-lg">Subscribe to our newsletter for timely updates on university intakes and visa regulations.</p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={e => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-grow px-8 py-5 rounded-2xl bg-white/10 border border-white/20 focus:outline-none focus:bg-white/20 transition-all text-white placeholder:text-white/40"
              />
              <button className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-blue-500 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default BlogListing;
