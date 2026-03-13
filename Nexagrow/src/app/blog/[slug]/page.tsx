'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

const posts: Record<string, { title: string; category: string; date: string; readTime: string; content: string }> = {
  'why-organic-matters': {
    title: 'Why Organic Matters for Your Family',
    category: 'Wellness',
    date: 'Jan 15, 2025',
    readTime: '5 min read',
    content:
      "Choosing organic food is more than a marketing label—it reflects a commitment to healthier food systems, environmental sustainability, and responsible farming practices. Organic agriculture focuses on producing food using natural processes that support both human health and the planet. One of the key reasons many families choose organic products is the reduced exposure to synthetic pesticides and fertilizers. Conventional farming often relies on chemical pesticides to protect crops, but research has shown that pesticide residues can remain on food products. Organic farming standards restrict or eliminate the use of synthetic pesticides, relying instead on natural pest control methods, crop rotation, biological diversity, and soil management to protect crops.\n\n" +
      "Organic farming also plays a significant role in improving soil health. Healthy soil is essential for nutrient-rich crops and long-term agricultural sustainability. Organic farmers focus on practices such as composting, natural fertilizers, and crop rotation, which help maintain soil fertility, prevent erosion, and support beneficial microorganisms. Studies from organizations like the Food and Agriculture Organization (FAO) and Rodale Institute show that organic soil management can improve soil structure, increase water retention, and enhance biodiversity. Another important benefit of organic agriculture is its positive environmental impact. Organic farms generally use fewer synthetic inputs and prioritize ecological balance. This helps reduce water pollution, protect pollinators such as bees, and promote greater biodiversity across farming ecosystems.\n\n" +
      "For many consumers, choosing organic also means supporting ethical and sustainable farming communities. Organic certification standards often encourage responsible labor practices, smaller-scale farming operations, and farming systems that prioritize long-term environmental stewardship over short-term yield. While organic foods are not necessarily more nutritious in every case, research suggests that some organic produce may contain higher levels of certain antioxidants and lower pesticide residues compared to conventionally grown crops. More importantly, organic agriculture promotes a food system designed around sustainability, transparency, and trust.\n\n" +
      "At NexaGrow, we believe food should nourish families while also respecting the earth that produces it. That’s why we are committed to sourcing and delivering organic products grown through responsible practices—so you can feel confident that what reaches your table is clean, safe, and rooted in nature.",
  },
  'moringa-superfood-guide': {
    title: 'Moringa: The Superfood in Your Backyard',
    category: 'Nutrition',
    date: 'Jan 8, 2025',
    readTime: '6 min read',
    content:
      "Moringa (Moringa oleifera) is widely known as one of the most nutrient-dense plants on earth. Often referred to as ‘nature’s multivitamin,’ this fast-growing tree has been used for centuries in traditional diets and herbal medicine across Asia and Africa. Today, scientific research is increasingly highlighting why moringa has earned its reputation as a powerful natural superfood. The leaves of the moringa tree are particularly valued for their exceptional nutritional profile. They are rich in plant-based protein, essential amino acids, vitamins, and minerals. Moringa leaves contain significant amounts of vitamin A, vitamin C, calcium, potassium, iron, and magnesium, along with antioxidants such as quercetin and chlorogenic acid. These nutrients play an important role in supporting immune function, maintaining bone health, improving energy levels, and protecting the body from oxidative stress.\n\n" +
      "Another reason moringa stands out is its high concentration of antioxidants and anti-inflammatory compounds. Research suggests that these natural compounds may help reduce inflammation in the body and protect cells from damage caused by free radicals. Because of this, moringa is often associated with supporting overall wellness, metabolic health, and long-term vitality. Moringa is also remarkably versatile and easy to incorporate into daily diets. Its mild, earthy flavor makes it a natural addition to smoothies, teas, soups, and everyday meals. Even a small amount can provide a meaningful nutritional boost, making it a convenient way to enrich your diet with essential nutrients.\n\n" +
      "At NexaGrow, we believe that the quality of superfoods begins with how they are grown and processed. Our moringa is harvested at peak freshness and carefully handled to preserve its natural nutrient content, ensuring that every serving delivers the wholesome benefits the plant is known for. For us, moringa represents more than just a superfood—it reflects our mission to bring pure, responsibly sourced, nature-powered nutrition to your table. And this is only the beginning of our journey to share the incredible potential of natural foods with families everywhere.",
  },
  'supporting-farmers': {
    title: 'How We Support Farmers & Communities',
    category: 'Impact',
    date: 'Dec 28, 2024',
    readTime: '4 min read',
    content:
      "At NexaGrow, we believe that truly good food begins with the people who grow it. Farmers are the foundation of our food system, yet many small-scale farmers face challenges such as unstable market prices, limited access to resources, and inadequate financial support. Our goal is to build a supply chain that values their work, strengthens rural communities, and promotes long-term sustainability. One of the ways we support farmers is through fair and transparent sourcing practices. Instead of focusing solely on large-scale production, we work closely with small and medium farmers and ensure they receive fair compensation for their harvests. Fair pricing helps farmers maintain stable incomes, invest in better farming practices, and support their families.\n\n" +
      "We also encourage sustainable and organic farming methods that protect both the environment and the health of farming communities. By promoting practices such as natural soil management, reduced chemical inputs, and crop diversity, we help create agricultural systems that are more resilient and environmentally responsible. Supporting farmers also means investing in rural communities. Strong agricultural communities lead to better livelihoods, improved local economies, and opportunities for future generations. When farmers have access to fair markets and sustainable farming practices, entire communities benefit—from local employment to better food security.\n\n" +
      "At NexaGrow, we see every product as part of a larger ecosystem that connects farmers, nature, and families. When you choose NexaGrow, you are not only choosing high-quality, responsibly sourced food—you are also supporting a system that values ethical farming, fair livelihoods, and stronger rural communities. Thank you for being a part of this journey toward a more sustainable and equitable food future.",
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
