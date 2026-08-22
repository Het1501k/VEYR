import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Information = () => {
  const links = [
    {
      label: 'Privacy',
      path: '/privacy',
    },
    {
      label: 'Terms',
      path: '/terms',
    },
    {
      label: 'Shipping',
      path: '/shipping',
    },
    {
      label: 'Contact',
      path: '/contact',
    },
  ]

  return (
    <div className="relative">

      {/* Section heading */}

      <div className="mb-12 flex items-center gap-6">

        <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e9e5dc]/40">
          <span className="h-1 w-1 rounded-full bg-[#e9e5dc]/70" />
        </div>

        <span className="text-[9px] uppercase tracking-[0.32em] text-[#e9e5dc]/40">
          Information
        </span>

      </div>

      {/* Links */}

      <nav className="flex flex-col">

        {links.map((link, index) => (
          <motion.div
            key={link.label}
            initial={{
              opacity: 0,
              x: -15,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link
              to={link.path}
              className="
                group
                flex
                w-[108px]
                items-center
                justify-between
                border-b
                border-[#e9e5dc]/15
                py-4
                text-[10px]
                uppercase
                tracking-[0.28em]
                text-[#e9e5dc]/65
                transition-colors
                duration-300
                hover:text-[#d7e85b]
              "
            >
              <span>
                {link.label}
              </span>

              <span
                className="
                  translate-x-[-5px]
                  opacity-0
                  transition-all
                  duration-300
                  group-hover:translate-x-0
                  group-hover:opacity-100
                "
              >
                →
              </span>
            </Link>
          </motion.div>
        ))}

      </nav>

    </div>
  )
}

export default Information