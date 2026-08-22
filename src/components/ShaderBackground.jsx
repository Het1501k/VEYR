import React, { useEffect, useRef } from 'react'

const ShaderBackground = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl =
      canvas.getContext('webgl', {
        antialias: false,
        alpha: true,
      }) ||
      canvas.getContext('experimental-webgl')

    if (!gl) return

    const vertexShaderSource = `
      attribute vec2 a_position;

      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `

    const fragmentShaderSource = `
      precision mediump float;

      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      void main() {

        vec2 uv = gl_FragCoord.xy / u_resolution.xy;

        float aspect = u_resolution.x / u_resolution.y;

        vec2 centered = uv - 0.5;
        centered.x *= aspect;

        vec2 mouse = u_mouse / u_resolution.xy;
        mouse.y = 1.0 - mouse.y;

        float wave1 =
          sin(centered.x * 5.0 + u_time * 0.35);

        float wave2 =
          cos(centered.y * 6.0 - u_time * 0.25);

        float wave =
          (wave1 + wave2) * 0.5;

        float mouseDistance =
          distance(uv, mouse);

        float mouseGlow =
          1.0 - smoothstep(
            0.0,
            0.45,
            mouseDistance
          );

        float value =
          0.025 +
          wave * 0.008 +
          mouseGlow * 0.015;

        vec3 color =
          vec3(value);

        gl_FragColor =
          vec4(color, 1.0);
      }
    `

    const compileShader = (type, source) => {
      const shader = gl.createShader(type)

      if (!shader) return null

      gl.shaderSource(shader, source)
      gl.compileShader(shader)

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(
          'Shader compilation error:',
          gl.getShaderInfoLog(shader)
        )

        gl.deleteShader(shader)
        return null
      }

      return shader
    }

    const vertexShader = compileShader(
      gl.VERTEX_SHADER,
      vertexShaderSource
    )

    const fragmentShader = compileShader(
      gl.FRAGMENT_SHADER,
      fragmentShaderSource
    )

    if (!vertexShader || !fragmentShader) {
      return
    }

    const program = gl.createProgram()

    if (!program) return

    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragmentShader)
    gl.linkProgram(program)

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(
        'Program linking error:',
        gl.getProgramInfoLog(program)
      )

      gl.deleteProgram(program)
      gl.deleteShader(vertexShader)
      gl.deleteShader(fragmentShader)

      return
    }

    gl.useProgram(program)

    const buffer = gl.createBuffer()

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)

    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
         1,  1,
      ]),
      gl.STATIC_DRAW
    )

    const positionLocation =
      gl.getAttribLocation(
        program,
        'a_position'
      )

    gl.enableVertexAttribArray(positionLocation)

    gl.vertexAttribPointer(
      positionLocation,
      2,
      gl.FLOAT,
      false,
      0,
      0
    )

    const timeLocation =
      gl.getUniformLocation(
        program,
        'u_time'
      )

    const resolutionLocation =
      gl.getUniformLocation(
        program,
        'u_resolution'
      )

    const mouseLocation =
      gl.getUniformLocation(
        program,
        'u_mouse'
      )

    let mouseX = 0
    let mouseY = 0

    const resize = () => {
      const rect =
        canvas.getBoundingClientRect()

      const width =
        Math.max(1, Math.floor(rect.width))

      const height =
        Math.max(1, Math.floor(rect.height))

      const pixelRatio =
        Math.min(window.devicePixelRatio || 1, 2)

      const realWidth =
        Math.floor(width * pixelRatio)

      const realHeight =
        Math.floor(height * pixelRatio)

      if (
        canvas.width !== realWidth ||
        canvas.height !== realHeight
      ) {
        canvas.width = realWidth
        canvas.height = realHeight
      }

      gl.viewport(
        0,
        0,
        canvas.width,
        canvas.height
      )

      mouseX = canvas.width * 0.5
      mouseY = canvas.height * 0.5
    }

    const onMouseMove = (event) => {
      const rect =
        canvas.getBoundingClientRect()

      if (!rect.width || !rect.height) return

      mouseX =
        ((event.clientX - rect.left) /
          rect.width) *
        canvas.width

      mouseY =
        ((rect.bottom - event.clientY) /
          rect.height) *
        canvas.height
    }

    window.addEventListener(
      'mousemove',
      onMouseMove
    )

    const resizeObserver =
      new ResizeObserver(resize)

    resizeObserver.observe(canvas)

    resize()

    let animationFrame

    const render = (time) => {
      // IMPORTANT:
      // Re-bind the program before updating uniforms.
      gl.useProgram(program)

      gl.bindBuffer(
        gl.ARRAY_BUFFER,
        buffer
      )

      gl.viewport(
        0,
        0,
        canvas.width,
        canvas.height
      )

      if (timeLocation) {
        gl.uniform1f(
          timeLocation,
          time * 0.001
        )
      }

      if (resolutionLocation) {
        gl.uniform2f(
          resolutionLocation,
          canvas.width,
          canvas.height
        )
      }

      if (mouseLocation) {
        gl.uniform2f(
          mouseLocation,
          mouseX,
          mouseY
        )
      }

      gl.drawArrays(
        gl.TRIANGLE_STRIP,
        0,
        4
      )

      animationFrame =
        requestAnimationFrame(render)
    }

    animationFrame =
      requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationFrame)

      window.removeEventListener(
        'mousemove',
        onMouseMove
      )

      resizeObserver.disconnect()

      gl.useProgram(null)

      gl.deleteBuffer(buffer)

      gl.deleteProgram(program)

      gl.deleteShader(vertexShader)
      gl.deleteShader(fragmentShader)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full"
      style={{
        minHeight: '200px',
      }}
    />
  )
}

export default ShaderBackground