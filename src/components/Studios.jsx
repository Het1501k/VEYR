import React from 'react'
import { motion } from 'framer-motion'

const Studios = () => {
  const studios = [
    'Paris',
    'Copenhagen',
    'Tokyo',
  ]

  return (
    <div>

      {/* Studios */}

      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
      >

        <p className="mb-10 text-[9px] uppercase tracking-[0.32em] text-[#e9e5dc]/40">
          Studios
        </p>

        <div className="grid grid-cols-3 gap-8">

          {studios.map((studio) => (
            <div
              key={studio}
              className="
                text-[10px]
                uppercase
                tracking-[0.28em]
                text-[#e9e5dc]/70
              "
            >
              {studio}
            </div>
          ))}

        </div>

      </motion.div>

      {/* Enquiries */}

      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.8,
          delay: 0.15,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="mt-16"
      >

        <p className="mb-4 text-[9px] uppercase tracking-[0.32em] text-[#e9e5dc]/35">
          For enquiries
        </p>

        <a
          href="mailto:studio@veyr.com"
          className="
            group
            inline-flex
            items-center
            border-b
            border-[#e9e5dc]/20
            pb-2
            text-sm
            text-[#e9e5dc]/75
            transition-colors
            duration-300
            hover:border-[#d7e85b]
            hover:text-[#d7e85b]
          "
        >
          <span>
            studio@veyr.com
          </span>

          <span
            className="
              ml-4
              translate-x-[-5px]
              opacity-0
              transition-all
              duration-300
              group-hover:translate-x-0
              group-hover:opacity-100
            "
          >
            ↗
          </span>
        </a>

      </motion.div>

    </div>
  )
}

export default Studios