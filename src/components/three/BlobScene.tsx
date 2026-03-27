import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

// ─── Simplex 3D Noise ───
const grad3 = [[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]]
const p = [151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180]
const perm = new Array(512)
for (let i = 0; i < 512; i++) perm[i] = p[i & 255]
function dot3(g: number[], x: number, y: number, z: number) { return g[0]*x+g[1]*y+g[2]*z }
function simplex3(xin: number, yin: number, zin: number): number {
  const F3=1/3,G3=1/6
  const s=(xin+yin+zin)*F3
  const i=Math.floor(xin+s),j=Math.floor(yin+s),k=Math.floor(zin+s)
  const t=(i+j+k)*G3,X0=i-t,Y0=j-t,Z0=k-t,x0=xin-X0,y0=yin-Y0,z0=zin-Z0
  let i1:number,j1:number,k1:number,i2:number,j2:number,k2:number
  if(x0>=y0){if(y0>=z0){i1=1;j1=0;k1=0;i2=1;j2=1;k2=0}else if(x0>=z0){i1=1;j1=0;k1=0;i2=1;j2=0;k2=1}else{i1=0;j1=0;k1=1;i2=1;j2=0;k2=1}}else{if(y0<z0){i1=0;j1=0;k1=1;i2=0;j2=1;k2=1}else if(x0<z0){i1=0;j1=1;k1=0;i2=0;j2=1;k2=1}else{i1=0;j1=1;k1=0;i2=1;j2=1;k2=0}}
  const x1=x0-i1+G3,y1=y0-j1+G3,z1=z0-k1+G3,x2=x0-i2+2*G3,y2=y0-j2+2*G3,z2=z0-k2+2*G3,x3=x0-1+3*G3,y3=y0-1+3*G3,z3=z0-1+3*G3
  const ii=i&255,jj=j&255,kk=k&255
  let n0=0,n1=0,n2=0,n3=0
  let t0=0.6-x0*x0-y0*y0-z0*z0;if(t0>=0){t0*=t0;n0=t0*t0*dot3(grad3[perm[ii+perm[jj+perm[kk]]]%12],x0,y0,z0)}
  let t1=0.6-x1*x1-y1*y1-z1*z1;if(t1>=0){t1*=t1;n1=t1*t1*dot3(grad3[perm[ii+i1+perm[jj+j1+perm[kk+k1]]]%12],x1,y1,z1)}
  let t2=0.6-x2*x2-y2*y2-z2*z2;if(t2>=0){t2*=t2;n2=t2*t2*dot3(grad3[perm[ii+i2+perm[jj+j2+perm[kk+k2]]]%12],x2,y2,z2)}
  let t3=0.6-x3*x3-y3*y3-z3*z3;if(t3>=0){t3*=t3;n3=t3*t3*dot3(grad3[perm[ii+1+perm[jj+1+perm[kk+1]]]%12],x3,y3,z3)}
  return 32*(n0+n1+n2+n3)
}

