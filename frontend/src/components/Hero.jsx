import React, { useEffect, useState } from 'react'

const Hero = () => {
  const slides = [
    {
      image:
        'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1600&q=80',
      badge: 'UPSC CSE 2027',
      title: 'Structured Preparation For Civil Services Aspirants',
      subtitle:
        'Daily targets, expert mentorship, and answer-writing practice designed for consistent rank improvement.'
    },
    {
      image:
        'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=80',
      badge: 'Foundation + Mains',
      title: 'Complete Coverage Of Prelims And Mains Syllabus',
      subtitle:
        'Integrated classes, revision modules, and PYQ strategy that keeps your preparation exam-oriented.'
    },
    {
      image:
        'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1600&q=80',
      badge: 'Interview Guidance',
      title: 'Mentorship That Builds Confidence For Final Selection',
      subtitle:
        'Personalized feedback, mock interviews, and performance analytics to sharpen your final-stage readiness.'
    }
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <>
      <div className="bg-[#eef2f7] py-10 px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl shadow-2xl group">
          {slides.map((slide, index) => (
            <img
              key={slide.image}
              className={`h-[320px] sm:h-[420px] w-full object-cover transition-all duration-700 ease-in-out ${
                index === currentSlide
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-105 absolute inset-0'
              }`}
              src={slide.image}
              alt={slide.title}
            />
          ))}

          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172acc] via-[#0f172aa6] to-[#0f172a2e]" />

          <div className="absolute left-6 sm:left-10 top-1/2 -translate-y-1/2 text-white max-w-2xl z-10">
            <p className="inline-flex items-center rounded-full bg-white/20 border border-white/40 px-3 py-1 text-[11px] sm:text-xs uppercase tracking-[0.16em] text-white mb-3">
              {slides[currentSlide].badge}
            </p>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {slides[currentSlide].title}
            </h1>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-white/90 max-w-xl leading-relaxed">
              {slides[currentSlide].subtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button className="px-5 py-2.5 sm:px-6 sm:py-3 bg-white text-[#0f172a] rounded-full font-semibold hover:bg-slate-100 transition-colors duration-200">
                Start Free Class
              </button>
              <button className="px-5 py-2.5 sm:px-6 sm:py-3 border border-white/70 text-white rounded-full font-semibold hover:bg-white/15 transition-colors duration-200">
                View Courses
              </button>
            </div>
          </div>

          <div className="hidden md:grid absolute right-6 bottom-6 z-10 grid-cols-3 gap-3">
            <div className="rounded-lg bg-white/85 px-4 py-3 text-center shadow">
              <p className="text-lg font-bold text-[#0f172a]">15K+</p>
              <p className="text-[11px] uppercase tracking-wide text-slate-600">Active Learners</p>
            </div>
            <div className="rounded-lg bg-white/85 px-4 py-3 text-center shadow">
              <p className="text-lg font-bold text-[#0f172a]">350+</p>
              <p className="text-[11px] uppercase tracking-wide text-slate-600">Video Lessons</p>
            </div>
            <div className="rounded-lg bg-white/85 px-4 py-3 text-center shadow">
              <p className="text-lg font-bold text-[#0f172a]">120+</p>
              <p className="text-[11px] uppercase tracking-wide text-slate-600">Mock Tests</p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Previous slide"
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center shadow transition-all duration-200"
          >
            <span className="text-xl leading-none">&#8249;</span>
          </button>

          <button
            type="button"
            aria-label="Next slide"
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center shadow transition-all duration-200"
          >
            <span className="text-xl leading-none">&#8250;</span>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'w-8 bg-white'
                    : 'w-2.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero