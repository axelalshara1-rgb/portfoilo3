/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  Youtube, 
  MessageCircle, 
  Facebook, 
  ArrowUpRight, 
  Play, 
  TrendingUp, 
  History, 
  Users,
  Video,
  Mail,
  X
} from "lucide-react";

// Types
interface VideoItem {
  id: string;
  url: string;
  title?: string;
  type: "instagram" | "youtube";
  thumbnail?: string;
  views?: string;
  externalOnly?: boolean;
}

// Data
const academyWork: VideoItem[] = [
  { id: "DM0KQM8Kkh9", url: "https://www.instagram.com/reel/DM0KQM8Kkh9/", type: "instagram", externalOnly: true },
  { id: "DQHqpFdEvHp", url: "https://www.instagram.com/reel/DQHqpFdEvHp/", type: "instagram" },
  { id: "DPbhzDNAcqG", url: "https://www.instagram.com/reel/DPbhzDNAcqG/", type: "instagram", externalOnly: true },
  { id: "DPRjTvYFbJ2", url: "https://www.instagram.com/reel/DPRjTvYFbJ2/", type: "instagram", externalOnly: true },
  { id: "DOoTh_OiS8k", url: "https://www.instagram.com/reel/DOoTh_OiS8k/", type: "instagram" },
  { id: "DNxwX2mUgGn", url: "https://www.instagram.com/reel/DNxwX2mUgGn/", type: "instagram" },
  { id: "DLsNQ5QSq-g", url: "https://www.instagram.com/reel/DLsNQ5QSq-g/", type: "instagram" },
  { id: "DGnxr48S7BA", url: "https://www.instagram.com/reel/DGnxr48S7BA/", type: "instagram" },
];

const globalEvents: VideoItem[] = [
  { id: "DCRrU9NMDZr", url: "https://www.instagram.com/reel/DCRrU9NMDZr/", type: "instagram" },
  { id: "DU6HWKXiGhC", url: "https://www.instagram.com/reels/DU6HWKXiGhC/", type: "instagram" },
];

const contentCreators: VideoItem[] = [
  { id: "DTajUcqkg2U", url: "https://www.instagram.com/reel/DTajUcqkg2U/", type: "instagram" },
  { id: "DQ4SF3DCTdj", url: "https://www.instagram.com/reel/DQ4SF3DCTdj/", type: "instagram" },
  { id: "DQhR7PJkwF_", url: "https://www.instagram.com/reel/DQhR7PJkwF_/", type: "instagram" },
];

const storytellingContent: VideoItem[] = [
  { id: "JcznmEfSI4g", url: "https://www.youtube.com/watch?v=JcznmEfSI4g", type: "youtube" },
  { id: "U6c7ApIvSfI", url: "https://youtu.be/U6c7ApIvSfI", type: "youtube" },
];

const viralContent: VideoItem[] = [
  { id: "V1ScWrWkv5Y", url: "https://www.youtube.com/watch?v=V1ScWrWkv5Y", type: "youtube", views: "+1M Views" },
  { id: "U4Z2-JzXgwY", url: "https://www.youtube.com/watch?v=U4Z2-JzXgwY", type: "youtube", views: "+1M Views" },
  { id: "JrLqbHtgUgk", url: "https://www.youtube.com/watch?v=JrLqbHtgUgk", type: "youtube", views: "+1M Views" },
];

// Helper to get YouTube thumbnail
const getYoutubeThumb = (id: string) => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;

// Helper for Instagram Thumbnails (Served locally for instant, reliable loading)
const getInstagramThumb = (id: string) => `/thumbnails/${id}.jpg`;

