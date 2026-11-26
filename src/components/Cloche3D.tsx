import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Interactive Three.js cloche on a plate. Drag right to open the dome lid,
 * drag left to close it. Procedural geometry only (no models or textures), a
 * capped pixel ratio, and a static 2D fallback when WebGL is unavailable.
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
    renderer.domElement.style.touchAction = 'pan-y'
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

    // --- materials ---------------------------------------------------------
    const porcelain = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xfff6ea,
        roughness: 0.3,
        metalness: 0.05,
        clearcoat: 0.8,
        clearcoatRoughness: 0.25,
      }),
    )
    const copper = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xe2571c,
        roughness: 0.28,
        metalness: 0.35,
        clearcoat: 0.7,
        clearcoatRoughness: 0.2,
        emissive: 0x3c1204,
        emissiveIntensity: 0.35,
        side: THREE.DoubleSide,
      }),
    )
    const knobMaterial = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffc078,
        roughness: 0.22,
        metalness: 0.5,
        clearcoat: 0.9,
      }),
    )

    // --- plate -------------------------------------------------------------
    const plateGeo = track(new THREE.CylinderGeometry(2.16, 2.0, 0.16, 96))
    const plate = new THREE.Mesh(plateGeo, porcelain)
    plate.position.y = -0.1
    group.add(plate)

    const lipGeo = track(new THREE.TorusGeometry(2.12, 0.075, 18, 96))
    const lip = new THREE.Mesh(lipGeo, porcelain)
    lip.rotation.x = Math.PI / 2
    lip.position.y = 0.02
    group.add(lip)

    // Inner plate well — subtle recess so food sits naturally.
    const wellGeo = track(new THREE.CylinderGeometry(1.78, 1.78, 0.04, 80))
    const wellMat = track(new THREE.MeshStandardMaterial({ color: 0xfff0de, roughness: 0.45, metalness: 0.02 }))
    const well = new THREE.Mesh(wellGeo, wellMat)
    well.position.y = -0.01
    group.add(well)

    // --- food (sits on the plate, revealed when lid opens) -----------------
    const food = new THREE.Group()
    food.position.y = 0.01
    group.add(food)

    const jollofMat = track(new THREE.MeshStandardMaterial({ color: 0xc94a14, roughness: 0.82, metalness: 0.03 }))
    const jollofDeepMat = track(new THREE.MeshStandardMaterial({ color: 0xa83a0e, roughness: 0.88, metalness: 0.02 }))
    const jollofHighlightMat = track(
      new THREE.MeshStandardMaterial({ color: 0xe06a1c, roughness: 0.78, metalness: 0.04 }),
    )

    // Rice mound: overlapping low-poly spheres for a lumpy, appetizing pile.
    const riceBlobs: Array<[number, number, number, number, number, number, THREE.Material]> = [
      [0, 0.28, 0, 1.18, 0.52, 1.08, jollofMat],
      [0.28, 0.24, 0.18, 0.78, 0.42, 0.72, jollofDeepMat],
      [-0.32, 0.22, -0.12, 0.74, 0.4, 0.7, jollofMat],
      [0.05, 0.36, -0.22, 0.66, 0.36, 0.62, jollofHighlightMat],
      [-0.18, 0.34, 0.26, 0.58, 0.32, 0.56, jollofDeepMat],
      [0.42, 0.18, -0.22, 0.52, 0.28, 0.5, jollofMat],
      [-0.48, 0.16, 0.18, 0.46, 0.24, 0.44, jollofHighlightMat],
    ]
    riceBlobs.forEach(([x, y, z, sx, sy, sz, mat]) => {
      const geo = track(new THREE.SphereGeometry(1, 18, 14))
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(x, y, z)
      mesh.scale.set(sx, sy, sz)
      food.add(mesh)
    })

    // Golden plantain slices.
    const plantainMat = track(
      new THREE.MeshStandardMaterial({ color: 0xf0b429, roughness: 0.55, metalness: 0.06, emissive: 0x5a3200, emissiveIntensity: 0.08 }),
    )
    const plantainEdgeMat = track(new THREE.MeshStandardMaterial({ color: 0xc8871c, roughness: 0.6, metalness: 0.04 }))
    const plantainGeo = track(new THREE.CylinderGeometry(0.26, 0.24, 0.07, 20))
    const plantainPlacements: Array<[number, number, number, number, number, number]> = [
      [0.92, 0.1, 0.42, 0.35, 0.9, 0.2],
      [1.08, 0.11, 0.08, 0.15, 0.4, -0.25],
      [0.82, 0.09, -0.3, -0.2, 1.2, 0.35],
    ]
    plantainPlacements.forEach(([x, y, z, rx, ry, rz], i) => {
      const m = new THREE.Mesh(plantainGeo, i === 1 ? plantainEdgeMat : plantainMat)
      m.position.set(x, y, z)
      m.rotation.set(rx, ry, rz)
      m.scale.set(1, 1, 1.45)
      food.add(m)
    })

    // Protein piece (grilled chicken-style chunk).
    const proteinMat = track(new THREE.MeshStandardMaterial({ color: 0x7a3410, roughness: 0.72, metalness: 0.04 }))
    const proteinGlossMat = track(new THREE.MeshStandardMaterial({ color: 0x9a4420, roughness: 0.5, metalness: 0.06 }))
    const proteinGeo = track(new THREE.SphereGeometry(0.34, 16, 12))
    const protein = new THREE.Mesh(proteinGeo, proteinMat)
    protein.position.set(-0.88, 0.16, 0.35)
    protein.scale.set(1.15, 0.72, 0.95)
    food.add(protein)
    const protein2 = new THREE.Mesh(track(new THREE.SphereGeometry(0.22, 14, 10)), proteinGlossMat)
    protein2.position.set(-0.72, 0.2, 0.12)
    protein2.scale.set(1.1, 0.65, 0.9)
    food.add(protein2)

    // Small garnish / pepper accent.
    const garnishMat = track(new THREE.MeshStandardMaterial({ color: 0x4a7a2a, roughness: 0.8, metalness: 0.02 }))
    const garnishGeo = track(new THREE.SphereGeometry(0.09, 10, 8))
    ;[
      [-0.15, 0.56, 0.08],
      [0.1, 0.58, -0.05],
      [0.0, 0.52, 0.18],
    ].forEach(([x, y, z]) => {
      const g = new THREE.Mesh(garnishGeo, garnishMat)
      g.position.set(x, y, z)
      g.scale.set(1.2, 0.7, 1)
      food.add(g)
    })

    // Steam wisps — subtle rising translucent planes.
    const steamMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xfff7ef,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    )
    const steamGeo = track(new THREE.PlaneGeometry(0.32, 0.5))
    const steamWisps: Array<{ mesh: THREE.Mesh; phase: number; speed: number; x: number; z: number }> = []
    ;[
      [-0.15, 0.05, 0.0],
      [0.18, -0.08, 1.3],
      [0.0, 0.2, 2.4],
    ].forEach(([x, z, phase]) => {
      const m = new THREE.Mesh(steamGeo, steamMat.clone())
      m.position.set(x, 0.75, z)
      m.renderOrder = 10
      food.add(m)
      steamWisps.push({ mesh: m, phase, speed: 0.55 + Math.random() * 0.2, x, z })
      disposables.push(m.material as THREE.Material)
    })

    // --- lid (pivots open around the right rim) ----------------------------
    const lidPivot = new THREE.Group()
    lidPivot.position.set(1.85, 0.08, 0)
    group.add(lidPivot)

    // Build lid meshes in world coords then rebase relative to pivot.
    const toPivot = (obj: THREE.Object3D) => {
      obj.position.x -= lidPivot.position.x
      obj.position.y -= lidPivot.position.y
      obj.position.z -= lidPivot.position.z
      lidPivot.add(obj)
    }

    const domeGeo = track(new THREE.SphereGeometry(1.92, 80, 42, 0, Math.PI * 2, 0, Math.PI / 2))
    const dome = new THREE.Mesh(domeGeo, copper)
    dome.scale.y = 0.8
    dome.position.y = 0.08
    toPivot(dome)

    const rimGeo = track(new THREE.TorusGeometry(1.9, 0.055, 14, 96))
    const domeRim = new THREE.Mesh(rimGeo, knobMaterial)
    domeRim.rotation.x = Math.PI / 2
    domeRim.position.y = 0.085
    toPivot(domeRim)

    const stemGeo = track(new THREE.CylinderGeometry(0.075, 0.11, 0.16, 24))
    const stem = new THREE.Mesh(stemGeo, knobMaterial)
    stem.position.y = 1.65
    toPivot(stem)

    const knobGeo = track(new THREE.SphereGeometry(0.19, 32, 24))
    const knob = new THREE.Mesh(knobGeo, knobMaterial)
    knob.position.y = 1.82
    toPivot(knob)

    // --- contact shadow ----------------------------------------------------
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
    const shadowMat = track(new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }))
    const shadow = new THREE.Mesh(shadowGeo, shadowMat)
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = -0.2
    group.add(shadow)

    // --- lights ------------------------------------------------------------
    scene.add(new THREE.HemisphereLight(0xffeedd, 0x3a2114, 1.1))

    const key = new THREE.DirectionalLight(0xffe2bd, 2.6)
    key.position.set(3.2, 5.4, 4.2)
    scene.add(key)

    const rimLight = new THREE.DirectionalLight(0xff9a4d, 2.2)
    rimLight.position.set(-4.4, 2.6, -3.2)
    scene.add(rimLight)

    const fill = new THREE.PointLight(0xffd6a5, 18, 14, 2)
    fill.position.set(-1.6, 1.2, 4.4)
    scene.add(fill)

    const warmBounce = new THREE.PointLight(0xffb067, 8, 8, 2)
    warmBounce.position.set(0.6, 0.2, 1.2)
    scene.add(warmBounce)

    // --- interaction state -------------------------------------------------
    let openTarget = 0 // 0 closed, 1 fully open
    let openSmoothed = 0
    let openVelocity = 0

    const MAX_OPEN = 1.85 // radians, ~106 degrees

    const drag = {
      active: false,
      pointerId: -1,
      startX: 0,
      startY: 0,
      startOpen: 0,
      locked: false as false | 'horizontal' | 'vertical',
    }

    const getDragRange = () => Math.max(180, host.clientWidth * 0.72)

    const setDraggingCursor = (dragging: boolean) => {
      host.style.cursor = dragging ? 'grabbing' : 'grab'
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      drag.active = true
      drag.pointerId = event.pointerId
      drag.startX = event.clientX
      drag.startY = event.clientY
      drag.startOpen = openTarget
      drag.locked = false
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.pointerId) return
      const dx = event.clientX - drag.startX
      const dy = event.clientY - drag.startY

      if (!drag.locked) {
        const adx = Math.abs(dx)
        const ady = Math.abs(dy)
        if (adx < 6 && ady < 6) return
        if (adx > ady * 1.1) {
          drag.locked = 'horizontal'
          host.setPointerCapture(event.pointerId)
          setDraggingCursor(true)
        } else {
          drag.locked = 'vertical'
          drag.active = false
          return
        }
      }

      if (drag.locked !== 'horizontal') return
      event.preventDefault()

      const range = getDragRange()
      openTarget = THREE.MathUtils.clamp(drag.startOpen + dx / range, 0, 1)
    }

    const endDrag = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.pointerId) return
      if (drag.locked === 'horizontal') {
        try {
          host.releasePointerCapture(event.pointerId)
        } catch {
          /* already released */
        }
      }
      drag.active = false
      drag.locked = false
      setDraggingCursor(false)
    }

    host.addEventListener('pointerdown', onPointerDown)
    host.addEventListener('pointermove', onPointerMove)
    host.addEventListener('pointerup', endDrag)
    host.addEventListener('pointercancel', endDrag)

    // --- layout / visibility -----------------------------------------------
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

    // --- render loop -------------------------------------------------------
    let frame = 0
    let elapsed = 0
    let last = performance.now()

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate)
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!visible) return
      elapsed += delta

      // Damped spring toward target open amount.
      const spring = 170
      const damping = 26
      const displacement = openSmoothed - openTarget
      openVelocity += (-spring * displacement - damping * openVelocity) * delta
      openSmoothed += openVelocity * delta
      if (openSmoothed < 0) {
        openSmoothed = 0
        if (openVelocity < 0) openVelocity = 0
      }
      if (openSmoothed > 1) {
        openSmoothed = 1
        if (openVelocity > 0) openVelocity = 0
      }
      // Snap very small residual motion to rest.
      if (Math.abs(openSmoothed - openTarget) < 0.0005 && Math.abs(openVelocity) < 0.0005) {
        openSmoothed = openTarget
        openVelocity = 0
      }

      lidPivot.rotation.z = -openSmoothed * MAX_OPEN

      // Subtle idle motion: gentle sway and bob, no continuous spin so drag
      // direction stays unambiguous.
      const sway = prefersReduced ? 0 : Math.sin(elapsed * 0.45) * 0.045
      const bob = prefersReduced ? 0 : Math.sin(elapsed * 0.9) * 0.035
      group.rotation.y = 0.38 + sway
      group.rotation.x = -0.04
      group.position.y = bob

      // Steam rises more visibly when lid is open.
      const steamVisibility = THREE.MathUtils.smoothstep(openSmoothed, 0.15, 0.7)
      steamWisps.forEach((w, i) => {
        const t = elapsed * w.speed + w.phase
        const cycle = t % 2.4
        const p = cycle / 2.4
        w.mesh.position.y = 0.72 + p * 0.85
        w.mesh.position.x = w.x + Math.sin(t * 1.4 + i) * 0.06
        w.mesh.position.z = w.z + Math.cos(t * 1.1 + i * 0.7) * 0.03
        w.mesh.rotation.z = Math.sin(t * 0.8) * 0.25
        w.mesh.rotation.y = group.rotation.y * -0.3
        const fadeIn = THREE.MathUtils.smoothstep(p, 0, 0.2)
        const fadeOut = 1 - THREE.MathUtils.smoothstep(p, 0.55, 1)
        const mat = w.mesh.material as THREE.MeshBasicMaterial
        mat.opacity = fadeIn * fadeOut * 0.42 * steamVisibility
        const s = 0.7 + p * 0.85
        w.mesh.scale.set(s, s, s)
      })

      renderer.render(scene, camera)
    }
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      resizeObserver.disconnect()
      host.removeEventListener('pointerdown', onPointerDown)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerup', endDrag)
      host.removeEventListener('pointercancel', endDrag)
      disposables.forEach((item) => item.dispose())
      renderer.dispose()
      if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement)
    }
  }, [])

  if (failed) {
    return (
      <div className="cloche-fallback" role="img" aria-label="Serving cloche revealing a plated jollof rice meal">
        <svg viewBox="0 0 320 260" aria-hidden="true">
          <defs>
            <linearGradient id="clocheGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F97316" />
              <stop offset="0.55" stopColor="#EA580C" />
              <stop offset="1" stopColor="#9A3412" />
            </linearGradient>
            <linearGradient id="riceGrad" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0" stopColor="#E46A1C" />
              <stop offset="1" stopColor="#B84312" />
            </linearGradient>
            <linearGradient id="plantainGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F4C04A" />
              <stop offset="1" stopColor="#D9921A" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="214" rx="118" ry="18" fill="rgba(72,32,10,.12)" />
          <ellipse cx="160" cy="196" rx="112" ry="22" fill="#FFF6EA" stroke="#EADFD2" />
          {/* Food on plate */}
          <ellipse cx="150" cy="176" rx="56" ry="18" fill="url(#riceGrad)" />
          <ellipse cx="138" cy="170" rx="34" ry="12" fill="#D65A18" opacity=".9" />
          <ellipse cx="172" cy="172" rx="22" ry="9" fill="#CC5014" opacity=".75" />
          <ellipse cx="196" cy="180" rx="16" ry="6" fill="url(#plantainGrad)" transform="rotate(-12 196 180)" />
          <ellipse cx="206" cy="175" rx="14" ry="5.5" fill="#F0B429" transform="rotate(-18 206 175)" />
          <ellipse cx="104" cy="180" rx="14" ry="7" fill="#7A3410" transform="rotate(8 104 180)" />
          <circle cx="142" cy="162" r="4" fill="#5A8A32" opacity=".9" />
          <circle cx="152" cy="160" r="3.5" fill="#6A9838" opacity=".85" />
          {/* Steam */}
          <path d="M132 150c0-8 10-8 10-16M152 146c0-8 10-8 10-16M170 150c0-8 8-8 8-16" fill="none" stroke="rgba(255,246,234,.7)" strokeWidth="3" strokeLinecap="round" />
          {/* Lid lifted open */}
          <g transform="rotate(-52 244 188)">
            <path d="M48 188a112 78 0 0 1 224 0Z" fill="url(#clocheGrad)" />
            <circle cx="160" cy="96" r="13" fill="#FFC078" />
            <rect x="152" y="96" width="16" height="12" rx="4" fill="#FFC078" />
          </g>
        </svg>
      </div>
    )
  }

  return <div className="cloche" ref={hostRef} aria-hidden="true" />
}