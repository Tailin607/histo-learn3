import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ViewMode } from '../types';
import { HISTOLOGY_STRUCTURES } from '../constants';

// --- Wavy Squamous Cell Component ---

interface CellProps {
  position: [number, number, number];
  rotation?: number; // Add random rotation for variety
  isSelected: boolean;
  isHovered: boolean;
  onSelectPart: (part: string) => void;
  viewMode: ViewMode;
  seed: number; // Seed for random shape generation
}

const SquamousCell: React.FC<CellProps> = ({ position, rotation = 0, isSelected, onSelectPart, viewMode, seed }) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Target Y position for "Explode" animation
  const targetY = viewMode === ViewMode.EXPLODE ? 2 : 0;

  // Generate a unique wavy "puzzle piece" shape for this cell
  const { geometry, borderGeometry } = useMemo(() => {
    const shape = new THREE.Shape();
    const numPoints = 120; // High resolution for smooth waves
    const baseRadius = 1.45; // Base size
    // Use seed to create consistent but unique randomness for this cell
    const random = (idx: number) => Math.sin(seed * 1000 + idx);

    // Start drawing the shape
    for (let i = 0; i <= numPoints; i++) {
      const angle = (i / numPoints) * Math.PI * 2;
      
      // Create the "Wavy" border effect (Interdigitating margins)
      // We combine a base frequency (like a flower) with some noise
      const waveFreq = 9; // Main lobes
      const secondaryFreq = 17; // Smaller jitters
      
      const wave = Math.sin(angle * waveFreq + seed) * 0.12; 
      const jitter = Math.sin(angle * secondaryFreq) * 0.04;
      
      const r = baseRadius + wave + jitter;
      
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;

      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }

    const extrudeSettings = { 
      depth: 0.15, 
      bevelEnabled: true, 
      bevelSegments: 4, 
      steps: 1, 
      bevelSize: 0.08, 
      bevelThickness: 0.06 
    };
    
    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    // Rotate to lay flat on XZ plane
    geom.rotateX(-Math.PI / 2);
    
    // Create a line geometry for the border highlight
    const points = shape.getPoints();
    const borderGeom = new THREE.BufferGeometry().setFromPoints(points);
    borderGeom.rotateX(-Math.PI / 2);
    // Lift border slightly so it sits on top of the cell
    borderGeom.translate(0, 0.21, 0); 

    return { geometry: geom, borderGeometry: borderGeom };
  }, [seed]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Smoothly animate vertical position for explode mode
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, position[1] + targetY, delta * 3);
    }
  });

  const cellColor = isSelected ? '#2dd4bf' : '#ffb6c1';
  const nucleusColor = isSelected ? '#a78bfa' : '#8a2be2';

  return (
    <group ref={groupRef} position={[position[0], position[1], position[2]]} rotation={[0, rotation, 0]}>
      
      {/* 1. The Cytoplasm (Main Cell Body) */}
      <mesh 
        ref={meshRef}
        geometry={geometry}
        onClick={(e) => { e.stopPropagation(); onSelectPart('simple_squamous_epithelium'); }}
        receiveShadow
        castShadow
      >
        <meshPhysicalMaterial 
          color={cellColor}
          transparent 
          opacity={0.75} 
          roughness={0.2}
          metalness={0.1}
          clearcoat={0.8} // Makes it look wet/biological
          transmission={0.1}
        />
      </mesh>

      {/* 2. Wavy Border Line (Visualizing the junction) */}
      <lineLoop geometry={borderGeometry}>
        <lineBasicMaterial color="#e17a8d" linewidth={2} transparent opacity={0.6} />
      </lineLoop>

      {/* 3. Flattened Nucleus */}
      <mesh 
        onClick={(e) => { e.stopPropagation(); onSelectPart('nucleus'); }}
        position={[0, 0.16, 0]} // Slightly embedded in the cell
        scale={[1.2, 0.4, 1.2]} // Broad and flat
        castShadow
      >
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial 
          color={nucleusColor}
          roughness={0.6}
        />
      </mesh>
    </group>
  );
};