export default function App() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const closeModal = () => setSelectedVideo(null);

  return (
    <div className="min-h-screen selection:bg-orange-500/30 font-sans text-slate-100 pb-20 relative">
      {/* Background Blbs - emerald/blue theme */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-emerald-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px]" />
      </div>

      {/* Header Buttons */}
      <div className="pt-8 px-2 flex flex-nowrap justify-center gap-1.5 sm:gap-4 relative z-10 w-full overflow-x-auto no-scrollbar">
        <ContactLinks size="sm" variant="solid" />
      </div>

      <motion.main 
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {/* Hero Section */}
<section className="pt-10 pb-10 px-4 sm:px-6">
  <div className="max-w-6xl mx-auto flex flex-row items-center justify-center gap-6 sm:gap-10">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-28 sm:w-40 md:w-52 flex-shrink-0"
    >
      {/* Subtle Thin White Ring - More airy to reduce 'pressure' feeling */}
      <div className="absolute -inset-3 sm:-inset-5 rounded-full border border-white/5" />
      
      <div className="relative z-10 aspect-square rounded-full overflow-hidden border border-white/20 shadow-2xl">
        <img 
          src="https://i.ibb.co/gLzq6drk/IMG-4670.jpg" 
          alt="Mahmoud Al-Shaer"
          className="w-full h-full object-cover select-none"
          style={{ imageRendering: 'auto' }}
          referrerPolicy="no-referrer"
          loading="eager" 
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://i.ibb.co/6yYk4qf/IMG-4670.jpg";
          }}
        />
      </div>
    </motion.div>

    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="text-left space-y-2 sm:space-y-6 flex-initial min-w-0"
    >
      <h1 className="font-display text-lg sm:text-3xl md:text-5xl font-bold leading-tight tracking-tight">
        Hello, I'm <br className="hidden sm:block" /> <span className="text-gradient whitespace-nowrap">Mahmoud Al-Shaer</span>
      </h1>
      <p className="text-[11px] sm:text-base md:text-lg text-slate-400 font-light max-w-lg leading-relaxed">
        I will turn your ideas into high-impact visual content.
      </p>
      <div className="pt-1 flex flex-row flex-wrap justify-start gap-2 sm:gap-4">
        <a href="#contact" className="px-3 sm:px-8 py-1.5 sm:py-3 bg-white text-black font-bold rounded-full transition-all hover:scale-105 hover:bg-orange-500 hover:text-white text-[9px] sm:text-sm uppercase tracking-widest">
          Start
        </a>
        <a href="#work" className="px-3 sm:px-8 py-1.5 sm:py-3 glass hover:bg-white/10 text-white font-bold rounded-full transition-all hover:scale-105 text-[9px] sm:text-sm uppercase tracking-widest">
          Work
        </a>
      </div>
    </motion.div>
  </div>
