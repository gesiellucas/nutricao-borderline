import React from 'react';
import { motion } from 'framer-motion';
import { X, Calendar, User } from 'lucide-react';
import { BlogPost } from '../../data/blogPosts';

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogModal: React.FC<BlogModalProps> = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 20, opacity: 0, scale: 0.95 }}
        className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header com Imagem */}
        <div className="relative h-64 md:h-80 shrink-0">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
            <div className="text-white">
              <div className="flex items-center gap-4 mb-3 text-sm font-medium opacity-90">
                <span className="bg-teal-500 px-3 py-1 rounded-full text-white">Artigo Científico</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-bold leading-tight">{post.title}</h2>
              <p className="text-lg text-slate-200 mt-2 font-light">{post.subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
          >
            <X size={24} />
          </button>
        </div>

        {/* Conteúdo Scrollável */}
        <div className="overflow-y-auto p-8 md:p-12">
          <div className="prose prose-lg prose-slate max-w-none">
            {post.content}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
