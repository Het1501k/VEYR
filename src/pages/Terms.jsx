import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Terms = () => {
  return (
    <main className="min-h-screen bg-[#e9e5dc] px-6 pb-32 pt-32 text-[#171817] md:px-12 md:pb-44 lg:px-20">

      <div className="mx-auto max-w-[1400px]">

        {/* Header */}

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
            <span>VEYR / Legal</span>
            <span>2026</span>
          </div>

          <h1 className="text-[15vw] font-medium uppercase leading-[0.78] tracking-[-0.08em] md:text-[11vw]">
            Terms
          </h1>

          <p className="mt-10 max-w-xl text-sm leading-7 text-[#171817]/55">
            These terms describe the conditions that apply when using
            the VEYR website, purchasing products or interacting with
            our services.
          </p>

        </motion.header>

        {/* Content */}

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
              Terms of Use
            </span>
          </div>

          <div className="space-y-14 text-sm leading-7 text-[#171817]/65 md:col-span-7 md:col-start-5">

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                01 / Website Use
              </h2>

              <p>
                By accessing the VEYR website, you agree to use the
                website lawfully and responsibly. You must not use the
                website in a way that may damage, disrupt or interfere
                with its operation.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                02 / Products
              </h2>

              <p>
                Product descriptions, images, availability and prices
                are provided for informational and commercial purposes.
                VEYR reserves the right to modify products, pricing
                and availability without prior notice.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                03 / Orders
              </h2>

              <p>
                Placing an order constitutes an offer to purchase.
                Orders may be subject to availability and verification.
                VEYR reserves the right to cancel or decline an order
                where necessary.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                04 / Pricing
              </h2>

              <p>
                Prices displayed on the website are shown in the
                currency indicated. Taxes, duties, shipping charges
                or other applicable costs may vary depending on the
                destination and order.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                05 / Intellectual Property
              </h2>

              <p>
                The VEYR name, visual identity, photography, graphics,
                written content and other materials on this website
                are protected by applicable intellectual property laws.
                They may not be reproduced or used without appropriate
                authorization.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                06 / External Links
              </h2>

              <p>
                The website may contain links to external websites.
                VEYR is not responsible for the content, availability
                or privacy practices of third-party websites.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                07 / Limitation of Liability
              </h2>

              <p>
                VEYR makes reasonable efforts to maintain the website,
                but does not guarantee that the website will always be
                available, uninterrupted or free from errors.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                08 / Changes
              </h2>

              <p>
                These terms may be updated from time to time. Updated
                terms will be published on this page and will apply
                from the date of publication.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                09 / Contact
              </h2>

              <p>
                Questions regarding these terms can be directed to:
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

        {/* Back */}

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

export default Terms