</section>

        {/* Portfolio Content */}
        <section id="work" className="py-8 px-6 space-y-24 max-w-6xl mx-auto">
          
          <VideoGrid 
            title="Projects" 
            subtitle="New Media Academy videos" 
            items={academyWork} 
            onVideoClick={setSelectedVideo}
          />

          <VideoGrid 
            title="Events" 
            subtitle="Global Events" 
            items={globalEvents} 
            onVideoClick={setSelectedVideo}
          />

          <VideoGrid 
            title="Creators" 
            subtitle="Content Creators Collaboration" 
            items={contentCreators} 
            onVideoClick={setSelectedVideo}
          />

          <VideoGrid 
            title="Storytelling" 
            subtitle="Professional Narratives" 
            items={storytellingContent} 
            layout="landscape"
            onVideoClick={setSelectedVideo}
          />

          <VideoGrid 
            title="Viral Content" 
            subtitle="Viral Scene Mastery" 
            badge="+1M Views"
            items={viralContent} 
            layout="landscape"
            onVideoClick={setSelectedVideo}
          />

        </section>

        {/* Footer Contact */}
        <footer id="contact" className="py-24 px-6 border-t border-white/5 text-center">
          <div className="max-w-2xl mx-auto space-y-10">
            <div className="space-y-4">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-display text-4xl md:text-5xl font-bold"
              >
                Let's make the difference <span className="text-orange-500">together.</span>
              </motion.h2>
              <p className="text-slate-400 text-xl font-medium">
                Contact me to make a difference
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-4">
              <ContactLinks size="lg" showYouTube={true} />
            </div>
            
            <div className="pt-20 text-slate-600 text-[13px] font-mono uppercase tracking-[0.4em]">
              © 2024 MAHMOUD AL-SHAER • VISIONARY VIDEO EDITOR
            </div>
          </div>
        </footer>
      </motion.main>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/98 backdrop-blur-2xl"
            />
            
            {/* Improved Global Close Button (Fixed to corner of screen for reliability) */}
            <motion.button 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={closeModal}
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[120] p-2.5 sm:p-3 bg-orange-600 hover:bg-orange-500 text-white rounded-full shadow-2xl transition-all group flex items-center justify-center border-2 border-white/20"
              aria-label="Close video"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-90 transition-transform duration-300" />
            </motion.button>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className={`relative bg-zinc-900 rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/10 z-10 flex flex-col ${selectedVideo.type === 'instagram' ? 'w-full max-w-[420px] aspect-[9/18]' : 'w-full max-w-5xl aspect-video'}`}
            >
              {/* External Link Button - Still useful within the modal */}
              {selectedVideo.type === 'instagram' && (
                <div className="absolute top-4 left-4 z-50">
                  <a 
                    href={selectedVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all border border-white/10 flex items-center gap-2"
                    title="View on Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:inline">Instagram</span>
                  </a>
                </div>
              )}
              
              <div className="flex-1 w-full bg-black relative">
                {selectedVideo.type === "youtube" ? (
                  <iframe 
                    src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&modestbranding=1&rel=0`}
                    className="w-full h-full border-0"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <iframe 
                    key={selectedVideo.id}
                    src={`https://www.instagram.com/reel/${selectedVideo.id}/embed/`}
                    className="w-full h-full border-0"
                    allow="autoplay; encrypted-media"
                  />
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function VideoGrid({ title, subtitle, items, layout = "portrait", badge, onVideoClick }: { 
  title: string; 
  subtitle: string; 
  items: VideoItem[]; 
  layout?: "portrait" | "landscape";
  badge?: string;
  onVideoClick: (item: VideoItem) => void;
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col space-y-1">
        <div className="flex items-center gap-2">
          <div className="h-px w-8 bg-orange-500" />
          <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-orange-500/80">{title}</h3>
        </div>
        <div className="flex items-center gap-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">{subtitle}</h2>
          {badge && (
            <span className="px-3 py-1 bg-orange-600/20 text-orange-400 text-[9px] font-black rounded-full border border-orange-500/30 uppercase tracking-wider">
              {badge}
            </span>
          )}
        </div>
      </div>

      <motion.div 
        className={`grid gap-6 md:gap-8 ${layout === "portrait" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
          }
        }}
      >
        {items.map((item) => (
          <motion.div
            key={item.id}
            onClick={() => {
              if (item.externalOnly) {
                window.open(item.url, '_blank');
              } else {
                onVideoClick(item);
              }
            }}
            variants={{
              hidden: { scale: 0.95, opacity: 0 },
              visible: { scale: 1, opacity: 1 }
            }}
            className="group relative cursor-pointer outline-none"
          >
            <div className={`video-glow relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-zinc-800 via-zinc-900 to-black border border-white/5 transition-all duration-700 ${layout === "portrait" ? "aspect-[9/16]" : "aspect-video"}`}>
              <img 
                src={item.thumbnail || (item.type === "youtube" ? getYoutubeThumb(item.id) : getInstagramThumb(item.id))} 
                alt={item.title || `${item.type} video thumbnail`}
                className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-110"
                loading="eager"
                decoding="async"
                onError={(e) => {
                  const img = e.target as HTMLImageElement;
                  const step = img.dataset.fallbackStep || "0";
                  if (step === "0") {
                    img.dataset.fallbackStep = "1";
                    img.src = item.type === "youtube"
                      ? `https://img.youtube.com/vi/${item.id}/hqdefault.jpg`
                      : `https://www.instagram.com/p/${item.id}/media/?size=l`;
                  } else {
                    img.style.display = "none";
                  }
                }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black transform scale-90 group-hover:scale-100 transition-all duration-300">
                  <Play className="fill-current w-5 h-5 ml-1" />
                </div>
              </div>
              <div className="absolute top-4 right-4 glass p-2 rounded-xl text-white opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                {item.type === 'youtube' ? <Youtube className="w-4 h-4" /> : <Instagram className="w-4 h-4" />}
              </div>
              {item.views && (
                <div className="absolute bottom-4 left-4 bg-white text-black px-3 py-1 rounded-full text-[10px] font-black shadow-xl">
                  {item.views}
                </div>
              )}
            </div>
            <div className="mt-4 flex items-center gap-2 italic">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{item.type} Reel</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function ContactLinks({ size = "sm", showYouTube = false, variant = "ghost" }: { size?: "sm" | "lg", showYouTube?: boolean, variant?: "ghost" | "solid" }) {
  const isLarge = size === "lg";
  const isSolid = variant === "solid";
  
  return (
    <>
      <a 
        href="https://wa.me/+201141852684" 
        target="_blank" 
        rel="noopener noreferrer"
        className={`flex items-center gap-1 sm:gap-3 transition-all group font-black uppercase tracking-tighter shadow-lg 
          ${isLarge ? 'bg-[#25D366] text-white hover:brightness-110 px-8 py-4 rounded-2xl text-lg' : 
            isSolid ? 'bg-[#25D366] text-white hover:scale-105 px-2 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl text-[8px] sm:text-xs border border-white/20' :
            'bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white px-2.5 sm:px-6 py-2 rounded-full text-[8px] sm:text-xs'}`}
      >
        <MessageCircle className={`${isLarge ? 'w-6 h-6' : isSolid ? 'w-3 h-3 sm:w-3.5 sm:h-3.5' : 'w-2.5 h-2.5 sm:w-4 h-4'}`} />
        <span>WhatsApp</span>
        {(isLarge || isSolid) && <ArrowUpRight className={isLarge ? "w-5 h-5" : "w-1.5 h-1.5 sm:w-3 sm:h-3 opacity-50"} />}
      </a>
      <a 
        href="https://web.facebook.com/mahmoud.alshair.5" 
        target="_blank" 
        rel="noopener noreferrer"
        className={`flex items-center gap-1 sm:gap-3 transition-all group font-black uppercase tracking-tighter shadow-lg 
          ${isLarge ? 'bg-[#1877F2] text-white hover:brightness-110 px-8 py-4 rounded-2xl text-lg' : 
            isSolid ? 'bg-[#1877F2] text-white hover:scale-105 px-2 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl text-[8px] sm:text-xs border border-white/20' :
            'bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2] hover:text-white px-2.5 sm:px-6 py-2 rounded-full text-[8px] sm:text-xs'}`}
      >
        <Facebook className={`${isLarge ? 'w-6 h-6' : isSolid ? 'w-3 h-3 sm:w-3.5 sm:h-3.5' : 'w-2.5 h-2.5 sm:w-4 h-4'}`} />
        <span>Facebook</span>
        {(isLarge || isSolid) && <ArrowUpRight className={isLarge ? "w-5 h-5" : "w-1.5 h-1.5 sm:w-3 sm:h-3 opacity-50"} />}
      </a>
      {showYouTube && (
        <a 
          href="https://www.youtube.com/@mahmoudalshaer" 
          target="_blank" 
          rel="noopener noreferrer"
          className={`flex items-center gap-1.5 sm:gap-3 transition-all group font-black uppercase tracking-tighter shadow-lg 
            ${isLarge ? 'bg-red-600 text-white hover:brightness-110 px-8 py-4 rounded-2xl text-lg' : 
              'bg-red-600 text-white hover:scale-105 px-4 py-2.5 rounded-xl text-[10px] sm:text-xs border border-white/20'}`}
        >
          <Youtube className={`${isLarge ? 'w-6 h-6' : 'w-3.5 h-3.5'}`} />
          <span>YouTube</span>
          <ArrowUpRight className={isLarge ? "w-6 h-6" : "w-3 h-3 opacity-50"} />
        </a>
      )}
      <a 
        href="mailto:contackmahmoud@gmail.com" 
        className={`flex items-center gap-1 sm:gap-3 transition-all group font-black uppercase tracking-tighter shadow-lg 
          ${isLarge ? 'bg-white text-black hover:bg-orange-500 hover:text-white px-8 py-4 rounded-2xl text-lg' : 
            isSolid ? 'bg-white text-black hover:bg-orange-500 hover:text-white px-2 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl text-[8px] sm:text-xs border border-zinc-200' :
            'bg-white/10 text-white hover:bg-white hover:text-black px-2.5 sm:px-6 py-2 rounded-full text-[8px] sm:text-xs'}`}
      >
        <Mail className={`${isLarge ? 'w-6 h-6' : isSolid ? 'w-3 h-3 sm:w-3.5 sm:h-3.5' : 'w-2.5 h-2.5 sm:w-4 h-4'}`} />
        <span>Email</span>
        {(isLarge || isSolid) && <ArrowUpRight className={isLarge ? "w-5 h-5" : "w-1.5 h-1.5 sm:w-3 sm:h-3 opacity-50"} />}
      </a>
    </>
  );
}
