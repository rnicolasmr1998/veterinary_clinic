import React, { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../../data/testimonials";

/* ===============================
STAR RATING
=============================== */
const StarRating = ({ rating }) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars.push(
            <Star
                key={`full-${i}`}
                size={20}
                className="fill-amber-400 text-amber-400"
            />
        );
    }

    if (hasHalfStar) {
        stars.push(
            <div key="half" className="relative w-5 h-5">
                <Star
                    size={20}
                    className="fill-amber-400 text-amber-400 absolute"
                    style={{ clipPath: "inset(0 50% 0 0)" }}
                />
                <Star
                    size={20}
                    className="text-amber-400 absolute opacity-40"
                />
            </div>
        );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars.push(
            <Star
                key={`empty-${i}`}
                size={20}
                className="text-amber-400 opacity-40"
            />
        );
    }

    return <div className="flex justify-center gap-1 mb-6">{stars}</div>;
};

/* ===============================
CARD
=============================== */
const TestimonialCard = ({ testimonial, isActive }) => {
    const getInitials = (name) =>
        name.split(" ").map((n) => n[0]).join("");

    return (
        <div
            className={`
        relative flex-shrink-0 text-center
        rounded-2xl border backdrop-blur
        px-8 py-10 transition-all duration-500
        bg-slate-800/80 border-white/10
        ${isActive
                    ? "scale-100 opacity-100 shadow-2xl border-emerald-500/30"
                    : "scale-95 opacity-70"}
        hover:scale-[1.02] hover:opacity-100 hover:border-emerald-400/50
        w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)]
        `}
        >
            {/* Avatar */}
            <div
                className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center
                    text-2xl font-bold text-white shadow-lg"
                style={{ backgroundColor: testimonial.avatarColor }}
            >
                {getInitials(testimonial.name)}
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">
                {testimonial.name}
            </h3>

            <StarRating rating={testimonial.rating} />

            <p className="text-slate-300 italic leading-relaxed min-h-[100px] flex items-center justify-center mb-6">
                “{testimonial.comment}”
            </p>

            <Quote
                size={24}
                className="absolute bottom-5 right-5 text-emerald-500/30"
            />
        </div>
    );
};

/* ===============================
MAIN COMPONENT
=============================== */
export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [visibleCount, setVisibleCount] = useState(3);

    useEffect(() => {
        const resize = () => {
            if (window.innerWidth < 768) setVisibleCount(1);
            else if (window.innerWidth < 1024) setVisibleCount(2);
            else setVisibleCount(3);
        };
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    const nextSlide = useCallback(() => {
        setCurrentIndex((i) => (i + 1) % testimonials.length);
    }, []);

    const prevSlide = () => {
        setCurrentIndex((i) =>
            i === 0 ? testimonials.length - 1 : i - 1
        );
    };

    useEffect(() => {
        if (!isAutoPlaying) return;
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [isAutoPlaying, nextSlide]);

    const visibleTestimonials = Array.from({ length: visibleCount }).map(
        (_, i) => testimonials[(currentIndex + i) % testimonials.length]
    );

    return (
        <section className="relative py-20 bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-16 relative">

                {/* Header */}
                <div className="text-center mb-20 relative">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Lo que dicen nuestros usuarios
                    </h2>
                    <p className="text-slate-400 max-w-xl mx-auto text-lg">
                        Experiencias reales de nuestros pacientes y clientes
                    </p>

                    <Quote
                        size={56}
                        className="hidden md:block absolute top-1/2 right-10-translate-y-1/2 text-emerald-500/20"
                    />
                </div>

                {/* Carousel */}
                <div
                    onMouseEnter={() => setIsAutoPlaying(false)}
                    onMouseLeave={() => setIsAutoPlaying(true)}
                    className="relative"
                >
                    <div className="flex gap-10 justify-center mb-14 transition-transform">
                        {visibleTestimonials.map((t, i) => (
                            <TestimonialCard
                                key={t.id}
                                testimonial={t}
                                isActive={i === 0}
                            />
                        ))}
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between max-w-sm mx-auto">
                        <button
                            onClick={prevSlide}
                            className="w-14 h-14 rounded-full border border-white/20
                        bg-slate-800/80 text-white
                        flex items-center justify-center
                        transition hover:bg-emerald-500 hover:border-emerald-500
                        hover:scale-110 active:scale-95"
                        >
                            <ChevronLeft />
                        </button>

                        <div className="flex gap-3">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setCurrentIndex(i);
                                        setIsAutoPlaying(false);
                                    }}
                                    className={`
                    w-3 h-3 rounded-full transition
                    ${i === currentIndex
                                            ? "bg-emerald-500 scale-125 shadow-[0_0_10px_rgba(16,185,129,0.6)]"
                                            : "bg-white/20 hover:bg-white/40"}
                        `}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextSlide}
                            className="w-14 h-14 rounded-full border border-white/20
                        bg-slate-800/80 text-white
                        flex items-center justify-center
                        transition hover:bg-emerald-500 hover:border-emerald-500
                        hover:scale-110 active:scale-95"
                        >
                            <ChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
