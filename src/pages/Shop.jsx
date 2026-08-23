import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'


/* =========================================================
   VEYR PRODUCTS
========================================================= */

const products = [
  {
    id: 1,
    name: 'Auren Runner 001',
    category: 'Running',
    price: '€420',
    image: '/veyr-shoes-1.png',
  },

  {
    id: 2,
    name: 'Auren Detail',
    category: 'Lifestyle',
    price: '€280',
    image: '/veyr-shoes-2.png',
  },

  {
    id: 3,
    name: 'Kinetic Low',
    category: 'Low',
    price: '€350',
    image: '/veyr-shoes-3.png',
  },

  {
    id: 4,
    name: 'Strata High',
    category: 'High',
    price: '€480',
    image: '/veyr-shoes-4.png',
  },

  {
    id: 5,
    name: 'VEYR Form 005',
    category: 'Lifestyle',
    price: '€390',
    image: '/veyr-shoes-5.png',
  },
]


/* =========================================================
   CATEGORIES
========================================================= */

const categories = [
  'All',
  'Running',
  'Lifestyle',
  'Low',
  'High',
]


/* =========================================================
   SHOP
========================================================= */

const Shop = () => {

  const [activeCategory, setActiveCategory] =
    useState('All')

  const [sort, setSort] =
    useState('Featured')

  const [menuOpen, setMenuOpen] =
    useState(false)

  const [addedProduct, setAddedProduct] =
    useState(null)

  const { addToCart } = useCart()


  /* =======================================================
     FILTER + SORT
  ======================================================= */

  const filteredProducts = useMemo(() => {

    let result =
      activeCategory === 'All'
        ? [...products]
        : products.filter(
            (product) =>
              product.category === activeCategory
          )


    if (sort === 'Price: Low') {

      result.sort(
        (a, b) =>
          parseInt(
            a.price.replace('€', ''),
            10
          ) -
          parseInt(
            b.price.replace('€', ''),
            10
          )
      )

    }


    if (sort === 'Price: High') {

      result.sort(
        (a, b) =>
          parseInt(
            b.price.replace('€', ''),
            10
          ) -
          parseInt(
            a.price.replace('€', ''),
            10
          )
      )

    }


    return result

  }, [activeCategory, sort])


  /* =======================================================
     ADD TO CART
  ======================================================= */

  const handleAddToCart = (
    event,
    product
  ) => {

    event.preventDefault()
    event.stopPropagation()

    addToCart(product)

    setAddedProduct(product.id)

    setTimeout(() => {
      setAddedProduct(null)
    }, 1800)
  }


  return (

    <main
      className="
        min-h-screen
        bg-[#e9e5dc]
        text-[#171817]
      "
    >

      {/* =====================================================
          SHOP HERO
      ===================================================== */}

      <section
        className="
          relative
          overflow-hidden
          bg-[#171817]
          px-6
          pb-24
          pt-36
          text-[#e9e5dc]
          md:px-12
          md:pb-32
          lg:px-20
        "
      >

        <div
          className="
            mx-auto
            max-w-[1600px]
          "
        >

          {/* TOP META */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              mb-8
              flex
              items-center
              justify-between
              border-b
              border-white/15
              pb-5
              text-[9px]
              uppercase
              tracking-[0.3em]
              text-white/40
            "
          >

            <span>
              VEYR / Shop
            </span>

            <span>
              SS26 / 05 Objects
            </span>

          </motion.div>


          {/* HERO CONTENT */}

          <div
            className="
              grid
              items-end
              gap-12
              lg:grid-cols-12
            "
          >

            <motion.h1
              initial={{
                opacity: 0,
                y: 80,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1.1,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                text-[16vw]
                font-medium
                uppercase
                leading-[0.76]
                tracking-[-0.08em]
                md:text-[12vw]
                lg:col-span-8
                lg:text-[10vw]
              "
            >

              Shop

              <br />

              <span
                className="
                  ml-[8vw]
                  text-white/30
                "
              >
                VEYR.
              </span>

            </motion.h1>


            <motion.p
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.9,
                delay: 0.35,
              }}
              className="
                max-w-sm
                text-sm
                leading-7
                text-white/45
                lg:col-span-4
                lg:pb-3
              "
            >

              Technical footwear designed for movement,
              architecture and the everyday city.
              Each object is considered down to its
              smallest detail.

            </motion.p>

          </div>

        </div>


        {/* LARGE BACKGROUND LETTER */}

        <div
          className="
            pointer-events-none
            absolute
            -bottom-24
            right-0
            text-[35vw]
            font-medium
            leading-none
            tracking-[-0.1em]
            text-white/[0.025]
          "
        >
          V
        </div>

      </section>


      {/* =====================================================
          FILTER / SORT
      ===================================================== */}

      <section
        className="
          sticky
          top-20
          z-30
          border-b
          border-[#171817]/15
          bg-[#e9e5dc]/90
          backdrop-blur-xl
        "
      >

        <div
          className="
            mx-auto
            flex
            max-w-[1600px]
            items-center
            justify-between
            px-6
            py-5
            md:px-12
            lg:px-20
          "
        >

          {/* CATEGORIES */}

          <div
            className="
              flex
              gap-7
              overflow-x-auto
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >

            {categories.map((category) => {

              const active =
                activeCategory === category

              return (

                <button
                  key={category}
                  onClick={() =>
                    setActiveCategory(category)
                  }
                  className="
                    relative
                    shrink-0
                    pb-1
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
                          : 'text-[#171817]/35 hover:text-[#171817]'
                      }
                    `}
                  >
                    {category}
                  </span>


                  <motion.span
                    initial={false}
                    animate={{
                      scaleX: active ? 1 : 0,
                    }}
                    transition={{
                      duration: 0.35,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="
                      absolute
                      -bottom-1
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


          {/* SORT */}

          <div
            className="
              relative
              ml-6
              shrink-0
            "
          >

            <button
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
              className="
                flex
                items-center
                gap-3
                text-[9px]
                uppercase
                tracking-[0.25em]
                text-[#171817]/55
              "
            >

              Sort

              <motion.span
                animate={{
                  rotate: menuOpen ? 45 : 0,
                }}
                transition={{
                  duration: 0.25,
                }}
              >
                +
              </motion.span>

            </button>


            <AnimatePresence>

              {menuOpen && (

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                    scale: 0.96,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: 10,
                    scale: 0.96,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="
                    absolute
                    right-0
                    top-8
                    w-44
                    border
                    border-[#171817]/15
                    bg-[#e9e5dc]
                    p-2
                    shadow-xl
                  "
                >

                  {[
                    'Featured',
                    'Price: Low',
                    'Price: High',
                  ].map((option) => (

                    <button
                      key={option}
                      onClick={() => {
                        setSort(option)
                        setMenuOpen(false)
                      }}
                      className={`
                        block
                        w-full
                        px-4
                        py-3
                        text-left
                        text-[9px]
                        uppercase
                        tracking-[0.2em]
                        transition-colors
                        ${
                          sort === option
                            ? 'bg-[#171817] text-[#e9e5dc]'
                            : 'hover:bg-[#171817]/5'
                        }
                      `}
                    >
                      {option}
                    </button>

                  ))}

                </motion.div>

              )}

            </AnimatePresence>

          </div>

        </div>

      </section>


      {/* =====================================================
          PRODUCTS
      ===================================================== */}

      <section
        className="
          px-6
          py-24
          md:px-12
          md:py-36
          lg:px-20
        "
      >

        <div
          className="
            mx-auto
            max-w-[1600px]
          "
        >

          <AnimatePresence
            mode="wait"
          >

            <motion.div
              key={`${activeCategory}-${sort}`}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},

                visible: {
                  transition: {
                    staggerChildren: 0.12,
                  },
                },
              }}
              className="
                grid
                gap-x-8
                gap-y-24
                md:grid-cols-12
              "
            >

              {filteredProducts.map(
                (product, index) => {

                  const layouts = [
                    'md:col-span-8',
                    'md:col-span-4 md:mt-40',
                    'md:col-span-6',
                    'md:col-span-6 md:mt-24',
                    'md:col-span-8 md:col-start-3',
                  ]


                  return (

                    <motion.article
                      key={product.id}
                      variants={{
                        hidden: {
                          opacity: 0,
                          y: 60,
                        },

                        visible: {
                          opacity: 1,
                          y: 0,

                          transition: {
                            duration: 0.9,
                            ease: [
                              0.16,
                              1,
                              0.3,
                              1,
                            ],
                          },
                        },
                      }}
                      className={`
                        group
                        ${layouts[index % layouts.length]}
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
                          md:min-h-[580px]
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
                            ease: [
                              0.16,
                              1,
                              0.3,
                              1,
                            ],
                          }}
                          className="
                            block
                            max-h-[90%]
                            max-w-[90%]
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
                            duration: 0.3,
                          }}
                          className="
                            absolute
                            inset-0
                            flex
                            items-center
                            justify-center
                            bg-[#171817]/30
                            backdrop-blur-[2px]
                          "
                        >

                          {/* ADD TO CART */}

                          <motion.button
                            whileHover={{
                              scale: 1.05,
                            }}
                            whileTap={{
                              scale: 0.95,
                            }}
                            onClick={(event) =>
                              handleAddToCart(
                                event,
                                product
                              )
                            }
                            className="
                              group/cart
                              flex
                              items-center
                              gap-5
                              border
                              border-white/60
                              bg-[#e9e5dc]
                              px-7
                              py-4
                              text-[9px]
                              uppercase
                              tracking-[0.3em]
                              text-[#171817]
                              transition-all
                              duration-300
                              hover:border-[#d7e85b]
                              hover:bg-[#d7e85b]
                            "
                          >

                            <AnimatePresence
                              mode="wait"
                            >

                              {addedProduct ===
                              product.id ? (

                                <motion.span
                                  key="added"
                                  initial={{
                                    opacity: 0,
                                    y: 5,
                                  }}
                                  animate={{
                                    opacity: 1,
                                    y: 0,
                                  }}
                                  exit={{
                                    opacity: 0,
                                    y: -5,
                                  }}
                                >
                                  Added to bag
                                </motion.span>

                              ) : (

                                <motion.span
                                  key="add"
                                  initial={{
                                    opacity: 0,
                                    y: 5,
                                  }}
                                  animate={{
                                    opacity: 1,
                                    y: 0,
                                  }}
                                >
                                  Add to cart
                                </motion.span>

                              )}

                            </AnimatePresence>


                            <motion.span
                              animate={{
                                rotate:
                                  addedProduct ===
                                  product.id
                                    ? 45
                                    : 0,
                              }}
                              transition={{
                                duration: 0.3,
                              }}
                              className="text-sm"
                            >
                              +
                            </motion.span>

                          </motion.button>

                        </motion.div>


                        {/* PRODUCT NUMBER */}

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
                            backdrop-blur-md
                          "
                        >
                          {String(product.id).padStart(2, '0')}
                        </div>

                      </div>


                      {/* =================================================
                          PRODUCT INFO
                      ================================================= */}

                      <Link
                        to="/collection"
                        className="mt-5 block"
                      >

                        <div
                          className="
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
                                text-[#171817]/35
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
                              text-[#171817]/50
                            "
                          >
                            {product.price}
                          </span>

                        </div>

                      </Link>

                    </motion.article>

                  )

                }
              )}

            </motion.div>

          </AnimatePresence>


          {/* EMPTY STATE */}

          {filteredProducts.length === 0 && (

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              className="
                py-32
                text-center
              "
            >

              <p
                className="
                  text-[9px]
                  uppercase
                  tracking-[0.3em]
                  text-[#171817]/40
                "
              >
                No objects found
              </p>

            </motion.div>

          )}

        </div>

      </section>


      {/* =====================================================
          SHOP STATEMENT
      ===================================================== */}

      <section
        className="
          bg-[#171817]
          px-6
          py-32
          text-[#e9e5dc]
          md:px-12
          md:py-48
          lg:px-20
        "
      >

        <motion.div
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
            amount: 0.25,
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            mx-auto
            max-w-[1500px]
          "
        >

          <p
            className="
              mb-10
              text-[9px]
              uppercase
              tracking-[0.35em]
              text-[#d7e85b]
            "
          >
            VEYR philosophy
          </p>


          <h2
            className="
              max-w-6xl
              text-[11vw]
              font-medium
              uppercase
              leading-[0.8]
              tracking-[-0.07em]
              md:text-[8vw]
            "
          >

            Less

            <br />

            noise.

            <br />

            <span className="text-white/25">
              More form.
            </span>

          </h2>


          <div
            className="
              mt-16
              flex
              justify-end
            "
          >

            <p
              className="
                max-w-md
                text-sm
                leading-7
                text-white/40
              "
            >
              We believe objects should communicate
              through proportion, material and movement
              rather than unnecessary decoration.
            </p>

          </div>

        </motion.div>

      </section>


      {/* =====================================================
          ADDED TO BAG TOAST
      ===================================================== */}

      <AnimatePresence>

        {addedProduct && (

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 30,
            }}
            transition={{
              duration: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              fixed
              bottom-6
              left-1/2
              z-[100]
              -translate-x-1/2
              border
              border-white/10
              bg-[#171817]
              px-6
              py-4
              text-[9px]
              uppercase
              tracking-[0.25em]
              text-[#e9e5dc]
              shadow-2xl
            "
          >
            Added to your bag
          </motion.div>

        )}

      </AnimatePresence>

    </main>
  )
}

export default Shop