// --- Main Model Scene ---

interface EpitheliumModelProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
  viewMode: ViewMode;
}

export const StomachModel: React.FC<EpitheliumModelProps> = ({ selectedId, onSelect, viewMode }) => {
  
  // Use a hexagonal-ish grid layout but with slight random offsets for realism
  const cells = useMemo(() => {
    const positions = [
      [0, 0, 0],
      [2.4, 0, 0],
      [-2.4, 0, 0],
      [1.2, 0, 2.1],
      [-1.2, 0, 2.1],
      [1.2, 0, -2.1],
      [-1.2, 0, -2.1],
    ] as [number, number, number][];

    return positions.map((pos, index) => ({
      pos,
      seed: index + 123, // Stable seed for shape generation
      rotation: (index % 2) * Math.PI / 6 // Alternate rotations to help mesh wavy edges
    }));
  }, []);

  return (
    <Canvas className="bg-slate-950" shadows dpr={[1, 2]}>
      <PerspectiveCamera makeDefault position={[0, 7, 6]} fov={45} />
      <OrbitControls 
        enablePan={true} 
        maxPolarAngle={Math.PI / 2.2} 
        minDistance={3}
        maxDistance={15}
      />
      <Environment preset="studio" />
      
      <group position={[0, -0.5, 0]}>
        
        {/* --- 1. EPITHELIUM LAYER --- */}
        <group>
          {cells.map((cell, i) => (
             <SquamousCell 
                key={i} 
                position={cell.pos} 
                rotation={cell.rotation}
                seed={cell.seed}
                isSelected={selectedId === 'simple_squamous_epithelium' || selectedId === 'endothelium' || selectedId === 'mesothelium'}
                isHovered={false}
                onSelectPart={onSelect}
                viewMode={viewMode}
             />
          ))}
        </group>

        {/* --- 2. BASEMENT MEMBRANE --- */}
        <mesh 
          position={[0, -0.05, 0]} 
          onClick={(e) => { e.stopPropagation(); onSelect('basement_membrane'); }}
          receiveShadow
        >
          <boxGeometry args={[8, 0.1, 8]} />
          <meshStandardMaterial 
            color={selectedId === 'basement_membrane' ? '#2dd4bf' : '#40e0d0'} 
            transparent 
            opacity={0.9} 
            roughness={0.8}
          />
        </mesh>
        
        {viewMode === ViewMode.EXPLODE && (
           <Text 
             position={[4.2, -0.05, 0]} 
             rotation={[-Math.PI/4, 0, 0]} 
             fontSize={0.25} 
             color="#40e0d0" 
             anchorX="left"
           >
             Basement Membrane
           </Text>
        )}

        {/* --- 3. CONNECTIVE TISSUE --- */}
        <group position={[0, -1.1, 0]} onClick={(e) => { e.stopPropagation(); onSelect('connective_tissue'); }}>
          {/* Main block */}
          <mesh receiveShadow>
             <boxGeometry args={[8, 2, 8]} />
             <meshStandardMaterial 
               color={selectedId === 'connective_tissue' ? '#2dd4bf' : '#ffe4b5'} 
             />
          </mesh>
          
          {/* Fibers visualizer (Texture detail) */}
          <mesh position={[0, 0.05, 0]}>
             <boxGeometry args={[8.05, 1.9, 8.05]} />
             <meshBasicMaterial 
                color="#d2b48c" 
                wireframe={true} 
                transparent 
                opacity={0.15} 
             />
          </mesh>
        </group>

         {viewMode === ViewMode.EXPLODE && (
           <Text 
             position={[4.2, -1.1, 0]} 
             rotation={[-Math.PI/4, 0, 0]} 
             fontSize={0.25} 
             color="#ffe4b5" 
             anchorX="left"
           >
             Connective Tissue
           </Text>
        )}

      </group>

      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[5, 8, 5]} 
        intensity={1.2} 
        castShadow 
        shadow-mapSize={[1024, 1024]} 
      />
      <spotLight position={[-5, 5, -5]} intensity={0.5} />
    </Canvas>
  );
};