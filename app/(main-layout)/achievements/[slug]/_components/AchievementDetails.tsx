"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Trophy,
  X,
} from "lucide-react";
import { IAchievementDetails } from "@/types/achievements.interface";
import MarkdownDescription from "@/app/(main-layout)/projects/[slug]/_components/MarkdownDescription";

const AchievementDetails = ({
  achievement,
}: {
  achievement: IAchievementDetails;
}) => {
  const allImages = [achievement.thumbnail, ...(achievement.images || [])];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentImage = allImages[activeImageIdx] || achievement.thumbnail;

  const nextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setActiveImageIdx(
      (prev) => (prev - 1 + allImages.length) % allImages.length,
    );
  };

  const formattedDate = achievement.createdAt
    ? new Date(achievement.createdAt).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <div className="space-y-10">
      {/* Back breadcrumb link */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to About</span>
        </Link>
      </motion.div>

      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/10 backdrop-blur-md border border-white/15 text-cyan-300">
            <Trophy className="w-3.5 h-3.5" />
            <span>Achievement</span>
          </span>

          {formattedDate && (
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          {achievement.title}
        </h1>
      </motion.div>

      {/* Main Image Showcase */}
      {currentImage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4"
        >
          <div className="relative group rounded-3xl overflow-hidden border border-white/15 bg-neutral-950/60 shadow-2xl backdrop-blur-md">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900/50">
              <Image
                src={currentImage}
                alt={`${achievement.title} image`}
                fill
                priority
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent pointer-events-none" />

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="View full size image"
                className="cursor-pointer absolute top-4 right-4 p-2.5 rounded-full bg-neutral-950/70 hover:bg-neutral-900 border border-white/20 text-white backdrop-blur-md transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-105"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {allImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="cursor-pointer absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-neutral-950/70 hover:bg-neutral-900 border border-white/20 text-white backdrop-blur-md transition-all duration-200 opacity-80 hover:opacity-100 hover:scale-110"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-neutral-950/70 hover:bg-neutral-900 border border-white/20 text-white backdrop-blur-md transition-all duration-200 opacity-80 hover:opacity-100 hover:scale-110"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {allImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                    activeImageIdx === idx
                      ? "border-cyan-400 scale-105 shadow-md shadow-cyan-500/20"
                      : "border-white/10 opacity-60 hover:opacity-100 hover:border-white/30"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Preview ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* Markdown Details Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md space-y-4"
      >
        <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <span className="text-cyan-400">#</span> Achievement Details
        </h2>
        <MarkdownDescription content={achievement.details} />
      </motion.section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="cursor-pointer absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
              aria-label="Close full view"
            >
              <X className="w-6 h-6" />
            </button>

            <div
              className="relative max-w-6xl w-full max-h-[85vh] h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={currentImage}
                alt={`${achievement.title} full view`}
                fill
                className="object-contain"
                sizes="(max-width: 1400px) 100vw, 1400px"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AchievementDetails;
