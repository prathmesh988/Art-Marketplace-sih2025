import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { RotateCcw, Maximize2, Minimize2, Move3D, Eye } from "lucide-react";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

interface ThreeDViewerProps {
  productName: string;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

export function ThreeDViewer({
  productName,
  isFullscreen = false,
  onToggleFullscreen,
}: ThreeDViewerProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isRotating, setIsRotating] = useState(false);
  const sceneRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelRef = useRef<THREE.Object3D | null>(null);
  const [model, setModel] = useState<THREE.Object3D | null>(null);

  const handleReset = () => {
    setRotation({ x: 0, y: 0 });
    if (modelRef.current) {
      modelRef.current.rotation.set(0, 0, 0);
    }
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 0, 8);
      controlsRef.current.reset();
    }
  };

  const handleStartRotation = () => {
    setIsRotating(true);
  };

  const handleStopRotation = () => {
    setIsRotating(false);
  };

  useEffect(() => {
    if (!sceneRef.current) return;

    // Create the scene
    const scene = new THREE.Scene();

    // Create the camera
    const camera = new THREE.PerspectiveCamera(
      75,
      sceneRef.current.clientWidth / sceneRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 8);
    cameraRef.current = camera;

    // Create the renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(
      sceneRef.current.clientWidth,
      sceneRef.current.clientHeight
    );
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    sceneRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Add orbit controls for camera interaction
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.enableRotate = true;
    controls.enablePan = true;
    controls.autoRotate = false;
    controls.autoRotateSpeed = 1.0;
    controlsRef.current = controls;

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    scene.add(directionalLight);

    // Load textures
    const textureLoader = new THREE.TextureLoader();
    const diffuseTexture = textureLoader.load('/assets/sampleAssets/vase/vase_d.png');
    const normalTexture = textureLoader.load('/assets/sampleAssets/vase/vase_n.png');

    // Load the vase model
    const loader = new OBJLoader();
    loader.load('/assets/sampleAssets/vase/vase.obj', (obj) => {
      console.log('OBJ loaded successfully:', obj);
      
      // Apply textures to the loaded model with proper material setup
      obj.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          console.log('Processing mesh:', child);
          
          // Dispose of old material to prevent glitches
          if (child.material) {
            child.material.dispose();
          }
          
          child.material = new THREE.MeshStandardMaterial({
            map: diffuseTexture,
            normalMap: normalTexture,
            roughness: 0.4,
            metalness: 0.1,
            side: THREE.FrontSide
          });
          
          // Ensure geometry normals are computed properly
          if (child.geometry) {
            child.geometry.computeVertexNormals();
          }
        }
      });
      
      // Calculate bounding box to properly scale and position
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      
      console.log('Model size:', size);
      console.log('Model center:', center);
      
      // Scale based on largest dimension
      const maxDimension = Math.max(size.x, size.y, size.z);
      const scale = 3 / maxDimension; // Target size of 3 units
      obj.scale.setScalar(scale);
      
      // Center the model
      obj.position.copy(center).multiplyScalar(-scale);
      obj.position.y -= 1; // Move down slightly
      
      scene.add(obj);
      modelRef.current = obj;
      setModel(obj);
    }, 
    // Progress callback
    (progress) => {
      console.log('Loading progress:', (progress.loaded / progress.total * 100) + '%');
    },
    // Error callback
    (error) => {
      console.error('Error loading OBJ file:', error);
      // Fallback to a simple geometry if OBJ fails to load
      const geometry = new THREE.CylinderGeometry(1.2, 0.8, 3, 32);
      const material = new THREE.MeshStandardMaterial({ 
        color: 0x8B4513,
        roughness: 0.4,
        metalness: 0.1
      });
      const fallbackMesh = new THREE.Mesh(geometry, material);
      fallbackMesh.position.set(0, -1, 0);
      scene.add(fallbackMesh);
      modelRef.current = fallbackMesh;
      setModel(fallbackMesh);
    });

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Update controls
      if (controlsRef.current) {
        controlsRef.current.update();
      }

      if (isRotating && modelRef.current) {
        modelRef.current.rotation.x += 0.01;
        modelRef.current.rotation.y += 0.01;
      }

      // Render the scene
      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      if (cameraRef.current && rendererRef.current && sceneRef.current) {
        const width = sceneRef.current.clientWidth;
        const height = sceneRef.current.clientHeight;
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(width, height);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, [isRotating]); // Removed 'model' from dependencies to prevent loop

  return (
    <div
      className={`relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden ${
        isFullscreen ? "fixed inset-0 z-50 rounded-none" : "aspect-square"
      }`}
    >
      {/* 3D Viewer Canvas */}
      <div
        ref={sceneRef}
        className="relative w-full h-full"
      >
        {/* Loading Animation - only show when no model is loaded */}
        {!model && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
          </div>
        )}
      </div>

      {/* Controls Overlay */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
        <Badge className="bg-primary text-primary-foreground">
          <Move3D className="mr-1 h-3 w-3" />
          3D View
        </Badge>

        <div className="flex space-x-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={handleReset}
            className="bg-white/90 hover:bg-white"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>

          {onToggleFullscreen && (
            <Button
              size="sm"
              variant="secondary"
              onClick={onToggleFullscreen}
              className="bg-white/90 hover:bg-white"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-white/90 rounded-lg p-3 text-sm text-center">
          <div className="flex items-center justify-center space-x-4 text-muted-foreground">
            <div className="flex items-center">
              <Eye className="mr-1 h-3 w-3" />
              Drag to rotate
            </div>
            <div>Scroll to zoom</div>
            <div>Double-click to reset</div>
          </div>
        </div>
      </div>
    </div>
  );
}
