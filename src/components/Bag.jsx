import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Bag = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-[#171817]/40 backdrop-blur-sm"
          />

          {/* Bag Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed right-0 top-0 z-[100] flex h-screen w-full max-w-md flex-col bg-[#e9e5dc] text-[#171817]"
          >

            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#171817]/15 px-6 py-6">

              <div>
                <p className="text-[9px] uppercase tracking-[0.3em] text-[#171817]/40">
                  VEYR
                </p>

                <h2 className="mt-2 text-xl font-medium uppercase tracking-[-0.03em]">
                  Your Bag
                </h2>
              </div>

              <button
                onClick={onClose}
                aria-label="Close shopping bag"
                className="group flex h-10 w-10 items-center justify-center"
              >
                <span className="relative block h-5 w-5">
                  <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#171817] transition-transform duration-300 group-hover:rotate-[135deg]" />

                  <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-[#171817] transition-transform duration-300 group-hover:-rotate-[135deg]" />
                </span>
              </button>

            </div>

            {/* Empty State */}
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">

              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#171817]/15">
                <span className="text-[9px] uppercase tracking-[0.2em]">
                  0
                </span>
              </div>

              <h3 className="text-3xl font-medium uppercase leading-none tracking-[-0.05em]">
                Your bag
                <br />
                is empty.
              </h3>

              <p className="mt-5 max-w-xs text-sm leading-6 text-[#171817]/45">
                Discover the latest VEYR collection and find
                something designed for movement.
              </p>

              <button
                onClick={onClose}
                className="mt-8 border border-[#171817] bg-[#171817] px-8 py-4 text-[9px] uppercase tracking-[0.3em] text-[#e9e5dc] transition-colors duration-300 hover:bg-[#d7e85b] hover:text-[#171817]"
              >
                Explore collection
              </button>

            </div>

            {/* Footer */}
            <div className="border-t border-[#171817]/15 px-6 py-6">

              <div className="flex justify-between text-[9px] uppercase tracking-[0.25em] text-[#171817]/40">
                <span>Shipping</span>
                <span>Worldwide</span>
              </div>

              <div className="mt-3 flex justify-between text-[9px] uppercase tracking-[0.25em] text-[#171817]/40">
                <span>Returns</span>
                <span>30 Days</span>
              </div>

            </div>

          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default Bag