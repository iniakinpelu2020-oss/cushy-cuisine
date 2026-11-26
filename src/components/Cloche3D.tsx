import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Lightweight Three.js cloche on a plate. Procedural geometry only (no models or
 * textures), a capped pixel ratio, and a static emblem fallback when WebGL is
 * unavailable.
 */
export default function Cloche3D() {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
      if (!renderer.getContext()) throw new Error('no-webgl')
    } catch {
      setFailed(true)
      return
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(0, 2.1, 7.4)
    camera.lookAt(0, 0.55, 0)

    const group = new THREE.Group()
    scene.add(group)

    const disposables: Array<{ dispose: () => void }> = []
    const track = <T extends { dispose: () => void }>(item: T) => {
      disposables.push(item)
      return item
    }

    const porcelain = new THREE.MeshPhysicalMaterial({
      color: 0xfff6ea,
      roughness: 0.3,
      metalness: 0.05,
      clearcoat: 0.8,
      clearcoatRoughness: 0.25,
    })
    const copper = new THREE.MeshPhysicalMaterial({
      color: 0xe2571c,
      roughness: 0.28,
      metalness: 0.35,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
      emissive: 0x3c1204,
      emissiveIntensity: 0.35,
    })
    const knobMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffc078,
      roughness: 0.22,
      metalness: 0.5,
      clearcoat: 0.9,
    })

    const plateGeo = track(new THREE.CylinderGeometry(2.16, 2.0, 0.16, 96))
    const plate = new THREE.Mesh(plateGeo, porcelain)
    plate.position.y = -0.1
    group.add(plate)

    const lipGeo = track(new THREE.TorusGeometry(2.12, 0.075, 18, 96))
    const lip = new THREE.Mesh(lipGeo, porcelain)
    lip.rotation.x = Math.PI / 2
    lip.position.y = 0.02
    group.add(lip)

    const domeGeo = track(new THREE.SphereGeometry(1.92, 80, 42, 0, Math.PI * 2, 0, Math.PI / 2))
    const dome = new THREE.Mesh(domeGeo, copper)
    dome.scale.y = 0.8
    dome.position.y = 0.08
    group.add(dome)

    const rimGeo = track(new THREE.TorusGeometry(1.9, 0.055, 14, 96))
    const domeRim = new THREE.Mesh(rimGeo, knobMaterial)
    domeRim.rotation.x = Math.PI / 2
    domeRim.position.y = 0.085
    group.add(domeRim)

    const stemGeo = track(new THREE.CylinderGeometry(0.075, 0.11, 0.16, 24))
    const stem = new THREE.Mesh(stemGeo, knobMaterial)
    stem.position.y = 1.65
    group.add(stem)

    const knobGeo = track(new THREE.SphereGeometry(0.19, 32, 24))
    const knob = new THREE.Mesh(knobGeo, knobMaterial)
    knob.position.y = 1.82
    group.add(knob)

    // Soft contact shadow drawn into a canvas texture.
    const shadowCanvas = document.createElement('canvas')
    shadowCanvas.width = shadowCanvas.height = 256
    const ctx = shadowCanvas.getContext('2d')
    if (ctx) {
      const gradient = ctx.createRadialGradient(128, 128, 8, 128, 128, 126)
      gradient.addColorStop(0, 'rgba(72,32,10,0.42)')
      gradient.addColorStop(0.6, 'rgba(72,32,10,0.16)')
      gradient.addColorStop(1, 'rgba(72,32,10,0)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 256, 256)
    }
    const shadowTexture = track(new THREE.CanvasTexture(shadowCanvas))
    const shadowGeo = track(new THREE.PlaneGeometry(5.4, 5.4))
    const shadow = new THREE.Mesh(
      shadowGeo,
      new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }),
    )
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = -0.2
    group.add(shadow)

    scene.add(new THREE.HemisphereLight(0xffeedd, 0x3a2114, 1.1))

    const key = new THREE.DirectionalLight(0xffe2bd, 2.6)
    key.position.set(3.2, 5.4, 4.2)
    scene.add(key)

    const rim = new THREE.DirectionalLight(0xff9a4d, 2.2)
    rim.position.set(-4.4, 2.6, -3.2)
    scene.add(rim)

    const fill = new THREE.PointLight(0xffd6a5, 18, 14, 2)
    fill.position.set(-1.6, 1.2, 4.4)
    scene.add(fill)

    const pointer = { x: 0, y: 0 }
    const smooth = { x: 0, y: 0 }
    let scrollTilt = 0

    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }
    const onPointerLeave = () => {
      pointer.x = 0
      pointer.y = 0
    }
    const onScroll = () => {
      const rect = host.getBoundingClientRect()
      scrollTilt = Math.max(-1, Math.min(1, (rect.top - 80) / window.innerHeight))
    }

    host.addEventListener('pointermove', onPointerMove)
    host.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    let visible = true
    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver((entries) => {
            visible = entries[0]?.isIntersecting ?? true
          })
        : null
    observer?.observe(host)

    const resize = () => {
      const width = host.clientWidth || 320
      const height = host.clientHeight || 320
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)

    let frame = 0
    let elapsed = 0
    let last = performance.now()
    const animate = (now: number) => {
      frame = requestAnimationFrame(animate)
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!visible) return
      elapsed += delta

      smooth.x += (pointer.x - smooth.x) * 0.06
      smooth.y += (pointer.y - smooth.y) * 0.06

      const spin = prefersReduced ? 0.55 : 0.55 + elapsed * 0.22
      group.rotation.y = spin + smooth.x * 0.45
      group.rotation.x = -0.04 + smooth.y * 0.1 + scrollTilt * 0.18
      group.position.y = prefersReduced ? 0 : Math.sin(elapsed * 0.9) * 0.06
      knob.rotation.y = elapsed * 0.6

      renderer.render(scene, camera)
    }
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      resizeObserver.disconnect()
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
      disposables.forEach((item) => item.dispose())
      porcelain.dispose()
      copper.dispose()
      knobMaterial.dispose()
      shadowTexture.dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement)
    }
  }, [])

  if (failed) {
    return (
      <div className="cloche-fallback" role="img" aria-label="Steaming serving cloche illustration">
        <svg viewBox="0 0 320 260" aria-hidden="true">
          <ellipse cx="160" cy="214" rx="118" ry="18" fill="rgba(72,32,10,.12)" />
          <ellipse cx="160" cy="196" rx="112" ry="22" fill="#FFF6EA" stroke="#EADFD2" />
          <path d="M48 188a112 78 0 0 1 224 0Z" fill="url(#clocheGrad)" />
          <circle cx="160" cy="96" r="13" fill="#FFC078" />
          <rect x="152" y="96" width="16" height="12" rx="4" fill="#FFC078" />
          <defs>
            <linearGradient id="clocheGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F97316" />
              <stop offset="0.55" stopColor="#EA580C" />
              <stop offset="1" stopColor="#9A3412" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }

  return <div className="cloche" ref={hostRef} aria-hidden="true" />
}
