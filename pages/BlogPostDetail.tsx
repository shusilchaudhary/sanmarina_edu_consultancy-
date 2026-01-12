
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { ArrowLeft, Calendar, Clock, Share2, Facebook, Twitter, Linkedin, MessageCircle } from 'lucide-react';

interface BlogPostDetailProps {
  postId: string;
}

const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ postId }) => {
  const post = BLOG_POSTS.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-2xl font-bold text-[#001F3F]">Article Not Found</h1>
        <a href="#/blog" className="text-blue-600 mt-4 inline-block underline">Back to Blog</a>
      </div>
    );
  }

  return (
    <main className="min-h-screen pt-20 bg-white">
      {/* Header / Hero */}
      <section className="bg-gray-50 pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <a href="#/blog" className="inline-flex items-center gap-2 text-blue-600 font-bold mb-10 hover:gap-3 transition-all">
            <ArrowLeft size={18} /> Back to Blog Listing
          </a>
          <div className="mb-6 flex items-center gap-3">
            <span className="bg-blue-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-blue-100">
              {post.category}
            </span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-[#001F3F] mb-8 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 font-medium">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#001F3F] flex items-center justify-center text-white font-bold text-xs">SM</div>
              <span>San Marina Editorial Team</span>
            </div>
            <div className="flex items-center gap-2 border-l border-gray-200 pl-6">
              <Calendar size={16} /> {post.date}
            </div>
            <div className="flex items-center gap-2 border-l border-gray-200 pl-6">
              <Clock size={16} /> {post.readTime}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <div className="max-w-5xl mx-auto px-4 -mt-10 mb-16">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl border-8 border-white"
        />
      </div>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-4 pb-24">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Social Share Sticky Sidebar */}
          <div className="lg:col-span-1 hidden lg:block">
            <div className="sticky top-40 flex flex-col gap-4">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center mb-2">Share</p>
              <button className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-all border border-gray-100">
                <Facebook size={20} />
              </button>
              <button className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-400 transition-all border border-gray-100">
                <Twitter size={20} />
              </button>
              <button className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-700 transition-all border border-gray-100">
                <Linkedin size={20} />
              </button>
              <button className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-green-50 hover:text-green-600 transition-all border border-gray-100">
                <MessageCircle size={20} />
              </button>
            </div>
          </div>

          {/* Text Body */}
          <div className="lg:col-span-11 space-y-8 text-lg text-gray-700 leading-relaxed">
            <p className="font-medium text-xl text-[#001F3F] leading-relaxed">
              {post.excerpt}
            </p>
            
            <p>International education is evolving rapidly, and staying informed is the most critical step for any student aiming for success in 2024 and 2025. This article provides a structured overview of the current landscape based on our recent data analysis and feedback from global institutions.</p>

            <h2 className="text-3xl font-bold text-[#001F3F] pt-6">The Importance of Preparation</h2>
            <p>Whether you are aiming for Australia, the UK, or Canada, the regulatory requirements have become more stringent. This means documentation must be precise, and your academic intent must be clearly demonstrated through professional Statements of Purpose (SOP).</p>
            
            <ul className="list-disc pl-6 space-y-3 marker:text-blue-600">
              <li>Comprehensive profile assessment before application.</li>
              <li>Fulfillment of specific language proficiency benchmarks.</li>
              <li>Financial readiness as per the destination's latest guidelines.</li>
              <li>Understanding post-study work rights and career pathways.</li>
            </ul>

            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 my-10 italic font-medium text-[#001F3F]">
              "Consultancy is not just about applications; it is about building a sustainable future. At San Marina, we ensure that every student is equipped with the right information at the right time."
            </div>

            <h2 className="text-3xl font-bold text-[#001F3F] pt-6">Next Steps for Applicants</h2>
            <p>If you are planning to apply for upcoming intakes, we recommend starting the process at least 6 months in advance. This allows for sufficient time for test preparation (IELTS/PTE), university selection, and scholarship identification.</p>
            
            <p>Our advisors are always available to provide factual, structured guidance on how to navigate these steps efficiently. Visit our office in Baneshwor for a direct consultation with our experts.</p>
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#001F3F] mb-6">Discuss Your Profile with an Advisor</h2>
          <p className="text-lg text-gray-600 mb-10">Our editorial team provides the insights, but our advisors provide the strategy. Book a free consultation to apply this knowledge to your specific profile.</p>
          <a href="#/contact" className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20 inline-block">
            Book a Free Consultation
          </a>
        </div>
      </section>
    </main>
  );
};

export default BlogPostDetail;
