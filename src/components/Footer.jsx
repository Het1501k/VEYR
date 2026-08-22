import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Information from './Information'
import Studios from './Studios'

const Footer = () => {
  const footerRef = useRef(null)

  // =====================================================
  // MOUSE POSITION
  // =====================================================

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, {
    stiffness: 80,
    damping: 25,
  })

  const springY = useSpring(mouseY, {
    stiffness: 80,
    damping: 25,
  })

  const glowX = useTransform(
    springX,
    [0, 1],
    ['10%', '90%']
  )

  const glowY = useTransform(
    springY,
    [0, 1],
    ['10%', '90%']
  )

  // =====================================================
  // MOUSE MOVE
  // =====================================================

  const handleMouseMove = (event) => {
    const rect = footerRef.current?.getBoundingClientRect()

    if (!rect) return

    mouseX.set(
      (event.clientX - rect.left) / rect.width
    )

    mouseY.set(
      (event.clientY - rect.top) / rect.height
    )
  }

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      className="
        relative
        overflow-hidden
        bg-[#171817]
        text-[#e9e5dc]
      "
    >

      {/* =====================================================
          SUBTLE MOUSE LIGHT
      ===================================================== */}

      <motion.div
        style={{
          left: glowX,
          top: glowY,
        }}
        className="
          pointer-events-none
          absolute
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#d7e85b]/[0.025]
          blur-[100px]
        "
      />

      {/* =====================================================
          MAIN FOOTER GRID
      ===================================================== */}

      <div className="
        relative
        z-10
        mx-auto
        max-w-[1600px]
        px-6
        md:px-10
        lg:px-16
      ">

        <div className="
          grid
          grid-cols-1
          md:grid-cols-12
        ">

          {/* =================================================
              INFORMATION
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              border-b
              border-[#e9e5dc]/10
              py-20
              md:col-span-5
              md:border-b-0
              md:border-r
              md:pr-16
            "
          >
            <Information />
          </motion.div>

          {/* =================================================
              STUDIOS
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              py-20
              md:col-span-7
              md:pl-16
            "
          >
            <Studios />
          </motion.div>

        </div>

      </div>

      {/* =====================================================
          MOVING EDITORIAL TICKER
      ===================================================== */}

      <div className="
        relative
        z-10
        overflow-hidden
        border-y
        border-[#e9e5dc]/10
      ">

        <motion.div
          animate={{
            x: ['0%', '-50%'],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="
            flex
            w-max
            items-center
            whitespace-nowrap
            py-5
          "
        >

          {Array.from({
            length: 8,
          }).map((_, index) => (
            <React.Fragment key={index}>

              <span className="
                mx-8
                text-[9px]
                uppercase
                tracking-[0.4em]
                text-[#e9e5dc]/25
              ">
                VEYR
              </span>

              <span className="
                text-[#d7e85b]/50
              ">
                ×
              </span>

              <span className="
                mx-8
                text-[9px]
                uppercase
                tracking-[0.4em]
                text-[#e9e5dc]/25
              ">
                FORM WITHOUT COMPROMISE
              </span>

            </React.Fragment>
          ))}

        </motion.div>

      </div>

      {/* =====================================================
          BRAND SECTION
      ===================================================== */}

      <div className="
        relative
        z-10
        overflow-hidden
      ">

        <div className="
          mx-auto
          max-w-[1600px]
          px-6
          md:px-10
          lg:px-16
        ">

          <div className="
            relative
            py-24
            md:py-32
          ">

            {/* Vertical decorative lines */}

            <div className="
              absolute
              left-0
              top-0
              h-full
              w-px
              bg-[#e9e5dc]/[0.04]
            " />

            <div className="
              absolute
              right-0
              top-0
              h-full
              w-px
              bg-[#e9e5dc]/[0.04]
            " />

            {/* Metadata */}

            <div className="
              mb-16
              flex
              items-center
              justify-between
            ">

              <span className="
                text-[8px]
                uppercase
                tracking-[0.35em]
                text-[#e9e5dc]/25
              ">
                VEYR / SS26
              </span>

              <span className="
                text-[8px]
                uppercase
                tracking-[0.35em]
                text-[#e9e5dc]/25
              ">
                Paris / Copenhagen / Tokyo
              </span>

            </div>

            {/* =================================================
                ANIMATED VEYR
            ================================================= */}

            <div className="
              relative
              flex
              justify-center
              overflow-hidden
            ">

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
                className="
                  flex
                  select-none
                  text-[25vw]
                  font-medium
                  uppercase
                  leading-[0.65]
                  tracking-[-0.12em]
                  md:text-[22vw]
                "
              >

                {['V', 'E', 'Y', 'R'].map(
                  (letter, index) => (
                    <motion.span
                      key={`${letter}-${index}`}
                      variants={{
                        hidden: {
                          y: '110%',
                          opacity: 0,
                          rotateX: 70,
                        },
                        visible: {
                          y: '0%',
                          opacity: 1,
                          rotateX: 0,
                        },
                      }}
                      transition={{
                        duration: 1.1,
                        delay: index * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{
                        y: -15,
                        color: '#d7e85b',
                      }}
                      className="
                        origin-bottom
                        cursor-default
                        text-[#e9e5dc]/[0.08]
                        transition-colors
                        duration-500
                      "
                    >
                      {letter}
                    </motion.span>
                  )
                )}

              </motion.div>

            </div>

            {/* Brand statement */}

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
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
                delay: 0.5,
              }}
              className="
                relative
                z-20
                mx-auto
                -mt-2
                max-w-md
                text-center
              "
            >

              <p className="
                text-[10px]
                uppercase
                leading-6
                tracking-[0.3em]
                text-[#e9e5dc]/40
              ">
                Designed between architecture,
                movement and everyday life.
              </p>

            </motion.div>

          </div>

        </div>

      </div>

      {/* =====================================================
          EMAIL CTA
      ===================================================== */}

      <div className="
        relative
        z-10
        border-t
        border-[#e9e5dc]/10
      ">

        <div className="
          mx-auto
          max-w-[1600px]
          px-6
          md:px-10
          lg:px-16
        ">

          <motion.a
            href="mailto:studio@veyr.com"
            initial="initial"
            whileHover="hover"
            className="
              group
              flex
              items-center
              justify-between
              py-10
              md:py-14
            "
          >

            {/* =================================================
                EMAIL TEXT
            ================================================= */}

            <div>

              <span className="
                mb-3
                block
                text-[8px]
                uppercase
                tracking-[0.35em]
                text-[#e9e5dc]/25
              ">
                Start a conversation
              </span>

              <span className="
                block
                text-2xl
                uppercase
                tracking-[-0.03em]
                md:text-4xl
              ">
                studio@veyr.com
              </span>

            </div>

            {/* =================================================
                WORKING ANIMATED ARROW
            ================================================= */}

            <motion.div
              variants={{
                initial: {
                  x: 0,
                  rotate: 0,
                },

                hover: {
                  x: 8,
                  rotate: -45,
                },
              }}
              transition={{
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                flex
                h-14
                w-14
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-[#e9e5dc]/20
                text-lg
                text-[#e9e5dc]
                transition-all
                duration-500
                group-hover:border-[#d7e85b]
                group-hover:bg-[#d7e85b]
                group-hover:text-[#171817]
              "
            >
              ↗
            </motion.div>

          </motion.a>

        </div>

      </div>

      {/* =====================================================
          BOTTOM BAR
      ===================================================== */}

      <div className="
        relative
        z-10
        border-t
        border-[#e9e5dc]/10
      ">

        <div className="
          mx-auto
          flex
          max-w-[1600px]
          flex-col
          gap-4
          px-6
          py-6
          text-[8px]
          uppercase
          tracking-[0.28em]
          text-[#e9e5dc]/25
          md:flex-row
          md:items-center
          md:justify-between
          md:px-10
          lg:px-16
        ">

          <span>
            © VEYR 2026
          </span>

          <span>
            Paris / Copenhagen / Tokyo
          </span>

          <span>
            All rights reserved
          </span>

        </div>

      </div>

    </footer>
  )
}

export default Footer