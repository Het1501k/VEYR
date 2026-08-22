import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

const ThreeScene = () => {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Sneaker Group
    const sneakerGroup = new THREE.Group()

    // Sole
    const soleGeom = new THREE.BoxGeometry(4, 0.8, 1.5)
    const soleMat = new THREE.MeshPhongMaterial({ color: 0x222222 })
    const sole = new THREE.Mesh(soleGeom, soleMat)
    sole.position.y = -0.4
    sneakerGroup.add(sole)

    // Body
    const bodyGeom = new THREE.BoxGeometry(3.5, 1.2, 1.3)
    const bodyMat = new THREE.MeshPhongMaterial({ color: 0x111111 })
    const body = new THREE.Mesh(bodyGeom, bodyMat)
    body.position.y = 0.4
    body.position.x = -0.2
    sneakerGroup.add(body)

    // Heel
    const heelGeom = new THREE.CylinderGeometry(0.6, 0.6, 1.3, 32)
    const heelMat = new THREE.MeshPhongMaterial({ color: 0x333333 })
    const heel = new THREE.Mesh(heelGeom, heelMat)
    heel.rotation.x = Math.PI / 2
    heel.position.set(-1.8, 0.4, 0)
    sneakerGroup.add(heel)

    scene.add(sneakerGroup)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const spotLight = new THREE.SpotLight(0xffffff, 1)
    spotLight.position.set(5, 10, 5)
    scene.add(spotLight)

    camera.position.z = 6

    let isDragging = false
    let previousMouseX = 0

    const onMouseDown = (e) => { isDragging = true }
    const onMouseUp = () => { isDragging = false }
    const onMouseMove = (e) => {
      if (isDragging) {
        const deltaX = e.clientX - previousMouseX
        sneakerGroup.rotation.y += deltaX * 0.01
      }
      previousMouseX = e.clientX
    }

    container.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    window.addEventListener('mousemove', onMouseMove)

    const animate = () => {
      requestAnimationFrame(animate)
      if (!isDragging) {
        sneakerGroup.rotation.y += 0.005
      }
      renderer.render(scene, camera)
    }
    animate()

    const resize = () => {
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', resize)

    return () => {
      container.removeChild(renderer.domElement)
      container.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full" />
}

export default ThreeScene