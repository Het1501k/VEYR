import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const filters = ['ALL', 'RUNNING', 'LIFESTYLE', 'LOW', 'HIGH']

/*
|--------------------------------------------------------------------------
| VEYR LOCAL PRODUCT IMAGES
|--------------------------------------------------------------------------
| All images are inside:
|
| public/
| ├── veyr-shoes-1.png
| ├── veyr-shoes-2.png
| ├── veyr-shoes-3.png
| ├── veyr-shoes-4.png
| └── veyr-shoes-5.png
|--------------------------------------------------------------------------
*/

const products = [
  {
    id: 1,
    name: 'AUREN RUNNER 001',
    price: '€420',
    category: 'RUNNING',
    image: '/veyr-shoes-1.png',
  },

  {
    id: 2,
    name: 'AUREN DETAIL',
    price: '€280',
    category: 'LIFESTYLE',
    image: '/veyr-shoes-2.png',
  },

  {
    id: 3,
    name: 'KINETIC LOW',
    price: '€350',
    category: 'LOW',
    image: '/veyr-shoes-3.png',
  },

  {
    id: 4,
    name: 'STRATA HIGH',
    price: '€480',
    category: 'HIGH',
    image: '/veyr-shoes-4.png',
  },

  {
    id: 5,
    name: 'VEYR FORM 005',
    price: '€390',
    category: 'LIFESTYLE',
    image: '/veyr-shoes-5.png',
  },
]


/* =========================================================
   CONTAINER ANIMATION
========================================================= */

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}


/* =========================================================
   ITEM ANIMATION
========================================================= */

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 70,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}


/* =========================================================
   COLLECTION
========================================================= */

