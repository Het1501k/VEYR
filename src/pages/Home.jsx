import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

/*
|--------------------------------------------------------------------------
| VEYR — SHOE IMAGES
|--------------------------------------------------------------------------
| All visual sections are footwear-focused.
| No models / clothing / lifestyle imagery.
|--------------------------------------------------------------------------
*/
const images = {
  hero:
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=2400&q=90',
    loading="lazy",
  decoding="async",

  productOne:
    'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=2200&q=90',
    loading="lazy",
  decoding="async",

  productTwo:
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=2200&q=90',
    loading="lazy",
  decoding="async",

  productThree:
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=2200&q=90',
    loading="lazy",
  decoding="async",

  detail:
    'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=2200&q=90',
    loading="lazy",
  decoding="async",
}

/*
|--------------------------------------------------------------------------
| REUSABLE ANIMATION
|--------------------------------------------------------------------------
*/

const revealUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
}

const Home = () => {
  return (
    <main className="overflow-hidden bg-[#171817] text-[#e9e5dc]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative h-screen min-h-[680px] overflow-hidden">

        {/* HERO IMAGE */}

        <motion.div
          initial={{
            scale: 1.08,
          }}
          animate={{
            scale: 1,
          }}
          transition={{
            duration: 1.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-0"
        >
          <img
            src={images.hero}
            alt="VEYR footwear"
            className="
              h-full
              w-full
              object-cover
              object-center
            "
          />
        </motion.div>

        {/* IMAGE GRADIENT */}

        <div className="
          absolute
          inset-0
          bg-gradient-to-t
          from-[#171817]
          via-[#171817]/25
          to-transparent
        " />

        {/* TOP INFORMATION */}

        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="
            absolute
            left-6
            right-6
            top-28
            flex
            justify-between
            text-[8px]
            uppercase
            tracking-[0.32em]
            text-white/60
            md:left-10
            md:right-10
            lg:left-16
            lg:right-16
          "
        >
          <span>VEYR / SS26</span>

          <span className="hidden sm:block">
            FOOTWEAR / 001
          </span>
        </motion.div>

        {/* HERO CONTENT */}

        <div className="
          absolute
          bottom-0
          left-0
          right-0
          z-10
          mx-auto
          max-w-[1600px]
          px-6
          pb-12
          md:px-10
          md:pb-16
          lg:px-16
        ">

          <div className="grid items-end md:grid-cols-12">

            {/* LOGO */}

            <div className="md:col-span-8">

              <div className="overflow-hidden">

                <motion.h1
                  initial={{
                    y: '100%',
                  }}
                  animate={{
                    y: 0,
                  }}
                  transition={{
                    duration: 1.1,
                    delay: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="
                    text-[21vw]
                    font-medium
                    uppercase
                    leading-[0.7]
                    tracking-[-0.1em]
                    md:text-[14vw]
                  "
                >
                  VEYR
                </motion.h1>

              </div>

            </div>

            {/* DESCRIPTION */}

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.9,
              }}
              className="
                mt-8
                md:col-span-4
                md:mt-0
                md:pb-3
              "
            >

              <p className="
                max-w-xs
                text-[9px]
                uppercase
                leading-6
                tracking-[0.22em]
                text-white/55
              ">
                Footwear reduced to form,
                material and movement.
              </p>

            </motion.div>

          </div>

        </div>

      </section>

      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="
        mx-auto
        max-w-[1600px]
        px-6
        py-24
        md:px-10
        md:py-36
        lg:px-16
      ">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          variants={revealUp}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="grid md:grid-cols-12"
        >

          <div className="md:col-span-8">

            <h2 className="
              text-4xl
              font-medium
              uppercase
              leading-[0.9]
              tracking-[-0.05em]
              md:text-7xl
            ">
              Objects built
              <br />
              for movement.
            </h2>

          </div>

          <div className="
            mt-10
            md:col-span-4
            md:col-start-9
            md:mt-0
          ">

            <p className="
              text-[10px]
              leading-6
              tracking-[0.14em]
              text-[#e9e5dc]/45
            ">
              VEYR is a footwear studio focused on
              proportion, construction and everyday
              movement.
            </p>

            <Link
              to="/collection"
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-5
                border-b
                border-[#e9e5dc]/20
                pb-3
                text-[8px]
                uppercase
                tracking-[0.3em]
                transition-colors
                hover:border-[#d7e85b]
                hover:text-[#d7e85b]
              "
            >
              Explore collection

              <span className="
                transition-transform
                duration-300
                group-hover:translate-x-2
              ">
                →
              </span>

            </Link>

          </div>

        </motion.div>

      </section>

      {/* =====================================================
          FEATURED SHOE
      ===================================================== */}

      <section className="
        border-y
        border-[#e9e5dc]/10
      ">

        <div className="
          mx-auto
          max-w-[1600px]
          px-6
          py-20
          md:px-10
          md:py-28
          lg:px-16
        ">

          <div className="
            mb-10
            flex
            items-end
            justify-between
          ">

            <div>

              <span className="
                mb-4
                block
                text-[8px]
                uppercase
                tracking-[0.35em]
                text-[#e9e5dc]/30
              ">
                01 / Featured
              </span>

              <h2 className="
                text-3xl
                font-medium
                uppercase
                tracking-[-0.04em]
                md:text-5xl
              ">
                Auren 001
              </h2>

            </div>

            <span className="
              text-[9px]
              uppercase
              tracking-[0.2em]
              text-[#e9e5dc]/40
            ">
              €420
            </span>

          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: 70,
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
            className="group relative overflow-hidden"
          >

            <motion.img
              src={images.productOne}
              alt="VEYR Auren 001"
              loading="lazy"
              whileHover={{
                scale: 1.035,
              }}
              transition={{
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                aspect-[16/10]
                w-full
                object-cover
              "
            />

            {/* OVERLAY */}

            <div className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-black/60
              via-transparent
              to-transparent
            " />

            {/* PRODUCT LABEL */}

            <div className="
              absolute
              bottom-6
              left-6
              right-6
              flex
              items-end
              justify-between
              md:bottom-8
              md:left-8
              md:right-8
            ">

              <span className="
                text-[8px]
                uppercase
                tracking-[0.3em]
                text-white/60
              ">
                AUREN / 001
              </span>

              <Link
                to="/shop"
                className="
                  pointer-events-auto
                  border
                  border-white/30
                  bg-black/20
                  px-6
                  py-3
                  text-[8px]
                  uppercase
                  tracking-[0.3em]
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:border-[#d7e85b]
                  hover:bg-[#d7e85b]
                  hover:text-[#171817]
                "
              >
                View
              </Link>

            </div>

          </motion.div>

        </div>

      </section>

      {/* =====================================================
          PRODUCT DETAILS
      ===================================================== */}

      <section className="
        mx-auto
        max-w-[1600px]
        px-6
        py-24
        md:px-10
        md:py-36
        lg:px-16
      ">

        <div className="grid gap-8 md:grid-cols-12">

          {/* LARGE SHOE */}

          <motion.div
            initial={{
              opacity: 0,
              y: 70,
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
            }}
            className="group overflow-hidden md:col-span-7"
          >

            <motion.img
              src={images.productTwo}
              alt="VEYR footwear detail"
              loading="lazy"
              whileHover={{
                scale: 1.04,
              }}
              transition={{
                duration: 1,
              }}
              className="
                aspect-[4/5]
                w-full
                object-cover
              "
            />

          </motion.div>

          {/* INFORMATION */}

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
            }}
            className="
              flex
              flex-col
              justify-end
              md:col-span-4
              md:col-start-9
              md:pb-10
            "
          >

            <span className="
              mb-8
              text-[8px]
              uppercase
              tracking-[0.35em]
              text-[#e9e5dc]/30
            ">
              02 / Construction
            </span>

            <h2 className="
              text-4xl
              font-medium
              uppercase
              leading-[0.88]
              tracking-[-0.05em]
              md:text-6xl
            ">
              Every
              <br />
              angle
              <br />
              matters.
            </h2>

            <p className="
              mt-8
              max-w-sm
              text-[10px]
              leading-6
              tracking-[0.14em]
              text-[#e9e5dc]/45
            ">
              A considered silhouette built around
              balance, proportion and tactile detail.
            </p>

          </motion.div>

        </div>

      </section>

      {/* =====================================================
          SHOE DETAIL STRIP
      ===================================================== */}

      <section className="bg-[#e9e5dc] text-[#171817]">

        <div className="
          mx-auto
          max-w-[1600px]
          px-6
          py-24
          md:px-10
          md:py-32
          lg:px-16
        ">

          <div className="
            mb-14
            flex
            items-end
            justify-between
          ">

            <div>

              <span className="
                mb-4
                block
                text-[8px]
                uppercase
                tracking-[0.35em]
                text-[#171817]/35
              ">
                03 / Current forms
              </span>

              <h2 className="
                text-4xl
                font-medium
                uppercase
                tracking-[-0.05em]
                md:text-6xl
              ">
                The collection
              </h2>

            </div>

            <Link
              to="/collection"
              className="
                hidden
                text-[8px]
                uppercase
                tracking-[0.3em]
                md:block
              "
            >
              View all →
            </Link>

          </div>

          <div className="
            grid
            gap-6
            md:grid-cols-2
          ">

            {/* SHOE 01 */}

            <motion.div
              initial={{
                opacity: 0,
                y: 50,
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
              }}
              className="group"
            >

              <div className="
                overflow-hidden
                bg-[#d4d1c9]
              ">

                <motion.img
                  src={images.productThree}
                  alt="VEYR shoe"
                  loading="lazy"
                  whileHover={{
                    scale: 1.05,
                  }}
                  transition={{
                    duration: 1,
                  }}
                  className="
                    aspect-square
                    w-full
                    object-cover
                  "
                />

              </div>

              <div className="
                mt-5
                flex
                justify-between
                border-b
                border-[#171817]/15
                pb-5
              ">

                <div>

                  <h3 className="
                    text-sm
                    font-medium
                    uppercase
                  ">
                    Kinetic Low
                  </h3>

                  <p className="
                    mt-2
                    text-[8px]
                    uppercase
                    tracking-[0.25em]
                    text-[#171817]/40
                  ">
                    Low / SS26
                  </p>

                </div>

                <span className="
                  text-[9px]
                  tracking-[0.2em]
                  text-[#171817]/50
                ">
                  €350
                </span>

              </div>

            </motion.div>

            {/* SHOE 02 */}

            <motion.div
              initial={{
                opacity: 0,
                y: 50,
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
                delay: 0.12,
              }}
              className="
                group
                md:mt-24
              "
            >

              <div className="
                overflow-hidden
                bg-[#d4d1c9]
              ">

                <motion.img
                  src={images.detail}
                  alt="VEYR shoe detail"
                  loading="lazy"
                  whileHover={{
                    scale: 1.05,
                  }}
                  transition={{
                    duration: 1,
                  }}
                  className="
                    aspect-[4/5]
                    w-full
                    object-cover
                  "
                />

              </div>

              <div className="
                mt-5
                flex
                justify-between
                border-b
                border-[#171817]/15
                pb-5
              ">

                <div>

                  <h3 className="
                    text-sm
                    font-medium
                    uppercase
                  ">
                    Strata High
                  </h3>

                  <p className="
                    mt-2
                    text-[8px]
                    uppercase
                    tracking-[0.25em]
                    text-[#171817]/40
                  ">
                    High / SS26
                  </p>

                </div>

                <span className="
                  text-[9px]
                  tracking-[0.2em]
                  text-[#171817]/50
                ">
                  €480
                </span>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* =====================================================
          FINAL SHOE DETAIL
      ===================================================== */}

      <section className="
        relative
        overflow-hidden
        border-t
        border-[#e9e5dc]/10
      ">

        <motion.div
          initial={{
            scale: 1.08,
          }}
          whileInView={{
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-0"
        >

          <img
            src={images.hero}
            alt="VEYR footwear"
            className="
              h-full
              w-full
              object-cover
            "
          />

        </motion.div>

        <div className="
          absolute
          inset-0
          bg-black/60
        " />

        <div className="
          relative
          z-10
          mx-auto
          flex
          min-h-[70vh]
          max-w-[1600px]
          flex-col
          justify-between
          px-6
          py-16
          md:px-10
          md:py-20
          lg:px-16
        ">

          <div className="
            flex
            justify-between
            text-[8px]
            uppercase
            tracking-[0.3em]
            text-white/45
          ">

            <span>
              VEYR / 04
            </span>

            <span>
              FOOTWEAR ONLY
            </span>

          </div>

          <div>

            <motion.h2
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1,
              }}
              className="
                text-6xl
                font-medium
                uppercase
                leading-[0.8]
                tracking-[-0.07em]
                md:text-[10vw]
              "
            >
              Made
              <br />
              to move.
            </motion.h2>

            <Link
              to="/shop"
              className="
                group
                mt-10
                inline-flex
                items-center
                gap-6
                border
                border-white/30
                px-7
                py-4
                text-[8px]
                uppercase
                tracking-[0.3em]
                transition-all
                duration-300
                hover:border-[#d7e85b]
                hover:bg-[#d7e85b]
                hover:text-[#171817]
              "
            >
              Enter VEYR

              <span className="
                transition-transform
                duration-300
                group-hover:translate-x-2
              ">
                →
              </span>

            </Link>

          </div>

        </div>

      </section>

    </main>
  )
}

export default Home