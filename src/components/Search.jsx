import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const Search = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!isOpen) {
      setQuery('')
      return
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const suggestions = [
    'Auren Runner 001',
    'Auren Detail',
    'Kinetic Low',
    'Strata High',
  ]

  const results = suggestions.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-[#171817]/50 backdrop-blur-md"
          />

          {/* SEARCH PANEL */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed left-0 top-0 z-[100] w-full bg-[#e9e5dc] text-[#171817]"
          >
            <div className="mx-auto max-w-[1600px] px-6 pb-12 pt-28 md:px-10 lg:px-16">

              {/* TOP */}

              <div className="flex items-center justify-between border-b border-[#171817]/15 pb-5">

                <span className="text-[9px] uppercase tracking-[0.3em] text-[#171817]/40">
                  Search VEYR
                </span>

                <button
                  onClick={onClose}
                  className="group flex h-10 w-10 items-center justify-center"
                  aria-label="Close search"
                >
                  <span className="relative block h-5 w-5">

                    <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#171817] transition-transform duration-300 group-hover:rotate-[135deg]" />

                    <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-[#171817] transition-transform duration-300 group-hover:-rotate-[135deg]" />

                  </span>
                </button>

              </div>

              {/* INPUT */}

              <div className="mt-12">

                <div className="flex items-end border-b border-[#171817]/30 pb-5">

                  <input
                    autoFocus
                    value={query}
                    onChange={(event) =>
                      setQuery(event.target.value)
                    }
                    placeholder="SEARCH PRODUCTS"
                    className="w-full bg-transparent text-4xl font-medium uppercase tracking-[-0.04em] outline-none placeholder:text-[#171817]/20 md:text-6xl"
                  />

                  <span className="pb-2 text-[9px] uppercase tracking-[0.25em] text-[#171817]/30">
                    {query.length}
                  </span>

                </div>

              </div>

              {/* RESULTS */}

              <div className="mt-10">

                <p className="mb-5 text-[9px] uppercase tracking-[0.3em] text-[#171817]/40">
                  {query ? 'Results' : 'Popular'}
                </p>

                {results.length > 0 ? (
                  <div className="grid md:grid-cols-2">

                    {results.map((item, index) => (
                      <Link
                        key={item}
                        to="/shop"
                        onClick={onClose}
                        className="group flex items-center justify-between border-b border-[#171817]/10 py-5 pr-8"
                      >
                        <div className="flex items-center gap-5">

                          <span className="text-[8px] text-[#171817]/30">
                            0{index + 1}
                          </span>

                          <span className="text-sm uppercase tracking-[0.05em]">
                            {item}
                          </span>

                        </div>

                        <span className="translate-x-[-5px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                          →
                        </span>
                      </Link>
                    ))}

                  </div>
                ) : (
                  <div className="py-10 text-center text-[10px] uppercase tracking-[0.3em] text-[#171817]/40">
                    No results found
                  </div>
                )}

              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default Search