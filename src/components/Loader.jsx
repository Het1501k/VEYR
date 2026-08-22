import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Loader = () => {
  const [progress, setProgress] = useState(0)
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    let value = 0

    const interval = setInterval(() => {
      value += Math.random() * 12 + 4

      if (value >= 100) {
        value = 100
        clearInterval(interval)

        setTimeout(() => {
          setComplete(true)
        }, 500)
      }

      setProgress(Math.min(value, 100))
    }, 120)

    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[99999] flex flex-col justify-between bg-[#171817] px-6 py-8 text-[#e9e5dc] md:px-10 md:py-10 lg:px-16"
        >

          {/* TOP */}
          <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.3em] text-white/40">
            <span>VEYR</span>
            <span>PARIS / 2026</span>
          </div>

          {/* CENTER */}
          <div className="flex flex-col items-center">

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="overflow-hidden"
            >
              <motion.h1
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-[18vw] font-medium uppercase leading-[0.8] tracking-[-0.08em] md:text-[14vw] lg:text-[11vw]"
              >
                VEYR
              </motion.h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.5,
                duration: 0.8,
              }}
              className="mt-8 text-[9px] uppercase tracking-[0.4em] text-white/40"
            >
              Objects of movement
            </motion.p>

          </div>

          {/* BOTTOM */}
          <div>

            <div className="mb-4 flex items-center justify-between text-[9px] uppercase tracking-[0.25em] text-white/40">
              <span>Loading experience</span>

              <motion.span>
                {Math.round(progress).toString().padStart(3, '0')}%
              </motion.span>
            </div>

            {/* Progress line */}
            <div className="relative h-px w-full overflow-hidden bg-white/15">

              <motion.div
                className="absolute left-0 top-0 h-full bg-[#d7e85b]"
                animate={{
                  width: `${progress}%`,
                }}
                transition={{
                  duration: 0.2,
                  ease: 'linear',
                }}
              />

            </div>

            <div className="mt-4 flex justify-between text-[8px] uppercase tracking-[0.3em] text-white/20">
              <span>01</span>
              <span>Independent footwear studio</span>
              <span>06</span>
            </div>

          </div>

        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Loader