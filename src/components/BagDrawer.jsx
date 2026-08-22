import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const BagDrawer = ({ isOpen, onClose }) => {
  const {
    cart,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
  } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-[#171817]/50 backdrop-blur-md"
          />

          {/* DRAWER */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed right-0 top-0 z-[100] flex h-screen w-full max-w-[540px] flex-col bg-[#e9e5dc] text-[#171817]"
          >
            {/* HEADER */}
            <header className="flex shrink-0 items-center justify-between border-b border-[#171817]/10 px-6 py-6 md:px-8">
              <div>
                <p className="mb-2 text-[8px] uppercase tracking-[0.4em] text-[#171817]/40">
                  VEYR / SS26
                </p>

                <h2 className="text-2xl font-medium uppercase tracking-[-0.05em]">
                  Your Bag
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="group flex h-10 w-10 items-center justify-center"
              >
                <span className="relative block h-6 w-6">
                  <span className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#171817] transition-transform duration-500 group-hover:rotate-[135deg]" />

                  <span className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-[#171817] transition-transform duration-500 group-hover:-rotate-[135deg]" />
                </span>
              </button>
            </header>

            {/* CONTENT */}
            <div className="min-h-0 flex-1 overflow-y-auto">
              {cart.length === 0 ? (
                /* EMPTY BAG */
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex min-h-full flex-col items-center justify-center px-8 py-20 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: 0.15,
                      duration: 0.7,
                    }}
                    className="mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-[#171817]/15"
                  >
                    <span className="text-[9px] uppercase tracking-[0.3em]">
                      0
                    </span>
                  </motion.div>

                  <h3 className="max-w-sm text-4xl font-medium uppercase leading-[0.85] tracking-[-0.06em]">
                    Your bag
                    <br />
                    is empty.
                  </h3>

                  <p className="mt-7 max-w-sm text-sm leading-6 text-[#171817]/45">
                    Discover the latest VEYR collection and find something
                    designed for movement.
                  </p>

                  <Link
                    to="/shop"
                    onClick={onClose}
                    className="group mt-10 flex items-center gap-8 bg-[#171817] px-7 py-5 text-[8px] uppercase tracking-[0.3em] text-[#e9e5dc] transition-colors duration-500 hover:bg-[#d7e85b] hover:text-[#171817]"
                  >
                    <span>Explore Collection</span>

                    <motion.span
                      className="text-base"
                      whileHover={{
                        x: 5,
                        rotate: -45,
                      }}
                    >
                      ↗
                    </motion.span>
                  </Link>
                </motion.div>
              ) : (
                /* PRODUCTS */
                <div className="px-6 py-7 md:px-8">
                  {/* TOP META */}
                  <div className="mb-8 flex items-center justify-between border-b border-[#171817]/10 pb-5">
                    <span className="text-[8px] uppercase tracking-[0.3em] text-[#171817]/40">
                      {cartCount}{' '}
                      {cartCount === 1 ? 'Object' : 'Objects'}
                    </span>

                    <span className="text-[8px] uppercase tracking-[0.3em] text-[#171817]/40">
                      SS26
                    </span>
                  </div>

                  {/* CART ITEMS */}
                  <div className="space-y-8">
                    <AnimatePresence initial={false}>
                      {cart.map((product, index) => (
                        <motion.article
                          layout
                          key={product.id}
                          initial={{
                            opacity: 0,
                            x: 40,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          exit={{
                            opacity: 0,
                            x: 40,
                          }}
                          transition={{
                            duration: 0.5,
                            delay: index * 0.05,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="border-b border-[#171817]/10 pb-8"
                        >
                          <div className="flex gap-5">
                            {/* IMAGE */}
                            <div className="h-32 w-28 shrink-0 overflow-hidden bg-[#d5d1c8] md:h-36 md:w-32">
                              <motion.img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-cover"
                                whileHover={{
                                  scale: 1.05,
                                }}
                                transition={{
                                  duration: 0.7,
                                }}
                              />
                            </div>

                            {/* DETAILS */}
                            <div className="flex min-w-0 flex-1 flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-4">
                                  <div>
                                    <p className="mb-2 text-[7px] uppercase tracking-[0.3em] text-[#171817]/35">
                                      {product.category}
                                    </p>

                                    <h3 className="text-sm font-medium uppercase leading-tight tracking-[-0.02em]">
                                      {product.name}
                                    </h3>
                                  </div>

                                  <span className="shrink-0 text-xs text-[#171817]/60">
                                    {product.price}
                                  </span>
                                </div>
                              </div>

                              {/* QUANTITY */}
                              <div className="mt-5 flex items-center justify-between">
                                <div className="flex items-center border border-[#171817]/15">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(
                                        product.id,
                                        product.quantity - 1
                                      )
                                    }
                                    className="flex h-8 w-8 items-center justify-center text-sm transition-colors duration-300 hover:bg-[#171817] hover:text-[#e9e5dc]"
                                  >
                                    −
                                  </button>

                                  <span className="flex h-8 min-w-8 items-center justify-center border-x border-[#171817]/15 text-[9px]">
                                    {product.quantity}
                                  </span>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(
                                        product.id,
                                        product.quantity + 1
                                      )
                                    }
                                    className="flex h-8 w-8 items-center justify-center text-sm transition-colors duration-300 hover:bg-[#171817] hover:text-[#e9e5dc]"
                                  >
                                    +
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    removeFromCart(product.id)
                                  }
                                  className="text-[7px] uppercase tracking-[0.25em] text-[#171817]/35 transition-colors duration-300 hover:text-[#171817]"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.article>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </div>

            {/* FOOTER */}
            {cart.length > 0 && (
              <motion.footer
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="shrink-0 border-t border-[#171817]/10 bg-[#e9e5dc] px-6 py-6 md:px-8"
              >
                {/* SUBTOTAL */}
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[8px] uppercase tracking-[0.3em] text-[#171817]/45">
                    Subtotal
                  </span>

                  <span className="text-xl font-medium tracking-[-0.03em]">
                    €{cartTotal}
                  </span>
                </div>

                <p className="mb-5 text-[8px] leading-5 tracking-[0.15em] text-[#171817]/35">
                  Shipping and taxes calculated at checkout.
                </p>

                {/* CHECKOUT */}
                <button
                  type="button"
                  className="group flex w-full items-center justify-between bg-[#171817] px-6 py-5 text-[#e9e5dc] transition-colors duration-500 hover:bg-[#d7e85b] hover:text-[#171817]"
                >
                  <span className="text-[8px] uppercase tracking-[0.3em]">
                    Checkout
                  </span>

                  <motion.span
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e9e5dc]/20 text-lg transition-colors duration-500 group-hover:border-[#171817]/20"
                    whileHover={{
                      x: 6,
                      rotate: -45,
                    }}
                    transition={{
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    ↗
                  </motion.span>
                </button>

                {/* SHIPPING */}
                <div className="mt-6 flex justify-between text-[7px] uppercase tracking-[0.3em] text-[#171817]/35">
                  <span>Shipping worldwide</span>
                  <span>Returns 30 days</span>
                </div>
              </motion.footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default BagDrawer