import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Privacy = () => {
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
            Privacy
          </h1>

          <p className="mt-10 max-w-xl text-sm leading-7 text-[#171817]/55">
            Your privacy matters to VEYR. This policy explains how
            information is collected, used and protected when you
            visit or interact with this website.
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
              Privacy Policy
            </span>
          </div>

          <div className="space-y-14 text-sm leading-7 text-[#171817]/65 md:col-span-7 md:col-start-5">

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                01 / Information We Collect
              </h2>

              <p>
                When you interact with VEYR, we may collect information
                that you voluntarily provide, such as your name, email
                address, shipping information and details necessary to
                process an enquiry or purchase.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                02 / How We Use Information
              </h2>

              <p>
                Information may be used to process orders, respond to
                enquiries, provide customer support, improve our website
                and communicate important information relating to your
                interaction with VEYR.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                03 / Website Analytics
              </h2>

              <p>
                We may use analytics technologies to understand how
                visitors use our website. This helps us improve the
                performance, usability and overall experience of VEYR.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                04 / Cookies
              </h2>

              <p>
                Our website may use cookies or similar technologies
                to maintain functionality, remember preferences and
                understand website usage.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                05 / Data Protection
              </h2>

              <p>
                We take reasonable measures to protect information
                provided to us. However, no method of transmission or
                storage can be guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                06 / Your Rights
              </h2>

              <p>
                Depending on your location, you may have rights relating
                to accessing, correcting or deleting personal information
                held by VEYR.
              </p>
            </section>

            <section>
              <h2 className="mb-5 text-lg font-medium uppercase tracking-[-0.02em]">
                07 / Contact
              </h2>

              <p>
                For privacy-related questions, contact us at:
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

export default Privacy