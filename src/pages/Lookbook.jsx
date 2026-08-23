import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'

/* =========================================================
   VEYR LOCAL LOOKBOOK IMAGES
========================================================= */

const images = {
  hero: '/veyr-model-1.png',

  look01: '/veyr-model-2.png',
  look02: '/veyr-model-3.png',
  look03: '/veyr-model-4.png',
  look04: '/veyr-model-5.png',

  afterDark: '/veyr-model-1.png',
}


/* =========================================================
   ANIMATIONS
========================================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}


const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },

  visible: {
    opacity: 1,
    scale: 1,

    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}


/* =========================================================
   EDITORIAL IMAGE
========================================================= */

const EditorialImage = ({
  src,
  alt,
  className = '',
  imageClassName = '',
}) => {
  return (
    <motion.div
      variants={imageReveal}
      className={`
        group
        relative
        flex
        items-center
        justify-center
        overflow-hidden
        bg-[#d5d1c8]
        ${className}
      `}
    >

      {/* IMAGE */}

      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`
          block
          h-full
          w-full
          object-contain
          object-center
          ${imageClassName}
        `}
        whileHover={{
          scale: 1.02,
        }}
        transition={{
          duration: 1,
          ease: [0.16, 1, 0.3, 1],
        }}
      />

      {/* SOFT OVERLAY */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[#171817]/[0.04]
          transition-opacity
          duration-700
          group-hover:opacity-0
        "
      />

      {/* EDITORIAL FRAME */}

      <div
        className="
          pointer-events-none
          absolute
          inset-5
          border
          border-white/0
          transition-all
          duration-700
          group-hover:inset-7
          group-hover:border-white/20
        "
      />

    </motion.div>
  )
}


/* =========================================================
   LOOKBOOK
========================================================= */

const Lookbook = () => {

  const heroRef = useRef(null)

  const {
    scrollYProgress,
  } = useScroll({
    target: heroRef,
    offset: [
      'start start',
      'end start',
    ],
  })


  const heroY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', '15%']
  )


  const heroScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.05]
  )


  return (
    <main className="bg-[#e9e5dc] text-[#171817]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        ref={heroRef}
        className="
          relative
          min-h-screen
          overflow-hidden
          bg-[#171817]
          text-[#e9e5dc]
        "
      >

        {/* HERO IMAGE */}

        <motion.div
          style={{
            y: heroY,
            scale: heroScale,
          }}
          className="absolute inset-0"
        >

          <img
            src={images.hero}
            alt="VEYR SS26 editorial"
            fetchPriority="high"
            decoding="async"
            className="
              h-full
              w-full
              object-cover
              object-center
              opacity-75
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-[#171817]
              via-[#171817]/25
              to-transparent
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-[#171817]/30
              via-transparent
              to-[#171817]/20
            "
          />

        </motion.div>


        {/* HERO CONTENT */}

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="
            relative
            z-10
            flex
            min-h-screen
            flex-col
            justify-end
            px-6
            pb-8
            pt-32
            md:px-12
            md:pb-12
            lg:px-20
          "
        >

          {/* META */}

          <motion.div
            variants={fadeUp}
            className="
              mb-8
              flex
              items-center
              justify-between
              border-b
              border-white/20
              pb-5
              text-[9px]
              uppercase
              tracking-[0.3em]
              text-white/50
            "
          >

            <span>
              VEYR / Lookbook
            </span>

            <span>
              SS26 / Paris
            </span>

          </motion.div>


          <div
            className="
              flex
              flex-col
              justify-between
              gap-10
              md:flex-row
              md:items-end
            "
          >

            {/* TITLE */}

            <motion.h1
              variants={fadeUp}
              className="
                text-[15vw]
                font-medium
                uppercase
                leading-[0.76]
                tracking-[-0.09em]
                md:text-[11vw]
              "
            >
              VEYR
              <br />

              <span className="ml-[10vw] text-white/35">
                SS26
              </span>
            </motion.h1>


            {/* DESCRIPTION */}

            <motion.p
              variants={fadeUp}
              className="
                max-w-sm
                pb-3
                text-[9px]
                uppercase
                leading-6
                tracking-[0.25em]
                text-white/50
                md:text-right
              "
            >
              The relationship between
              <br />
              architecture, movement
              <br />
              and footwear.
            </motion.p>

          </div>

        </motion.div>


        {/* SCROLL */}

        <div
          className="
            absolute
            bottom-8
            right-8
            hidden
            items-center
            gap-4
            text-[8px]
            uppercase
            tracking-[0.3em]
            text-white/40
            md:flex
          "
        >

          <span>
            Scroll
          </span>

          <motion.span
            animate={{
              scaleX: [
                1,
                0.35,
                1,
              ],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
            className="
              h-px
              w-12
              origin-left
              bg-white/40
            "
          />

        </div>

      </section>


      {/* =====================================================
          CHAPTER 01 — FORM
      ===================================================== */}

      <section
        className="
          overflow-hidden
          px-6
          py-28
          md:px-12
          md:py-40
          lg:px-20
        "
      >

        <div className="mx-auto max-w-[1600px]">

          {/* HEADER */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.25,
            }}
            variants={fadeUp}
            className="
              mb-16
              flex
              items-end
              justify-between
              border-b
              border-[#171817]/20
              pb-5
            "
          >

            <h2
              className="
                text-6xl
                font-medium
                uppercase
                leading-none
                tracking-[-0.07em]
                md:text-8xl
              "
            >

              <span className="mr-4 text-[#171817]/25">
                01 /
              </span>

              Form

            </h2>


            <span
              className="
                hidden
                text-[8px]
                uppercase
                tracking-[0.3em]
                text-[#171817]/35
                md:block
              "
            >
              Structure / Silhouette
            </span>

          </motion.div>


          {/* LOOKS */}

          <div
            className="
              flex
              gap-8
              overflow-x-auto
              pb-8
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >

            {/* LOOK 01 */}

            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.2,
              }}
              className="
                w-[78vw]
                shrink-0
                md:w-[48vw]
              "
            >

              <EditorialImage
                src={images.look01}
                alt="VEYR Look 01"
                className="
                  h-[70vh]
                  min-h-[500px]
                  md:h-[78vh]
                  md:min-h-[620px]
                "
              />

              <div
                className="
                  mt-5
                  flex
                  justify-between
                  border-b
                  border-[#171817]/20
                  pb-4
                  text-[8px]
                  uppercase
                  tracking-[0.25em]
                  text-[#171817]/55
                "
              >

                <span>
                  Look 01
                </span>

                <span>
                  Structured form
                </span>

              </div>

            </motion.article>


            {/* LOOK 02 */}

            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                delay: 0.15,
              }}
              className="
                w-[78vw]
                shrink-0
                md:w-[48vw]
              "
            >

              <EditorialImage
                src={images.look02}
                alt="VEYR Look 02"
                className="
                  h-[70vh]
                  min-h-[500px]
                  md:h-[78vh]
                  md:min-h-[620px]
                "
              />

              <div
                className="
                  mt-5
                  flex
                  justify-between
                  border-b
                  border-[#171817]/20
                  pb-4
                  text-[8px]
                  uppercase
                  tracking-[0.25em]
                  text-[#171817]/55
                "
              >

                <span>
                  Look 02
                </span>

                <span>
                  Fluid silhouette
                </span>

              </div>

            </motion.article>

          </div>

        </div>

      </section>


      {/* =====================================================
          CHAPTER 02 — MOVEMENT
      ===================================================== */}

      <section
        className="
          bg-[#171817]
          px-6
          py-28
          text-[#e9e5dc]
          md:px-12
          md:py-40
          lg:px-20
        "
      >

        <div className="mx-auto max-w-[1400px]">

          {/* HEADER */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.25,
            }}
            variants={fadeUp}
            className="
              mb-24
              border-b
              border-white/15
              pb-6
            "
          >

            <div
              className="
                flex
                items-end
                justify-between
              "
            >

              <h2
                className="
                  text-6xl
                  font-medium
                  uppercase
                  leading-none
                  tracking-[-0.07em]
                  md:text-8xl
                "
              >

                <span className="mr-4 text-white/25">
                  02 /
                </span>

                Movement

              </h2>


              <span
                className="
                  hidden
                  text-[8px]
                  uppercase
                  tracking-[0.3em]
                  text-white/30
                  md:block
                "
              >
                Motion / Tension
              </span>

            </div>


            <p
              className="
                mt-8
                max-w-xl
                text-sm
                leading-7
                text-white/40
              "
            >
              Static environments challenged by kinetic energy.
              The tension between the model and the city.
            </p>

          </motion.div>


          {/* MODEL GRID */}

          <div className="grid gap-20 md:grid-cols-12">

            {/* LOOK 03 */}

            <motion.article
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                md:col-span-5
                md:col-start-2
              "
            >

              <EditorialImage
                src={images.look03}
                alt="VEYR Look 03"
                className="
                  h-[650px]
                  md:h-[780px]
                "
              />

              <div
                className="
                  mt-5
                  flex
                  justify-between
                  border-b
                  border-white/15
                  pb-4
                  text-[8px]
                  uppercase
                  tracking-[0.25em]
                  text-white/40
                "
              >

                <span>
                  Look 03
                </span>

                <span>
                  Kinetic structure
                </span>

              </div>

            </motion.article>


            {/* LOOK 04 */}

            <motion.article
              initial={{
                opacity: 0,
                y: 120,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 1.1,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                md:col-span-5
                md:col-start-8
                md:mt-48
              "
            >

              <EditorialImage
                src={images.look04}
                alt="VEYR Look 04"
                className="
                  h-[650px]
                  md:h-[780px]
                "
              />

              <div
                className="
                  mt-5
                  flex
                  justify-between
                  border-b
                  border-white/15
                  pb-4
                  text-[8px]
                  uppercase
                  tracking-[0.25em]
                  text-white/40
                "
              >

                <span>
                  Look 04
                </span>

                <span>
                  Urban movement
                </span>

              </div>

            </motion.article>

          </div>

        </div>

      </section>


      {/* =====================================================
          CHAPTER 03 — AFTER DARK
      ===================================================== */}

      <section
        className="
          overflow-hidden
          px-6
          py-28
          md:px-12
          md:py-40
          lg:px-20
        "
      >

        <div className="mx-auto max-w-[1600px]">

          {/* HEADER */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={fadeUp}
            className="
              mb-16
              border-b
              border-[#171817]/20
              pb-6
            "
          >

            <h2
              className="
                text-6xl
                font-medium
                uppercase
                leading-none
                tracking-[-0.07em]
                md:text-8xl
              "
            >

              <span className="mr-4 text-[#171817]/25">
                03 /
              </span>

              After Dark

            </h2>


            <p
              className="
                mt-6
                text-[8px]
                uppercase
                tracking-[0.3em]
                text-[#171817]/40
              "
            >
              Synthetic light / shadow play
            </p>

          </motion.div>


          <div
            className="
              flex
              gap-8
              overflow-x-auto
              pb-8
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >

            {/* IMAGE */}

            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.2,
              }}
              className="
                w-[80vw]
                shrink-0
                md:w-[55vw]
              "
            >

              <EditorialImage
                src={images.afterDark}
                alt="VEYR After Dark editorial"
                className="
                  h-[70vh]
                  min-h-[500px]
                  md:h-[78vh]
                  md:min-h-[620px]
                "
              />

            </motion.article>


            {/* CTA */}

            <motion.article
              initial={{
                opacity: 0,
                x: 100,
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
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                flex
                w-[80vw]
                shrink-0
                flex-col
                items-center
                justify-center
                bg-[#171817]
                px-8
                text-center
                text-[#e9e5dc]
                md:w-[45vw]
              "
            >

              <p
                className="
                  mb-8
                  text-[8px]
                  uppercase
                  tracking-[0.35em]
                  text-[#d7e85b]
                "
              >
                VEYR / SS26
              </p>


              <h3
                className="
                  text-[12vw]
                  font-medium
                  uppercase
                  leading-[0.78]
                  tracking-[-0.08em]
                  md:text-[7vw]
                "
              >
                View
                <br />
                Full
                <br />
                Collection
              </h3>


              <Link
                to="/collection"
                className="
                  group
                  mt-12
                  flex
                  items-center
                  gap-6
                  border
                  border-white/25
                  px-8
                  py-4
                  text-[8px]
                  uppercase
                  tracking-[0.3em]
                  transition-all
                  duration-500
                  hover:border-[#d7e85b]
                  hover:bg-[#d7e85b]
                  hover:text-[#171817]
                "
              >

                <span>
                  Shop SS26
                </span>

                <motion.span
                  whileHover={{
                    x: 7,
                    rotate: -5,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                >
                  ↗
                </motion.span>

              </Link>

            </motion.article>

          </div>

        </div>

      </section>

    </main>
  )
}

export default Lookbook