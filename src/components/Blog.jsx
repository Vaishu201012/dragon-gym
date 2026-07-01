import React from 'react';
import { Calendar, User } from 'lucide-react';
import blog1 from "../assets/blog1.png";
import blog2 from "../assets/blog2.png";
import blog3 from "../assets/blog3.png";
const Blog = () => {
  const posts = [
    {
      title: 'Build yourself in hours of exercise everyday for 6 months.',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      image: blog1,
      date: '22 NOV',
      
    },
    {
      title: 'Fit burning cardio workout to keep yourself in shape.',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      image: blog2,
      date: '22 NOV',
      
    },
    {
      title: 'Consult Guide for beginners so things you must know.',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      image: blog3,
      date: '22 NOV',
      
    },
  ];

  return (
    <section id="blog" className="py-24 bg-white text-black relative">
      <div className="max-w-9xl mx-auto px-6">
        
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
              className="group rounded-2xl overflow-hidden border border-white/5 text-black "
            >
              {/* Blog Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1a1a1a]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale-[20%]"
                />
                
                {/* Date Badge - Top Left like Blog.png */}
                <div className="absolute top-4 right-4 bg-[#e63946] text-white py-1.5 px-2 rounded font-bold tracking-wider text-sm shadow-lg flex items-center gap-1.5">
                  
                  <span>{post.date}</span>
                </div>
              </div>

              {/* Blog Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Title - Like Blog.png style */}
                <h3 className="text-lg font-Raleway uppercase tracking-wide mb-3  group-hover:text-[#120102] transition-colors duration-200 line-clamp-2">
                  {post.title}
                </h3>

                {/* Description - Lorem ipsum like Blog.png */}
                <p className="text-sm leading-relaxed mb-4 line-clamp-2 text-[#606060]">
                  {post.description}
                </p>

                
                
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;