import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import BagDrawer from './BagDrawer'
import { useCart } from '../context/CartContext.jsx'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)

  const location = useLocation()
  const { cartCount } = useCart()

  const navLinks = [
    { path: '/shop', label: 'Shop' },
    { path: '/collection', label: 'Collection' },
    { path: '/lookbook', label: 'Lookbook' },
    { path: '/', label: 'About' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      {/* ==============================
          MAIN NAVBAR
      ============================== */}

      <motion.nav
        initial={{
          y: -30,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          delay: 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`
          fixed
          left-0
          top-0
          z-50
          w-full
          transition-all
          duration-700
          ${
            scrolled
              ? 'border-b border-[#171817]/10 bg-[#e9e5dc]/90 text-[#171817] backdrop-blur-xl'
              : 'bg-transparent text-[#e9e5dc]'
          }
        `}
      >
        <div
          className="
            mx-auto
            flex
            h-20
            max-w-[1600px]
            items-center
            justify-between
            px-6
            md:px-10
            lg:px-16
          "
        >
          {/* ==============================
              LEFT NAVIGATION
          ============================== */}

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => {
              const active = location.pathname === link.path

              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className="
                    group
                    relative
                    py-2
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.28em]
                  "
                >
                  <span
                    className={`
                      transition-opacity
                      duration-300
                      ${
                        active
                          ? 'opacity-100'
                          : 'opacity-60 group-hover:opacity-100'
                      }
                    `}
                  >
                    {link.label}
                  </span>

                  <span
                    className={`
                      absolute
                      bottom-0
                      left-0
                      h-px
                      bg-current
                      transition-all
                      duration-500
                      ${
                        active
                          ? 'w-full'
                          : 'w-0 group-hover:w-full'
                      }
                    `}
                  />
                </Link>
              )
            })}
          </div>

          {/* ==============================
              MOBILE MENU BUTTON
          ============================== */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              relative
              z-50
              flex
              h-10
              w-10
              items-center
              justify-center
              md:hidden
            "
            aria-label="Toggle menu"
          >
            <div className="flex w-5 flex-col gap-1.5">
              <motion.span
                animate={{
                  rotate: menuOpen ? 45 : 0,
                  y: menuOpen ? 4 : 0,
                }}
                transition={{ duration: 0.25 }}
                className="block h-px w-full bg-current"
              />

              <motion.span
                animate={{
                  opacity: menuOpen ? 0 : 1,
                }}
                transition={{ duration: 0.2 }}
                className="block h-px w-full bg-current"
              />

              <motion.span
                animate={{
                  rotate: menuOpen ? -45 : 0,
                  y: menuOpen ? -4 : 0,
                }}
                transition={{ duration: 0.25 }}
                className="block h-px w-full bg-current"
              />
            </div>
          </button>

          {/* ==============================
              CENTER LOGO
          ============================== */}

          <Link
            to="/"
            className="
              absolute
              left-1/2
              -translate-x-1/2
            "
          >
            <motion.span
              whileHover={{
                letterSpacing: '0.18em',
              }}
              transition={{
                duration: 0.4,
              }}
              className="
                block
                text-2xl
                font-medium
                tracking-[0.12em]
              "
            >
              VEYR
            </motion.span>
          </Link>

          {/* ==============================
              RIGHT ACTIONS
          ============================== */}

          <div className="flex items-center gap-1">
            {/* SEARCH */}

            <button
              type="button"
              aria-label="Search"
              className="
                group
                hidden
                h-10
                w-10
                items-center
                justify-center
                md:flex
              "
            >
              <span className="relative block h-4 w-4">
                {/* Circle */}

                <span
                  className="
                    absolute
                    left-0
                    top-0
                    h-3
                    w-3
                    rounded-full
                    border
                    border-current
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                />

                {/* Handle */}

                <span
                  className="
                    absolute
                    bottom-0
                    right-0
                    h-[6px]
                    w-px
                    rotate-[-45deg]
                    bg-current
                  "
                />
              </span>
            </button>

            {/* ACCOUNT */}

            <button
              type="button"
              aria-label="Account"
              className="
                hidden
                h-10
                w-10
                items-center
                justify-center
                text-[9px]
                uppercase
                tracking-[0.2em]
                opacity-60
                transition-opacity
                duration-300
                hover:opacity-100
                md:flex
              "
            >
              01
            </button>

            {/* BAG */}

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label="Shopping bag"
              className="
                group
                relative
                flex
                h-10
                min-w-10
                items-center
                justify-center
                px-2
              "
            >
              <span
                className="
                  text-[9px]
                  uppercase
                  tracking-[0.2em]
                  opacity-70
                  transition-opacity
                  duration-300
                  group-hover:opacity-100
                "
              >
                Bag
              </span>

              {/* CART COUNT */}

              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{
                      scale: 0,
                      opacity: 0,
                    }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                    }}
                    exit={{
                      scale: 0,
                      opacity: 0,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 25,
                    }}
                    className="
                      absolute
                      right-0
                      top-1
                      flex
                      h-4
                      min-w-4
                      items-center
                      justify-center
                      rounded-full
                      bg-[#d7e85b]
                      px-1
                      text-[7px]
                      font-medium
                      text-[#171817]
                    "
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ==============================
          MOBILE MENU
      ============================== */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
            }}
            className="
              fixed
              inset-0
              z-40
              bg-[#171817]
              px-6
              pb-10
              pt-32
              text-[#e9e5dc]
              md:hidden
            "
          >
            <motion.div
              initial={{
                y: 30,
              }}
              animate={{
                y: 0,
              }}
              exit={{
                y: 30,
              }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                flex
                h-full
                flex-col
                justify-between
              "
            >
              <div>
                <p
                  className="
                    mb-10
                    text-[9px]
                    uppercase
                    tracking-[0.3em]
                    text-white/40
                  "
                >
                  Navigation
                </p>

                <div className="flex flex-col">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.path}
                      className="
                        group
                        border-b
                        border-white/10
                        py-5
                      "
                    >
                      <div
                        className="
                          flex
                          items-center
                          justify-between
                        "
                      >
                        <span
                          className="
                            text-4xl
                            font-medium
                            uppercase
                            tracking-[-0.04em]
                          "
                        >
                          {link.label}
                        </span>

                        <span
                          className="
                            text-xl
                            opacity-30
                            transition-all
                            duration-300
                            group-hover:translate-x-2
                            group-hover:opacity-100
                          "
                        >
                          →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div
                className="
                  flex
                  justify-between
                  border-t
                  border-white/10
                  pt-5
                  text-[9px]
                  uppercase
                  tracking-[0.25em]
                  text-white/40
                "
              >
                <span>Paris</span>

                <span>VEYR / 2026</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==============================
          SHOPPING BAG DRAWER
      ============================== */}

      <BagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
      />
    </>
  )
}

export default Navbar