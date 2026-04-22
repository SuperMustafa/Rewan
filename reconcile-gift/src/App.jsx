import React, { useState, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float, Text, Html, OrbitControls } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'

// Component لتمثيل الكوكب (الذكرى)
const Planet = ({ position, color, text, img, onClick }) => {
  const meshRef = useRef()
  
  // حركة دوران بسيطة للكوكب
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    meshRef.current.position.y = position[1] + Math.sin(t + position[0]) * 0.2
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} position={position} onClick={onClick} castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={0.5} 
          roughness={0.2}
        />
        <Html distanceFactor={10}>
          <div className="text-white text-xs font-mono bg-black/50 px-2 py-1 rounded whitespace-nowrap pointer-events-none">
            {text}
          </div>
        </Html>
      </mesh>
    </Float>
  )
}

const App = () => {
  const [password, setPassword] = useState('')
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [selectedMemory, setSelectedMemory] = useState(null)

  const memories = [
    { id: 1, position: [-4, 2, -2], color: '#ff2d55', title: 'The First Spark', description: 'Everything started with a simple hello that changed my world.', img: '/images/IMG_2846.JPG' },
    { id: 2, position: [4, -1, -3], color: '#af52de', title: 'Pure Magic', description: 'The way you laugh makes the stars look dim.', img: '/images/IMG_2952.JPG' },
    { id: 3, position: [-2, -3, 2], color: '#5856d6', title: 'Eternal Connection', description: 'You are the gravity that keeps me grounded.', img: '/images/IMG_2918.JPG' },
    { id: 4, position: [5, 3, 2], color: '#ff9f0a', title: 'I Am Sorry', description: 'No matter how far we drift, my heart always finds its way back to you.', img: '/images/IMG-20251020-WA0022.jpg' },
  ]

  if (!isAuthorized) {
    return (
      <div className="h-screen bg-[#020202] flex flex-col items-center justify-center text-white font-mono">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 text-center px-4">
          <h1 className="text-4xl font-bold tracking-[0.2em] text-blue-500">SYSTEM_ACCESS</h1>
          <p className="text-gray-500">ENTER PASSCODE TO INITIALIZE THE GALAXY</p>
          <input 
            type="password" 
            className="bg-transparent border border-blue-900 p-4 w-64 text-center text-2xl outline-none focus:border-blue-400 transition-all"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && password === '2504' && setIsAuthorized(true)}
          />
          <div className="text-[10px] text-gray-700 uppercase tracking-widest">Awaiting authentication...</div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="h-screen bg-[#020202] relative">
      {/* مشهد الـ 3D */}
      <Canvas shadows camera={{ position: [0, 0, 10], fov: 50 }}>
        <color attach="background" args={['#020202']} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#4444ff" />
        
        {/* الثقب الأسود في المركز (بيمثل قلب المجرة) */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshBasicMaterial color="black" />
          <Html center>
            <div className="w-32 h-32 rounded-full shadow-[0_0_60px_#1e3a8a] animate-pulse border border-blue-900/30" />
          </Html>
        </mesh>

        {memories.map((m) => (
          <Planet 
            key={m.id} 
            {...m} 
            text={m.title} 
            onClick={() => setSelectedMemory(m)} 
          />
        ))}

        <OrbitControls enablePan={false} minDistance={5} maxDistance={20} />
      </Canvas>

      {/* واجهة عرض الذكرى (Overlay) */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="absolute top-0 right-0 w-full md:w-96 h-full bg-black/80 backdrop-blur-xl border-l border-blue-900/30 p-8 flex flex-col justify-center text-white z-50"
          >
            <button onClick={() => setSelectedMemory(null)} className="absolute top-8 left-8 text-blue-500 font-mono text-sm uppercase">Close_x</button>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tighter text-blue-400 font-mono uppercase">{selectedMemory.title}</h2>
              <div className="w-full h-64 rounded-lg overflow-hidden border border-gray-800">
                <img src={selectedMemory.img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" alt="" />
              </div>
              <p className="text-gray-400 font-light leading-relaxed font-mono">
                {selectedMemory.description}
              </p>
            </div>
            
            {selectedMemory.id === 4 && (
              <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="mt-12 p-6 border border-pink-900/50 bg-pink-900/10">
                <p className="text-pink-500 font-bold text-sm mb-2 font-mono uppercase tracking-[0.3em]">Final Message:</p>
                <p className="text-lg italic font-serif">"Rewan, you are the gravity in my chaos. Can we restart our orbit?"</p>
                <button 
                  onClick={() => alert('RE-ORBIT INITIALIZED ❤️')}
                  className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-500 transition-colors uppercase font-mono tracking-widest text-xs"
                >
                  Confirm Forgiveness
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-10 left-10 text-[10px] text-gray-600 font-mono tracking-[0.5em] pointer-events-none uppercase">
        Navigation: Orbit (Left Click) | Zoom (Scroll) | Select (Click Planet)
      </div>
    </div>
  )
}

export default App