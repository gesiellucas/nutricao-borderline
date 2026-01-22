import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BookOpen, ArrowRight } from 'lucide-react';
import { Section, FadeIn } from '../common';
import { BlogModal } from '../ui';
import { BLOG_POSTS, BlogPost } from '../../data';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Fecha o modal com ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Bloqueia o scroll do body quando o modal está aberto
  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedPost]);

  return (
    <Section id="blog" className="bg-slate-50 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wide mb-4">
              <BookOpen size={14} />
              <span>Conhecimento Atualizado</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Blog NeuroNutri</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Artigos profundos traduzindo a ciência complexa em estratégias práticas para o seu dia a dia.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <FadeIn key={post.id} delay={idx * 0.1}>
              <div
                className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full flex flex-col"
                onClick={() => setSelectedPost(post)}
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-4 font-medium uppercase tracking-wider">
                    <span>{post.date}</span>
                    <span>{post.author}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                    {post.summary}
                  </p>
                  <div className="flex items-center text-teal-600 font-bold text-sm mt-auto group/btn">
                    Ler artigo completo
                    <ArrowRight size={16} className="ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedPost && (
          <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
        )}
      </AnimatePresence>
    </Section>
  );
};
