// components/3DModelViewer.tsx
'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { Suspense, useEffect } from 'react';
import * as THREE from 'three';

function Model() {
  const { scene, materials } = useGLTF('/StartupCOPY.glb');
  
  // Color specific anatomical organs by material name
  useEffect(() => {
    // Debug: Log all available materials
    console.log('Available materials:', Object.keys(materials));
    
    // Heart - Red
    if (materials.Heart || materials.heart) {
      const heartMaterial = materials.Heart || materials.heart;
      (heartMaterial as THREE.MeshStandardMaterial).color.set('#dc143c'); // Crimson red
    }
    
    // Liver - Brown
    if (materials.Liver || materials.liver) {
      const liverMaterial = materials.Liver || materials.liver;
      (liverMaterial as THREE.MeshStandardMaterial).color.set('#8B4513'); // Saddle brown
    }
    
    // Lungs - Pink
    if (materials.Lungs || materials.lungs) {
      const lungsMaterial = materials.Lungs || materials.lungs;
      (lungsMaterial as THREE.MeshStandardMaterial).color.set('#ffb6c1'); // Light pink
    }
    
    // Brain - Gray/Pink
    if (materials.Brain || materials.brain) {
      const brainMaterial = materials.Brain || materials.brain;
      (brainMaterial as THREE.MeshStandardMaterial).color.set('#f4a460'); // Sandy brown
    }
    
    // Kidneys - Dark red
    if (materials.Kidneys || materials.kidneys || materials.Kidney || materials.kidney) {
      const kidneyMaterial = materials.Kidneys || materials.kidneys || materials.Kidney || materials.kidney;
      (kidneyMaterial as THREE.MeshStandardMaterial).color.set('#a0522d'); // Sienna
    }
    
    // Bones/Skeleton - Off white
    if (materials.Skeleton || materials.skeleton || materials.Bones || materials.bones) {
      const boneMaterial = materials.Skeleton || materials.skeleton || materials.Bones || materials.bones;
      const material = boneMaterial as THREE.MeshStandardMaterial;
      material.color.set('#f5f5dc'); // Beige
      material.transparent = true;
      material.opacity = 0.8;
    }
    
    // Stomach - Light brown
    if (materials.Stomach || materials.stomach) {
      const stomachMaterial = materials.Stomach || materials.stomach;
      (stomachMaterial as THREE.MeshStandardMaterial).color.set('#deb887'); // Burlywood
    }
    
    // Intestines - Yellowish
    if (materials.Intestines || materials.intestines) {
      const intestineMaterial = materials.Intestines || materials.intestines;
      (intestineMaterial as THREE.MeshStandardMaterial).color.set('#f0e68c'); // Khaki
    }
    
  }, [materials]);

  return <primitive object={scene} position={[0, -2, 0]} scale={[2, 2, 2]} />;
}

export default function ModelViewer() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#6a1b9a' }}>
      <Canvas 
        camera={{ position: [0, 2, 5] }}
        style={{ background: 'linear-gradient(135deg, #8e24aa 0%, #6a1b9a 100%)' }}
      >
        <color attach="background" args={['#6a1b9a']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Suspense fallback={null}>
          <Model />
        </Suspense>
        <OrbitControls />
      </Canvas>
    </div>
  );
}