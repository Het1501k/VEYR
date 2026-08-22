import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Shipping = () => {
  return (
    <main className="min-h-screen bg-[#e9e5dc] px-6 pb-32 pt-32 text-[#171817] md:px-12 md:pb-44 lg:px-20">
      <div className="mx-auto max-w-[1400px]">

        {/* HEADER */}

        <motion.header
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="border-b border-[#171817]/20 pb-12"
        >
          <div className="mb-10 flex justify-between text-[9px] uppercase tracking-[0.3em] text-[#171817]/40">
            <span>VEYR / Information</span>
            <span>2026</span>
          </div>

          <h1 className="text-[15vw] font-medium uppercase leading-[0.78] tracking-[-0.08em] md:text-[11vw]">
            Shipping
          </h1>

          <p className="mt-10 max-w-xl text-sm leading-7 text-[#171817]/55">
            Information about order processing, delivery times,
            shipping destinations and returns.
          </p>
        </motion.header>

        {/* CONTENT */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
          }}
          className="grid gap-16 py-20 md:grid-cols-12"
        >

          <div className="md:col-span-3">
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#171817]/40">
              Shipping Information
            </span>
          </div>

          <div className="space-y-14 text-sm leading-7 text-[#171817]/65 md:col-span-7 md:col-start-5">

            {/* 01 */}

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                01 / Order Processing
              </h2>

              <p>
                Orders are generally prepared for shipment after
                payment has been successfully confirmed. Processing
                times may vary depending on product availability,
                order volume and destination.
              </p>
            </section>

            {/* 02 */}

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                02 / Delivery
              </h2>

              <p>
                Delivery times depend on the destination and selected
                shipping service. Once your order has been dispatched,
                available tracking information will be provided.
              </p>
            </section>

            {/* 03 */}

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                03 / Worldwide Shipping
              </h2>

              <p>
                VEYR may offer shipping to selected international
                destinations. Availability and delivery options are
                displayed during the checkout process.
              </p>
            </section>

            {/* 04 */}

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                04 / Customs & Duties
              </h2>

              <p>
                International orders may be subject to customs duties,
                taxes or other charges imposed by the destination
                country. Any such charges may be the responsibility
                of the recipient.
              </p>
            </section>

            {/* 05 */}

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                05 / Tracking
              </h2>

              <p>
                When tracking is available, tracking details will be
                sent to the email address associated with your order.
                Tracking updates are provided by the relevant delivery
                carrier.
              </p>
            </section>

            {/* 06 */}

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                06 / Delays
              </h2>

              <p>
                Delivery estimates are provided as guidance and may
                change because of carrier delays, customs processing,
                weather or other circumstances outside our control.
              </p>
            </section>

            {/* 07 */}

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                07 / Returns
              </h2>

              <p>
                If you need to return an item, please contact VEYR
                before sending the product back. Return eligibility
                and applicable conditions may depend on the product,
                destination and order.
              </p>
            </section>

            {/* 08 */}

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                08 / Contact
              </h2>

              <p>
                For questions regarding shipping or an existing order,
                contact our studio:
              </p>

              <a
                href="mailto:studio@veyr.com"
                className="mt-4 inline-block border-b border-[#171817]/30 pb-1 transition-colors hover:border-[#d7e85b] hover:text-[#171817]"
              >
                studio@veyr.com
              </a>
            </section>

          </div>
        </motion.div>

        {/* BACK */}

        <div className="border-t border-[#171817]/20 pt-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-4 text-[9px] uppercase tracking-[0.3em]"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-2">
              ←
            </span>

            Back to VEYR
          </Link>
        </div>

      </div>
    </main>
  )
}

export default Shipping