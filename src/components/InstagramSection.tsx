import React, {useEffect, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {JOURNAL_POSTS, JournalPost, SALON_CONTACT} from '../data/salonData';

interface InstagramSectionProps {
  onSelectLinkedService: (serviceId: string) => void;
}

export const InstagramSection: React.FC<InstagramSectionProps> = ({
  onSelectLinkedService,
}) => {
  const [activePost, setActivePost] = useState<JournalPost | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost]);

  return (
    <section id="journal" className="py-20 sm:py-28 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#141210]/12">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#8D6E37] mb-3">
              Instagram Lookbook <span aria-hidden="true">·</span> {SALON_CONTACT.instagramHandle}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141210] leading-[1.15]">
              Dispatches from Mount Street
            </h2>
          </div>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-medium tracking-wider text-[#141210] hover:text-[#8D6E37] transition-colors border-b border-[#C8A96E] pb-1 self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <span>Follow {SALON_CONTACT.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 6-Tile Editorial Instagram Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {JOURNAL_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActivePost(post)}
              className="group relative aspect-[4/4] text-left overflow-hidden border border-[#141210]/10 bg-[#141210] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] cursor-pointer"
            >
              {post.type === 'photo' && post.image && !failedImages[post.id] ? (
                <>
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({...prev, [post.id]: true}))
                    }
                    className={`w-full h-full object-cover ${
                      post.imagePosition || 'object-center'
                    } transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/85 via-[#0E0D0C]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF7F2]">
                    <p className="text-[11px] tracking-[0.16em] text-[#DEC38E] mb-1.5">
                      {post.kicker} <span aria-hidden="true">·</span> {post.date}
                    </p>
                    <h3 className="font-serif text-xl leading-snug">{post.title}</h3>
                  </div>
                </>
              ) : (
                <div className="w-full h-full p-7 sm:p-8 bg-[#181613] text-[#FAF7F2] flex flex-col justify-between transition-colors duration-300 group-hover:bg-[#1E1B17]">
                  <div className="flex items-center justify-between text-[11px] tracking-[0.16em] text-[#DEC38E]">
                    <span>{post.kicker}</span>
                    <span>{post.date}</span>
                  </div>

                  {/* Subtle architectural monogram divider */}
                  <div className="my-auto py-4">
                    <svg
                      viewBox="0 0 80 12"
                      className="w-14 h-3 text-[#C8A96E] mb-4"
                      aria-hidden="true"
                    >
                      <line x1="0" y1="6" x2="32" y2="6" stroke="currentColor" strokeWidth="1" />
                      <circle cx="40" cy="6" r="2.5" fill="currentColor" />
                      <line x1="48" y1="6" x2="80" y2="6" stroke="currentColor" strokeWidth="1" />
                    </svg>
                    <h3 className="font-serif text-xl sm:text-2xl leading-relaxed text-[#FAF7F2]">
                      {post.title}
                    </h3>
                  </div>

                  <p className="text-xs text-[#C8C0B4] inline-flex items-center gap-1 group-hover:text-[#DEC38E] transition-colors">
                    <span>Read Atelier Dispatch</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </p>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Post Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
          className="fixed inset-0 z-50 bg-[#0E0D0C]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#FAF7F2] text-[#141210] border border-[#C8A96E]/40 overflow-hidden shadow-2xl animate-editorial-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close post preview"
              onClick={() => setActivePost(null)}
              className="absolute top-4 right-4 z-10 min-h-[40px] min-w-[40px] inline-flex items-center justify-center bg-[#FAF7F2]/90 text-[#141210] hover:text-[#8D6E37] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {activePost.type === 'photo' && activePost.image && !failedImages[activePost.id] && (
              <div className="aspect-[16/10] bg-[#141210] overflow-hidden">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${activePost.imagePosition || 'object-center'}`}
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <p className="text-xs tracking-[0.16em] text-[#8D6E37] mb-2">
                {activePost.kicker} <span aria-hidden="true">·</span> {activePost.date}
              </p>
              <h3 id="journal-modal-title" className="font-serif text-2xl sm:text-3xl text-[#141210]">
                {activePost.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#4A433B] leading-relaxed">
                {activePost.caption}
              </p>

              {activePost.linkedServiceId && (
                <div className="mt-6 pt-5 border-t border-[#141210]/12 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      const id = activePost.linkedServiceId!;
                      setActivePost(null);
                      onSelectLinkedService(id);
                    }}
                    className="min-h-[42px] px-6 py-2.5 bg-[#141210] text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#2A2520] transition-colors cursor-pointer"
                  >
                    Reserve Featured Ritual
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
