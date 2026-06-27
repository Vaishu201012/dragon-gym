import React from 'react';
import { Calendar, User } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: 'Build yourself in hours of exercise everyday for 6 months.',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
      date: '22 NOV',
      author: 'John Snow',
    },
    {
      title: 'Fit burning cardio workout to keep yourself in shape.',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop',
      date: '22 NOV',
      author: 'Jessica Vance',
    },
    {
      title: 'Consult Guide for beginners so things you must know.',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop',
      date: '22 NOV',
      author: 'Marcus Chen',
    },
  ];

  return (
    <section id="blog" className="py-24 bg-white text-black relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title - Matching Blog.png style */}
        <div className="flex flex-col items-center text-center mb-16">
           <h2 className="text-[#e63946] text-5xl sm:text-6xl font-bold uppercase tracking-tight mb-4">
            BLOG
          </h2>
          <span className=" uppercase tracking-[0.3em] text-sm mb-3">
            READ TO STAY IN SHAPE
          </span>
        </div>

        {/* Blog Cards Grid - 3 column layout like Blog.png */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <article
              key={idx}
              className="group rounded-2xl overflow-hidden border border-white/5 text-black shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              {/* Blog Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1a1a1a]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale-[20%]"
                />
                
                {/* Date Badge - Top Left like Blog.png */}
                <div className="absolute top-4 right-4 bg-[#e63946] text-white py-1.5 px-4 rounded font-bold tracking-wider text-sm shadow-lg flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.date}</span>
                </div>
              </div>

              {/* Blog Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Title - Like Blog.png style */}
                <h3 className="text-lg font-bold uppercase tracking-wide mb-3  group-hover:text-[#e63946] transition-colors duration-200 line-clamp-2">
                  {post.title}
                </h3>

                {/* Description - Lorem ipsum like Blog.png */}
                <p className="text-sm leading-relaxed mb-4 line-clamp-2">
                  {post.description}
                </p>

                {/* Author - Hidden in Blog.png but keeping for functionality */}
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mt-auto pt-4 border-t border-white/5">
                  <User className="w-3.5 h-3.5 text-[#e63946]" />
                  <span>By {post.author}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;