const Collection = () => {
  const [activeFilter, setActiveFilter] = useState('ALL')

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'ALL') {
      return products
    }

    return products.filter(
      (product) => product.category === activeFilter
    )
  }, [activeFilter])


  return (
    <main
      className="
        min-h-screen
        bg-[#e9e5dc]
        px-6
        pb-32
        pt-32
        text-[#171817]
        md:px-12
        md:pb-44
        lg:px-20
      "
    >

      <div className="mx-auto max-w-[1500px]">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <motion.header
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="mb-20"
        >

          {/* HEADER META */}

          <motion.div
            variants={itemVariants}
            className="
              mb-8
              flex
              items-center
              justify-between
              border-b
              border-[#171817]/20
              pb-5
              text-[9px]
              uppercase
              tracking-[0.3em]
              text-[#171817]/45
            "
          >
            <span>
              VEYR / Collection
            </span>

            <span>
              Paris — 2026
            </span>
          </motion.div>


          {/* TITLE */}

          <motion.h1
            variants={itemVariants}
            className="
              max-w-6xl
              text-[15vw]
              font-medium
              uppercase
              leading-[0.78]
              tracking-[-0.08em]
              md:text-[11vw]
            "
          >
            The
            <br />
            Collection.
          </motion.h1>


          {/* DESCRIPTION */}

          <motion.div
            variants={itemVariants}
            className="
              mt-12
              flex
              flex-col
              justify-between
              gap-8
              border-b
              border-[#171817]/20
              pb-8
              md:flex-row
              md:items-end
            "
          >

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.35em]
                text-[#171817]/50
              "
            >
              Designed for movement.
            </p>

            <p
              className="
                max-w-md
                text-sm
                leading-7
                text-[#171817]/55
                md:text-right
              "
            >
              A study in technical construction, urban movement
              and restrained form. Each object is engineered
              with intention.
            </p>

          </motion.div>

        </motion.header>


        {/* =====================================================
            FILTERS
        ===================================================== */}

        <div
          className="
            mb-20
            overflow-x-auto
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >

          <div
            className="
              flex
              min-w-max
              items-center
              gap-8
              border-b
              border-[#171817]/15
            "
          >

            {filters.map((filter) => {

              const active =
                activeFilter === filter

              return (
                <button
                  key={filter}
                  onClick={() =>
                    setActiveFilter(filter)
                  }
                  className="
                    group
                    relative
                    pb-5
                    text-[9px]
                    uppercase
                    tracking-[0.3em]
                  "
                >

                  <span
                    className={`
                      transition-colors
                      duration-300
                      ${
                        active
                          ? 'text-[#171817]'
                          : 'text-[#171817]/35 group-hover:text-[#171817]/80'
                      }
                    `}
                  >
                    {filter}
                  </span>


                  <motion.span
                    initial={false}
                    animate={{
                      scaleX: active ? 1 : 0,
                    }}
                    transition={{
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="
                      absolute
                      bottom-0
                      left-0
                      h-px
                      w-full
                      origin-left
                      bg-[#171817]
                    "
                  />

                </button>
              )
            })}

          </div>

        </div>


        {/* =====================================================
            PRODUCT GRID
        ===================================================== */}

        <AnimatePresence mode="popLayout">

          <motion.div
            key={activeFilter}
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="
              grid
              grid-cols-1
              gap-x-8
              gap-y-24
              md:grid-cols-12
            "
          >

            {filteredProducts.map((product, index) => {

              const layoutClasses = [
                'md:col-span-8',
                'md:col-span-4 md:mt-48',
                'md:col-span-6',
                'md:col-span-6 md:mt-24',
              ]

              return (
                <motion.article
                  layout
                  key={product.id}
                  variants={itemVariants}
                  className={`
                    group
                    ${layoutClasses[index % layoutClasses.length]}
                  `}
                >

                  {/* =================================================
                      PRODUCT IMAGE
                  ================================================= */}

                  <div
                    className="
                      relative
                      flex
                      min-h-[430px]
                      items-center
                      justify-center
                      overflow-hidden
                      bg-[#d5d1c8]
                      md:min-h-[560px]
                    "
                  >

                    <motion.img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      whileHover={{
                        scale: 1.025,
                      }}
                      transition={{
                        duration: 1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="
                        block
                        max-h-[92%]
                        max-w-[92%]
                        object-contain
                        object-center
                      "
                    />


                    {/* =================================================
                        HOVER OVERLAY
                    ================================================= */}

                    <motion.div
                      initial={{
                        opacity: 0,
                      }}
                      whileHover={{
                        opacity: 1,
                      }}
                      transition={{
                        duration: 0.4,
                      }}
                      className="
                        absolute
                        inset-0
                        flex
                        items-center
                        justify-center
                        bg-[#171817]/25
                      "
                    >

                      <motion.button
                        initial={{
                          y: 20,
                          opacity: 0,
                        }}
                        whileHover={{
                          y: 0,
                          opacity: 1,
                        }}
                        className="
                          border
                          border-white
                          bg-[#e9e5dc]
                          px-8
                          py-4
                          text-[9px]
                          uppercase
                          tracking-[0.3em]
                          text-[#171817]
                          transition-colors
                          duration-300
                          hover:bg-[#d7e85b]
                        "
                      >
                        Quick view
                      </motion.button>

                    </motion.div>


                    {/* =================================================
                        PRODUCT NUMBER
                    ================================================= */}

                    <div
                      className="
                        absolute
                        left-4
                        top-4
                        border
                        border-white/40
                        bg-[#171817]/10
                        px-3
                        py-2
                        text-[8px]
                        uppercase
                        tracking-[0.25em]
                        text-white
                        backdrop-blur-sm
                      "
                    >
                      {String(product.id).padStart(2, '0')}
                    </div>

                  </div>


                  {/* =================================================
                      PRODUCT META
                  ================================================= */}

                  <div
                    className="
                      mt-5
                      flex
                      items-end
                      justify-between
                      border-b
                      border-[#171817]/20
                      pb-4
                    "
                  >

                    <div>

                      <p
                        className="
                          mb-2
                          text-[8px]
                          uppercase
                          tracking-[0.3em]
                          text-[#171817]/40
                        "
                      >
                        {product.category}
                      </p>

                      <h2
                        className="
                          text-sm
                          font-medium
                          uppercase
                          tracking-[-0.02em]
                        "
                      >
                        {product.name}
                      </h2>

                    </div>


                    <span
                      className="
                        text-xs
                        text-[#171817]/55
                      "
                    >
                      {product.price}
                    </span>

                  </div>

                </motion.article>
              )
            })}


            {/* =================================================
                EDITORIAL BLOCK
            ================================================= */}

            <motion.section
              variants={itemVariants}
              className="
                col-span-1
                mt-12
                border-y
                border-[#171817]/20
                py-20
                md:col-span-12
                md:mt-24
              "
            >

              <div
                className="
                  flex
                  flex-col
                  justify-between
                  gap-12
                  md:flex-row
                  md:items-end
                "
              >

                <h2
                  className="
                    max-w-5xl
                    text-5xl
                    font-medium
                    uppercase
                    leading-[0.88]
                    tracking-[-0.06em]
                    md:text-8xl
                  "
                >
                  Engineered
                  <br />
                  for the
                  <br />

                  <span className="text-[#171817]/35">
                    urban topography.
                  </span>
                </h2>


                <p
                  className="
                    max-w-sm
                    text-sm
                    leading-7
                    text-[#171817]/50
                    md:text-right
                  "
                >
                  Every stitch. Every panel. Every proportion
                  considered. A rejection of the superfluous.
                </p>

              </div>

            </motion.section>

          </motion.div>

        </AnimatePresence>

      </div>

    </main>
  )
}

export default Collection