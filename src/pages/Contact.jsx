import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-[#171817] px-6 pb-32 pt-32 text-[#e9e5dc] md:px-12 md:pb-44 lg:px-20">
      <div className="mx-auto max-w-[1400px]">

        {/* HEADER */}

        <motion.header
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="border-b border-white/15 pb-12"
        >
          <div className="mb-10 flex justify-between text-[9px] uppercase tracking-[0.3em] text-white/35">
            <span>VEYR / Contact</span>
            <span>Paris — 2026</span>
          </div>

          <h1 className="text-[15vw] font-medium uppercase leading-[0.78] tracking-[-0.08em] md:text-[11vw]">
            Contact
          </h1>

          <p className="mt-10 max-w-xl text-sm leading-7 text-white/45">
            For product enquiries, collaborations, press or general
            questions, contact the VEYR studio.
          </p>
        </motion.header>

        {/* CONTACT AREA */}

        <div className="grid gap-20 py-20 md:grid-cols-12">

          {/* LEFT INFORMATION */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
            className="md:col-span-4"
          >

            <p className="mb-10 text-[9px] uppercase tracking-[0.3em] text-white/35">
              Studio
            </p>

            <div className="space-y-8">

              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-white/30">
                  Email
                </p>

                <a
                  href="mailto:studio@veyr.com"
                  className="border-b border-white/20 pb-1 text-sm text-white/75 transition-colors hover:border-[#d7e85b] hover:text-[#d7e85b]"
                >
                  studio@veyr.com
                </a>
              </div>

              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-white/30">
                  Studios
                </p>

                <p className="text-sm leading-7 text-white/65">
                  Paris
                  <br />
                  Copenhagen
                  <br />
                  Tokyo
                </p>
              </div>

              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-white/30">
                  Hours
                </p>

                <p className="text-sm leading-7 text-white/65">
                  Monday — Friday
                  <br />
                  09:00 — 18:00 CET
                </p>
              </div>

            </div>

          </motion.div>

          {/* FORM */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
            }}
            className="md:col-span-7 md:col-start-6"
          >

            {submitted ? (
              <div className="flex min-h-[450px] flex-col items-start justify-center border-y border-white/15">

                <span className="mb-8 text-[9px] uppercase tracking-[0.3em] text-[#d7e85b]">
                  Message received
                </span>

                <h2 className="max-w-xl text-5xl font-medium uppercase leading-[0.85] tracking-[-0.06em] md:text-7xl">
                  Thank
                  <br />
                  you.
                </h2>

                <p className="mt-8 max-w-md text-sm leading-7 text-white/45">
                  Your message has been received by the VEYR studio.
                  We'll get back to you as soon as possible.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 border border-white/20 px-7 py-4 text-[9px] uppercase tracking-[0.3em] transition-colors duration-300 hover:border-[#d7e85b] hover:bg-[#d7e85b] hover:text-[#171817]"
                >
                  Send another message
                </button>

              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-10"
              >

                {/* NAME */}

                <div className="group border-b border-white/15 pb-4">

                  <label className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-white/35">
                    01 / Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="YOUR NAME"
                    className="w-full bg-transparent text-xl uppercase tracking-[-0.02em] text-white outline-none placeholder:text-white/15"
                  />

                </div>

                {/* EMAIL */}

                <div className="group border-b border-white/15 pb-4">

                  <label className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-white/35">
                    02 / Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="YOUR EMAIL"
                    className="w-full bg-transparent text-xl uppercase tracking-[-0.02em] text-white outline-none placeholder:text-white/15"
                  />

                </div>

                {/* SUBJECT */}

                <div className="group border-b border-white/15 pb-4">

                  <label className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-white/35">
                    03 / Subject
                  </label>

                  <select
                    name="subject"
                    defaultValue=""
                    required
                    className="w-full bg-transparent text-xl uppercase tracking-[-0.02em] text-white outline-none"
                  >
                    <option
                      value=""
                      disabled
                      className="bg-[#171817]"
                    >
                      SELECT
                    </option>

                    <option
                      value="general"
                      className="bg-[#171817]"
                    >
                      General enquiry
                    </option>

                    <option
                      value="order"
                      className="bg-[#171817]"
                    >
                      Order enquiry
                    </option>

                    <option
                      value="press"
                      className="bg-[#171817]"
                    >
                      Press
                    </option>

                    <option
                      value="collaboration"
                      className="bg-[#171817]"
                    >
                      Collaboration
                    </option>
                  </select>

                </div>

                {/* MESSAGE */}

                <div className="group border-b border-white/15 pb-4">

                  <label className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-white/35">
                    04 / Message
                  </label>

                  <textarea
                    name="message"
                    required
                    rows="5"
                    placeholder="TELL US HOW WE CAN HELP"
                    className="w-full resize-none bg-transparent text-xl uppercase tracking-[-0.02em] text-white outline-none placeholder:text-white/15"
                  />

                </div>

                {/* SUBMIT */}

                <div className="flex justify-end pt-4">

                  <button
                    type="submit"
                    className="group flex items-center gap-8 border border-white/25 px-8 py-5 text-[9px] uppercase tracking-[0.3em] transition-all duration-500 hover:border-[#d7e85b] hover:bg-[#d7e85b] hover:text-[#171817]"
                  >

                    <span>
                      Send enquiry
                    </span>

                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>

                  </button>

                </div>

              </form>
            )}

          </motion.div>

        </div>

        {/* BACK */}

        <div className="border-t border-white/15 pt-8">

          <Link
            to="/"
            className="group inline-flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-white/60"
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

export default Contact