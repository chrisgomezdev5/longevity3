// components/ColorableModel.tsx
'use client';
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ColorableModelProps {
  modelPath: string;
  colorConfig?: { [materialName: string]: string };
}

function InteractiveModel({ modelPath, colorConfig }: ColorableModelProps) {
  const { scene, materials } = useGLTF(modelPath);
  const [hoveredObject, setHoveredObject] = useState<string | null>(null);
  const modelRef = useRef<THREE.Group>(null);

  // Apply colors from config
  useEffect(() => {
    if (colorConfig) {
      Object.entries(colorConfig).forEach(([materialName, color]) => {
        if (materials[materialName]) {
          const material = materials[materialName] as THREE.MeshStandardMaterial;
          material.color.set(color);
        }
      });
    }
  }, [materials, colorConfig]);

  // Method 2: Color by traversing and finding specific meshes
  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        // Color by mesh name
        if (child.name.toLowerCase().includes('heart')) {
          const material = child.material as THREE.MeshStandardMaterial;
          if (material) {
            material.color.set('#ff4444'); // Light red
          }
        }
        
        // Color by position (e.g., anything above y=2)
        if (child.position.y > 2) {
          const material = child.material as THREE.MeshStandardMaterial;
          if (material) {
            material.color.set('#4444ff'); // Blue
          }
        }
      }
    });
  }, [scene]);

  return (
    <primitive
      ref={modelRef}
      object={scene}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        if (e.object instanceof THREE.Mesh) {
          setHoveredObject(e.object.name);
          // Highlight on hover
          const material = e.object.material as THREE.MeshStandardMaterial;
          if (material) {
            material.emissive.set('#444444');
          }
        }
      }}
      onPointerOut={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        if (e.object instanceof THREE.Mesh) {
          setHoveredObject(null);
          // Remove highlight
          const material = e.object.material as THREE.MeshStandardMaterial;
          if (material) {
            material.emissive.set('#000000');
          }
        }
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (e.object instanceof THREE.Mesh) {
          // Change color on click
          const material = e.object.material as THREE.MeshStandardMaterial;
          if (material) {
            const randomColor = `hsl(${Math.random() * 360}, 70%, 50%)`;
            material.color.set(randomColor);
          }
        }
      }}
    />
  );
}

export default function ColorableModelViewer({ 
  modelPath = '/StartupCOPY.glb',
  colorConfig = {
    Heart: '#ff0000',
    Liver: '#8B4513',
    Lungs: '#ffb6c1',
    Skeleton: '#ffffff'
  }
}: ColorableModelProps) {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <InteractiveModel modelPath={modelPath} colorConfig={colorConfig} />
        </Suspense>
        
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
      </Canvas>
      
      {/* UI Controls */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        color: 'white',
        background: 'rgba(0,0,0,0.7)',
        padding: '15px',
        borderRadius: '8px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h3>3D Model Controls</h3>
        <p>• Hover: Highlight parts</p>
        <p>• Click: Random color</p>
        <p>• Drag: Rotate</p>
        <p>• Scroll: Zoom</p>
      </div>
    </div>
  );
}
