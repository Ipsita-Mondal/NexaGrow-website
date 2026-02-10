'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, FileText } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

const posts: Record<string, { title: string; category: string; date: string; readTime: string; content: string }> = {
  'why-organic-matters': {
    title: 'Why Organic Matters for Your Family',
    category: 'Wellness',
    date: 'Jan 15, 2025',
    readTime: '5 min read',
    content: 'Choosing organic isn’t just a label—it’s a choice for fewer pesticides, better soil health, and support for farming practices that care for the environment. When you buy organic, you’re voting for food that’s grown without synthetic chemicals and often with fairer conditions for farmers. We at NexaGrow are committed to bringing you produce and products you can trust, so your family gets the best nature has to offer.',
  },
  'moringa-superfood-guide': {
    title: 'Moringa: The Superfood in Your Backyard',
    category: 'Nutrition',
    date: 'Jan 8, 2025',
    readTime: '6 min read',
    content: 'Moringa is often called nature’s multivitamin—packed with protein, calcium, iron, and vitamins. At NexaGrow we harvest at peak freshness and process it carefully so you get maximum nutrition in every serving. Whether you add it to smoothies, teas, or meals, it’s a simple way to boost your daily nutrition. Our journey with Moringa is just the beginning of bringing the raw power of nature to your table.',
  },
  'supporting-farmers': {
    title: 'How We Support Farmers & Communities',
    category: 'Impact',
    date: 'Dec 28, 2024',
    readTime: '4 min read',
    content: 'Every purchase from NexaGrow supports a cycle that pays farmers fairly and invests in rural communities. We believe the best food comes from healthy ecosystems and people. When you buy from us, you’re not only choosing quality—you’re supporting better livelihoods and ethical farming. Thank you for being part of this journey.',
  },
};

export default function BlogPostPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const post = slug ? posts[slug] : null;

  if (!post) {
    return (
      <div className="min-h-screen" style={{ background: 'linear-gradient(to bottom, var(--leaf-50), var(--leaf-100), var(--cream))' }}>
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 pt-36 pb-12 text-center">
          <p className="text-gray-600 mb-4">Post not found.</p>
          <Link href="/blog" className="text-green-600 font-semibold hover:underline">Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(to bottom, var(--leaf-50), var(--leaf-100), var(--cream))' }}>
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 pt-32 pb-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium mb-6 transition-colors"
          style={{ color: 'var(--leaf-600)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
        <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
            <span className="px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: 'var(--leaf-100)', color: 'var(--leaf-700)' }}>
              {post.category}
            </span>
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-6" style={{ color: 'var(--leaf-900)' }}>
            {post.title}
          </h1>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed">{post.content}</p>
          </div>
        </article>
      </div>
    </div>
  );
}
