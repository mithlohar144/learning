import React from 'react'

const About = () => {
  const highlights = [
    'Built by aspirants who understand the pressure, setbacks, and realities of the exam journey.',
    'Strategy-first learning with a focus on clarity, discipline, and exam-oriented execution.',
    'Designed to support students across India with honest guidance and practical preparation.'
  ]

  return (
    <section className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-4xl">
        <p className="inline-flex rounded-full bg-orange-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-orange-700">
          About DM Studies
        </p>

        <h2 className="mt-5 text-3xl font-bold leading-tight text-orange-600 sm:text-4xl lg:text-5xl">
          Welcome to DM Studies - the reality check your preparation needs.
        </h2>

        <p className="mt-5 text-base leading-8 text-gray-700 sm:text-lg">
          In the world of Indian government exams, everyone talks about the top 1%. But who talks
          about the millions who gave it their all, faced the heartbreak of failure, and
          understood the loopholes of the system? We do.
        </p>

        <div className="mt-8 space-y-4 border-l-2 border-orange-400 pl-5 sm:pl-6">
          {highlights.map((item) => (
            <p key={item} className="text-sm leading-7 text-gray-600 sm:text-base">
              {item}
            </p>
          ))}
        </div>

        <p className="mt-8 text-base leading-8 text-gray-700 sm:text-lg">
          DM Studies is a unique platform built by aspirants who have lived through the brutal
          realities and actual struggles of the Indian competitive exam industry. We do not just
          give you a syllabus; we give you the strategy born from real-world experience.
        </p>

        <p className="mt-5 text-base font-semibold leading-8 text-orange-600 sm:text-lg">
          Stop studying blindly. Start preparing smartly. Subscribe now and let&apos;s secure your
          dream future together!
        </p>
      </div>
    </section>
  )
}

export default About