// ─── Custom gradient shader material ───
class BlobMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      uniforms: {
        uTime: { value: 0 },
        uColorTop: { value: new THREE.Color('#FF5500') },     // vivid orange
        uColorMid: { value: new THREE.Color('#FF2D7B') },     // hot pink
        uColorBottom: { value: new THREE.Color('#8B00FF') },   // electric purple
        uFresnelColor: { value: new THREE.Color('#00D4FF') },  // cyan fresnel
        uLightPos: { value: new THREE.Vector3(3, 4, 5) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vWorldPosition;
        varying float vDisplacement;

        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPos.xyz;
          vDisplacement = length(position) - 1.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uColorTop;
        uniform vec3 uColorMid;
        uniform vec3 uColorBottom;
        uniform vec3 uFresnelColor;
        uniform vec3 uLightPos;

        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vWorldPosition;
        varying float vDisplacement;

        void main() {
          // Gradient based on world Y position
          float gradientY = vPosition.y * 0.5 + 0.5; // 0 at bottom, 1 at top

          vec3 baseColor;
          if (gradientY > 0.5) {
            baseColor = mix(uColorMid, uColorTop, (gradientY - 0.5) * 2.0);
          } else {
            baseColor = mix(uColorBottom, uColorMid, gradientY * 2.0);
          }

          // Lighting
          vec3 lightDir = normalize(uLightPos - vWorldPosition);
          vec3 viewDir = normalize(cameraPosition - vWorldPosition);
          vec3 halfVec = normalize(lightDir + viewDir);

          float diffuse = max(dot(vNormal, lightDir), 0.0);
          float specular = pow(max(dot(vNormal, halfVec), 0.0), 64.0);

          // Fresnel for edge glow (iridescent look)
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.0);

          // Subsurface scattering approximation
          float sss = max(dot(viewDir, -lightDir + vNormal * 0.5), 0.0);
          sss = pow(sss, 3.0) * 0.3;

          // Displacement color variation
          float dispColor = vDisplacement * 4.0;
          baseColor = mix(baseColor, uColorBottom, clamp(dispColor, 0.0, 0.3));

          // Combine — punchy, saturated
          vec3 ambient = baseColor * 0.4;
          vec3 diff = baseColor * diffuse * 0.7;
          vec3 spec = vec3(1.0, 0.95, 0.9) * specular * 0.9;
          vec3 fresnelContrib = uFresnelColor * fresnel * 1.0;
          vec3 sssContrib = uColorTop * sss * 1.2;

          vec3 finalColor = ambient + diff + spec + fresnelContrib + sssContrib;

          // Rim light — vivid
          float rim = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.5);
          finalColor += mix(uColorBottom, uFresnelColor, rim) * rim * 0.3;

          // Boost saturation
          float lum = dot(finalColor, vec3(0.299, 0.587, 0.114));
          finalColor = mix(vec3(lum), finalColor, 1.4);

          // Soft clamp instead of heavy tone mapping
          finalColor = clamp(finalColor, 0.0, 1.0);

