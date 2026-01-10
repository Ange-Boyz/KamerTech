
import React from 'react';
import { Link } from 'react-router-dom';

interface BlogPost {
    id: number;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    category: string;
}

const posts: BlogPost[] = [
    {
        id: 1,
        title: "The Future of Silicon: What's Next for Mobile Computing?",
        excerpt: "We dive deep into the architecture of the upcoming generation of processors and what it means for battery life.",
        date: "Oct 24, 2025",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800",
        category: "Technology"
    },
    {
        id: 2,
        title: "Designing for the Modern Nomad",
        excerpt: "How we stripped away the non-essentials to create the AirLight X, our lightest laptop ever.",
        date: "Oct 18, 2025",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800",
        category: "Design"
    },
    {
        id: 3,
        title: "Optimizing Your Workflow with Dual Screen Setups",
        excerpt: "Productivity hacks that leverage the full power of the Kemar ecosystem.",
        date: "Oct 10, 2025",
        image: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?q=80&w=800",
        category: "Productivity"
    }
];

const Blog: React.FC = () => {
    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-orange-600 font-bold tracking-widest uppercase text-xs mb-4 block">The Kemar Journal</span>
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">Insights & Stories</h1>
                    <p className="text-xl text-gray-500 leading-relaxed">
                        Behind the scenes of our design process, technology deep dives, and stories from the community.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {posts.map(post => (
                        <article key={post.id} className="group cursor-pointer flex flex-col h-full">
                            <div className="overflow-hidden rounded-3xl mb-6 relative aspect-[4/3]">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-gray-900 rounded-full">
                                        {post.category}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col flex-grow">
                                <div className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3">{post.date}</div>
                                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                                    <Link to="#">{post.title}</Link>
                                </h2>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">{post.excerpt}</p>
                                <Link to="#" className="inline-flex items-center text-sm font-bold text-black border-b border-gray-200 pb-1 hover:border-black transition-colors self-start mt-auto">
                                    Read Article
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;
