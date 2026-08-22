import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const Cursor = () => {
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const springX = useSpring(mouseX, {
    stiffness: 500,
    damping: 35,
    mass: 0.5,
  })

  const springY = useSpring(mouseY, {
    stiffness: 500,
    damping: 35,
    mass: 0.5,
  })

  useEffect(() => {
    const moveCursor = (event) => {
      mouseX.set(event.clientX)
      mouseY.set(event.clientY)
      setVisible(true)
    }

    const handleMouseOver = (event) => {
      const target = event.target.closest(
        'a, button, input, textarea, select, [data-cursor]'
      )

      setHovering(Boolean(target))
    }

    const handleMouseLeave = () => {
      setVisible(false)
    }

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [mouseX, mouseY])

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[99999] hidden md:block"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
      }}
      transition={{
        opacity: {
          duration: 0.2,
        },
      }}
    >
      {/* Outer ring */}
      <motion.div
        className="flex items-center justify-center rounded-full border border-[#e9e5dc]"
        animate={{
          width: hovering ? 64 : 22,
          height: hovering ? 64 : 22,
          backgroundColor: hovering
            ? 'rgba(215, 232, 91, 0.95)'
            : 'rgba(23, 24, 23, 0)',
          borderColor: hovering
            ? 'rgba(215, 232, 91, 1)'
            : 'rgba(233, 229, 220, 0.8)',
        }}
        transition={{
          duration: 0.35,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {/* Center dot */}
        <motion.span
          className="block rounded-full bg-[#e9e5dc]"
          animate={{
            width: hovering ? 5 : 3,
            height: hovering ? 5 : 3,
            backgroundColor: hovering ? '#171817' : '#e9e5dc',
          }}
          transition={{ duration: 0.25 }}
        />

        {/* Hover text */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{
            opacity: hovering ? 1 : 0,
          }}
          className="absolute text-[7px] font-medium uppercase tracking-[0.2em] text-[#171817]"
        >
          View
        </motion.span>
      </motion.div>
    </motion.div>
  )
}

export default Cursor