          gl_FragColor = vec4(finalColor, 0.78);
        }
      `,
      transparent: true,
    })
  }
}

// ─── Morphing Blob ───
function MorphingBlob() {
  const meshRef = useRef<THREE.Mesh>(null)
  const originalPositions = useRef<Float32Array | null>(null)
  const smoothPointer = useRef({ x: 0, y: 0 })
  const { pointer } = useThree()

  const material = useMemo(() => new BlobMaterial(), [])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const geo = meshRef.current.geometry
    const posAttr = geo.attributes.position as THREE.BufferAttribute

    if (!originalPositions.current) {
      originalPositions.current = new Float32Array(posAttr.array)
    }

    // Smooth out pointer to prevent jitter
    smoothPointer.current.x += (pointer.x - smoothPointer.current.x) * 0.05
    smoothPointer.current.y += (pointer.y - smoothPointer.current.y) * 0.05

    const time = clock.getElapsedTime() * 0.2
    const orig = originalPositions.current
    const mx = smoothPointer.current.x * 0.1
    const my = smoothPointer.current.y * 0.1

    for (let i = 0; i < posAttr.count; i++) {
      const ox = orig[i * 3]
      const oy = orig[i * 3 + 1]
      const oz = orig[i * 3 + 2]

      const noise = simplex3(ox * 0.9 + time, oy * 0.9 + time * 0.4, oz * 0.9 + time * 0.25)

      const displacement = 1 + noise * 0.18 + mx * ox * 0.12 + my * oy * 0.12

      posAttr.setXYZ(i, ox * displacement, oy * displacement, oz * displacement)
    }

    posAttr.needsUpdate = true
    geo.computeVertexNormals()

    meshRef.current.rotation.y += 0.0015
    meshRef.current.rotation.x += 0.0008

    material.uniforms.uTime.value = clock.getElapsedTime()
  })

  return (
    <mesh ref={meshRef} scale={1.6} material={material}>
      <icosahedronGeometry args={[1, 48]} />
    </mesh>
  )
}

// ─── Hex Dumbbell geometry helper ───
function createHexHeadGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape()
  const sides = 6
  const radius = 0.44
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 - Math.PI / 6
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.55,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 3,
  })
}

// ─── Hex Dumbbell (realistic like Cosco 10kg) ───
function HexDumbbell() {
  const groupRef = useRef<THREE.Group>(null)

  const hexGeo = useMemo(() => createHexHeadGeometry(), [])

  // Rubber dark heads — brighter so visible through blob
  const rubberMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2a2a2a',
    metalness: 0.15,
    roughness: 0.7,
    envMapIntensity: 1.5,
    emissive: new THREE.Color('#1a1a1a'),
    emissiveIntensity: 0.3,
  }), [])

  // Chrome bar — very reflective
  const chromeMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#ffffff',
    metalness: 0.98,
    roughness: 0.03,
    envMapIntensity: 4,
    emissive: new THREE.Color('#aaaaaa'),
    emissiveIntensity: 0.2,
  }), [])

  // Knurled grip
  const knurlMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#e0e0e0',
    metalness: 0.92,
    roughness: 0.25,
    envMapIntensity: 3,
    emissive: new THREE.Color('#888888'),
    emissiveIntensity: 0.15,
  }), [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.z = Math.sin(t * 0.35) * 0.15 + (20 * Math.PI / 180)
    groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.1
    groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.12
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.05
  })

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
      <group ref={groupRef} scale={0.85}>
        {/* Chrome bar (full length) */}
        <mesh material={chromeMat} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 2.2, 20]} />
        </mesh>

        {/* Knurled grip sections (center) */}
        {[-0.25, 0, 0.25].map((pos) => (
          <mesh key={pos} material={knurlMat} position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.065, 0.065, 0.18, 20]} />
            <primitive object={knurlMat} attach="material" />
          </mesh>
        ))}

        {/* Chrome collars */}
        {[-0.55, 0.55].map((x) => (
          <mesh key={`collar${x}`} material={chromeMat} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.08, 20]} />
          </mesh>
        ))}

        {/* Left hex head */}
        <group position={[-0.88, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={hexGeo} material={rubberMat} position={[0, 0, -0.275]} />
        </group>

        {/* Right hex head */}
        <group position={[0.88, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={hexGeo} material={rubberMat} position={[0, 0, -0.275]} />
        </group>

        {/* Inner caps where hex meets bar */}
        {[-0.6, 0.6].map((x) => (
          <mesh key={`cap${x}`} material={rubberMat} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.09, 0.06, 20]} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

// ─── Scene ───
function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} color="#f0e0ff" />
      <directionalLight position={[5, 6, 4]} intensity={2.2} color="#fff0e0" />
      <directionalLight position={[-4, -2, 6]} intensity={1.2} color="#c084fc" />
      <pointLight position={[0, 5, 2]} intensity={1.8} color="#ff6600" distance={14} />
      <pointLight position={[-3, -3, 3]} intensity={1.0} color="#8b00ff" distance={12} />
      <pointLight position={[3, -1, -2]} intensity={0.8} color="#ff2d7b" distance={10} />
      <pointLight position={[0, -4, 4]} intensity={0.5} color="#00d4ff" distance={10} />

      <MorphingBlob />
      <HexDumbbell />

      <Environment preset="studio" />

      <EffectComposer multisampling={0}>
        <Bloom
          luminanceThreshold={0.55}
          luminanceSmoothing={0.9}
          intensity={0.5}
          mipmapBlur
        />
      </EffectComposer>
    </>
  )
}

// ─── Exported Canvas ───
export default function BlobScene({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 0, 6], fov: 42 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ background: 'transparent' }}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  )
}
