import React, { useRef, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { Button } from './ui/button';
import { ArrowLeft, RotateCcw, ZoomIn, ZoomOut, Eye, EyeOff } from 'lucide-react';
import { Product } from './ProductCard';

interface ArViewProps {}

export function ArView({}: ArViewProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sphereRef = useRef<THREE.Mesh | null>(null);
  const isUserInteractingRef = useRef(false);
  const onPointerDownMouseXRef = useRef(0);
  const onPointerDownMouseYRef = useRef(0);
  const lonRef = useRef(0);
  const latRef = useRef(0);
  const onPointerDownLonRef = useRef(0);
  const onPointerDownLatRef = useRef(0);
  const phiRef = useRef(0);
  const thetaRef = useRef(0);
  
  const [isLoading, setIsLoading] = useState(true);
  const [fov, setFov] = useState(75);
  const [visibleProducts, setVisibleProducts] = useState<Product[]>([]);
  const [showCards, setShowCards] = useState(true);
  const productMeshesRef = useRef<THREE.Group[]>([]);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());

  // Sample products that will appear in the 3D space
  const products: Product[] = [
    {
      id: '1',
      name: 'Handcrafted Ceramic Vase',
      description: 'Beautiful traditional pottery piece',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',
      category: 'Pottery',
      artisan: { name: 'Maya Chen', rating: 4.9 },
      has3DModel: true,
      tags: ['ceramic', 'handmade'],
      likes: 245
    },
    {
      id: '2',
      name: 'Wooden Bowl Set',
      description: 'Hand-carved wooden serving bowls',
      price: 65.50,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
      category: 'Woodwork',
      artisan: { name: 'John Smith', rating: 4.7 },
      has3DModel: false,
      tags: ['wood', 'kitchen'],
      likes: 156
    },
    {
      id: '3',
      name: 'Silver Jewelry Set',
      description: 'Elegant handmade silver jewelry',
      price: 120.00,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=200&fit=crop',
      category: 'Jewelry',
      artisan: { name: 'Sarah Johnson', rating: 4.8 },
      has3DModel: true,
      tags: ['silver', 'jewelry'],
      likes: 89
    }
  ];

  // Sample panorama images - you can replace these with actual panorama images
  const panoramaImages = ["http://localhost:3000/rajwada2.jpg"];

  useEffect(() => {
    if (!mountRef.current) return;

    // Initialize Three.js scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Create camera
    const camera = new THREE.PerspectiveCamera(
      fov,
      window.innerWidth / window.innerHeight,
      1,
      1100
    );
    cameraRef.current = camera;

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // Create sphere geometry for panorama
    const geometry = new THREE.SphereGeometry(500, 60, 40);
    // Invert the geometry on the x-axis so that all of the faces point inward
    geometry.scale(-1, 1, 1);

    // Create product cards in 3D space
    const createProductCard = (product: Product, angle: number, distance: number = 200) => {
      const group = new THREE.Group();
      
      // Create card geometry (plane) - making it larger and more card-like
      const cardGeometry = new THREE.PlaneGeometry(120, 160);
      
      // Create canvas for the product card
      const canvas = document.createElement('canvas');
      canvas.width = 600;
      canvas.height = 800;
      const ctx = canvas.getContext('2d')!;
      
      // Draw card background with gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, 800);
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(1, '#f9fafb');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 600, 800);
      
      // Draw card shadow/border
      ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 10;
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      ctx.strokeRect(10, 10, 580, 780);
      
      // Reset shadow for other elements
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      
      // Draw image placeholder (we'll load actual image later)
      ctx.fillStyle = '#f3f4f6';
      ctx.fillRect(20, 20, 560, 300);
      ctx.strokeStyle = '#d1d5db';
      ctx.strokeRect(20, 20, 560, 300);
      
      // Load and draw product image
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        ctx.drawImage(img, 20, 20, 560, 300);
        // Update texture after image loads
        texture.needsUpdate = true;
      };
      img.src = product.image;
      
      // Draw product name
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 32px Arial, sans-serif';
      ctx.textAlign = 'left';
      const nameLines = wrapText(ctx, product.name, 560);
      nameLines.forEach((line, index) => {
        ctx.fillText(line, 30, 370 + (index * 40));
      });
      
      // Draw description
      ctx.fillStyle = '#6b7280';
      ctx.font = '20px Arial, sans-serif';
      const descLines = wrapText(ctx, product.description, 560);
      descLines.forEach((line, index) => {
        ctx.fillText(line, 30, 450 + (index * 25));
      });
      
      // Draw price
      ctx.fillStyle = '#059669';
      ctx.font = 'bold 48px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`$${product.price}`, 300, 580);
      
      // Draw artisan info
      ctx.fillStyle = '#374151';
      ctx.font = '18px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`by ${product.artisan.name}`, 300, 620);
      
      // Draw rating stars
      ctx.fillStyle = '#fbbf24';
      ctx.font = '20px Arial, sans-serif';
      const rating = '★'.repeat(Math.floor(product.artisan.rating)) + '☆'.repeat(5 - Math.floor(product.artisan.rating));
      ctx.fillText(`${rating} ${product.artisan.rating}`, 300, 650);
      
      // Draw category badge
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(30, 680, 120, 40);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(product.category, 90, 705);
      
      // Draw 3D badge if applicable
      if (product.has3DModel) {
        ctx.fillStyle = '#8b5cf6';
        ctx.fillRect(450, 680, 120, 40);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Arial, sans-serif';
        ctx.fillText('3D View', 510, 705);
      }
      
      // Draw "Click to View" text
      ctx.fillStyle = '#1f2937';
      ctx.font = '16px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Click to view details', 300, 750);
      
      // Create texture from canvas
      const texture = new THREE.CanvasTexture(canvas);
      const material = new THREE.MeshBasicMaterial({ 
        map: texture, 
        transparent: true,
        side: THREE.FrontSide
      });
      
      // Create mesh
      const mesh = new THREE.Mesh(cardGeometry, material);
      
      // Position the card
      const radian = (angle * Math.PI) / 180;
      const x = Math.cos(radian) * distance;
      const z = Math.sin(radian) * distance;
      mesh.position.set(x, 0, z);
      mesh.lookAt(0, 0, 0); // Make card face the center
      
      // Remove the tilt - keep cards flat and properly facing the viewer
      // mesh.rotation.x = Math.PI * 0.05; // Removed this line
      
      group.add(mesh);
      group.userData = { product, angle, mesh };
      
      return group;
    };

    // Helper function to wrap text
    const wrapText = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] => {
      const words = text.split(' ');
      const lines: string[] = [];
      let currentLine = words[0];

      for (let i = 1; i < words.length; i++) {
        const word = words[i];
        const width = ctx.measureText(currentLine + ' ' + word).width;
        if (width < maxWidth) {
          currentLine += ' ' + word;
        } else {
          lines.push(currentLine);
          currentLine = word;
        }
      }
      lines.push(currentLine);
      return lines.slice(0, 2); // Limit to 2 lines
    };

    // Add product cards at different angles
    const productAngles = [0, 90, 180, 270]; // positions around the panorama
    products.forEach((product, index) => {
      if (index < productAngles.length) {
        const productCard = createProductCard(product, productAngles[index]);
        scene.add(productCard);
        productMeshesRef.current.push(productCard);
      }
    });

    // Click interaction for cards
    const onCardClick = (event: MouseEvent) => {
      // Calculate mouse position in normalized device coordinates
      const rect = renderer.domElement.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      // Update raycaster
      raycasterRef.current.setFromCamera(mouseRef.current, camera);

      // Check for intersections with product cards
      const cardMeshes = productMeshesRef.current.map(group => group.userData.mesh).filter(Boolean);
      const intersects = raycasterRef.current.intersectObjects(cardMeshes);

      if (intersects.length > 0) {
        // Find which product was clicked
        const clickedMesh = intersects[0].object;
        const clickedGroup = productMeshesRef.current.find(group => group.userData.mesh === clickedMesh);
        
        if (clickedGroup) {
          const product = clickedGroup.userData.product;
          navigate(`/product/${product.id}`);
        }
      }
    };

    // Load texture
    const textureLoader = new THREE.TextureLoader();
    const imageIndex = id ? parseInt(id) - 1 : 0;
    const imageUrl = panoramaImages[imageIndex] || panoramaImages[0];
    
    textureLoader.load(
      imageUrl,
      (texture) => {
        const material = new THREE.MeshBasicMaterial({ map: texture });
        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);
        sphereRef.current = sphere;
        setIsLoading(false);
      },
      (progress) => {
        console.log('Loading progress:', (progress.loaded / progress.total) * 100 + '%');
      },
      (error) => {
        console.error('Error loading panorama:', error);
        setIsLoading(false);
      }
    );

    // Event handlers
    const onPointerDown = (event: PointerEvent) => {
      if (event.isPrimary === false) return;
      
      isUserInteractingRef.current = true;
      onPointerDownMouseXRef.current = event.clientX;
      onPointerDownMouseYRef.current = event.clientY;
      onPointerDownLonRef.current = lonRef.current;
      onPointerDownLatRef.current = latRef.current;
      
      document.addEventListener('pointermove', onPointerMove);
      document.addEventListener('pointerup', onPointerUp);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.isPrimary === false) return;
      
      lonRef.current = (onPointerDownMouseXRef.current - event.clientX) * 0.1 + onPointerDownLonRef.current;
      latRef.current = (event.clientY - onPointerDownMouseYRef.current) * 0.1 + onPointerDownLatRef.current;
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!isUserInteractingRef.current) return;
      
      isUserInteractingRef.current = false;
      
      // Check if this was a click (not a drag)
      const dragDistance = Math.sqrt(
        Math.pow(event.clientX - onPointerDownMouseXRef.current, 2) +
        Math.pow(event.clientY - onPointerDownMouseYRef.current, 2)
      );
      
      if (dragDistance < 5 && showCards) { // Only register clicks if cards are visible
        onCardClick(event as unknown as MouseEvent);
      }
      
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerup', onPointerUp);
    };

    const onDocumentMouseWheel = (event: WheelEvent) => {
      const newFov = cameraRef.current!.fov + event.deltaY * 0.05;
      cameraRef.current!.fov = THREE.MathUtils.clamp(newFov, 10, 75);
      cameraRef.current!.updateProjectionMatrix();
      setFov(cameraRef.current!.fov);
    };

    const onWindowResize = () => {
      cameraRef.current!.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current!.updateProjectionMatrix();
      rendererRef.current!.setSize(window.innerWidth, window.innerHeight);
    };

    // Add event listeners
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('wheel', onDocumentMouseWheel);
    window.addEventListener('resize', onWindowResize);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      update();
      render();
    };

    const update = () => {
      // Removed automatic rotation - only move when user interacts
      
      latRef.current = Math.max(-85, Math.min(85, latRef.current));
      phiRef.current = THREE.MathUtils.degToRad(90 - latRef.current);
      thetaRef.current = THREE.MathUtils.degToRad(lonRef.current);
      
      const x = 500 * Math.sin(phiRef.current) * Math.cos(thetaRef.current);
      const y = 500 * Math.cos(phiRef.current);
      const z = 500 * Math.sin(phiRef.current) * Math.sin(thetaRef.current);
      
      cameraRef.current!.lookAt(x, y, z);
      
      // Update card visibility
      productMeshesRef.current.forEach(group => {
        group.visible = showCards;
      });
      
      // Update visible products based on camera direction
      if (showCards) {
        const cameraDirection = new THREE.Vector3(x, y, z).normalize();
        const currentAngle = Math.atan2(cameraDirection.z, cameraDirection.x) * (180 / Math.PI);
        
        // Find products within view range (±60 degrees)
        const viewRange = 60;
        const visible = products.filter((product, index) => {
          if (index >= productMeshesRef.current.length) return false;
          
          const productAngle = productMeshesRef.current[index].userData.angle;
          let angleDiff = Math.abs(currentAngle - productAngle);
          if (angleDiff > 180) angleDiff = 360 - angleDiff;
          
          return angleDiff <= viewRange;
        });
        
        setVisibleProducts(visible);
      } else {
        setVisibleProducts([]);
      }
    };

    const render = () => {
      rendererRef.current!.render(scene, cameraRef.current!);
    };

    animate();

    // Cleanup
    return () => {
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('wheel', onDocumentMouseWheel);
      window.removeEventListener('resize', onWindowResize);
    };
  }, [id, fov]);

  const handleReset = () => {
    lonRef.current = 0;
    latRef.current = 0;
    if (cameraRef.current) {
      cameraRef.current.fov = 75;
      cameraRef.current.updateProjectionMatrix();
      setFov(75);
    }
  };

  const handleZoomIn = () => {
    if (cameraRef.current) {
      const newFov = Math.max(10, cameraRef.current.fov - 5);
      cameraRef.current.fov = newFov;
      cameraRef.current.updateProjectionMatrix();
      setFov(newFov);
    }
  };

  const handleZoomOut = () => {
    if (cameraRef.current) {
      const newFov = Math.min(75, cameraRef.current.fov + 5);
      cameraRef.current.fov = newFov;
      cameraRef.current.updateProjectionMatrix();
      setFov(newFov);
    }
  };

  const handleToggleCards = () => {
    const newShowCards = !showCards;
    setShowCards(newShowCards);
    
    // Immediately update card visibility
    productMeshesRef.current.forEach(group => {
      group.visible = newShowCards;
    });
    
    // Hack: Force refresh by doing a tiny zoom and immediately reverting it
    if (cameraRef.current) {
      const originalFov = cameraRef.current.fov;
      // Tiny zoom in
      cameraRef.current.fov = originalFov - 0.001;
      cameraRef.current.updateProjectionMatrix();
      // Immediately revert back
      setTimeout(() => {
        if (cameraRef.current) {
          cameraRef.current.fov = originalFov;
          cameraRef.current.updateProjectionMatrix();
        }
      }, 1);
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] overflow-hidden bg-black">
      {/* Three.js Mount Point */}
      <div ref={mountRef} className="w-full h-full" />
      
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 z-10">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p>Loading Panorama...</p>
          </div>
        </div>
      )}

      {/* Controls Overlay */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
        <Button
          onClick={() => navigate('/maps')}
          variant="secondary"
          className="bg-black/50 text-white border-white/20 hover:bg-black/70"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Map
        </Button>
        
        <div className="flex space-x-2">
          <Button
            onClick={handleToggleCards}
            variant="secondary"
            className={`${showCards ? 'bg-blue-600/90 hover:bg-blue-700 text-white' : 'bg-gray-600/90 hover:bg-gray-700 text-white'} border-white/20 font-medium`}
            title={showCards ? 'Hide 3D product cards' : 'Show 3D product cards'}
          >
            {showCards ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
          
          <Button
            onClick={handleReset}
            variant="secondary"
            className="bg-black/50 text-white border-white/20 hover:bg-black/70"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          
          <Button
            onClick={handleZoomIn}
            variant="secondary"
            className="bg-black/50 text-white border-white/20 hover:bg-black/70"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          
          <Button
            onClick={handleZoomOut}
            variant="secondary"
            className="bg-black/50 text-white border-white/20 hover:bg-black/70"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Info Panel */}
      <div className="absolute bottom-4 left-4 right-4 z-20">
        <div className="bg-white/90 text-black rounded-lg p-4 backdrop-blur-sm border border-gray-200 shadow-lg">
          <h2 className="text-lg font-semibold mb-2 text-gray-900">Art Place {id}</h2>
          <p className="text-sm text-gray-700 mb-3">
            {showCards ? 'Click on 3D cards to view products • ' : ''}Drag to look around • Scroll to zoom
          </p>
          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>Field of View: {Math.round(fov)}°</span>
            <span>{showCards ? `Products in view: ${visibleProducts.length}` : 'Cards hidden - Toggle to show'}</span>
          </div>
        </div>
      </div>

      {/* Visible Products Overlay */}
      {visibleProducts.length > 0 && (
        <div className="absolute top-20 right-4 z-20 max-w-xs">
          <div className="bg-black/70 text-white rounded-lg p-3 backdrop-blur-sm">
            <h3 className="text-sm font-semibold mb-2">Products in View</h3>
            <div className="space-y-2">
              {visibleProducts.map((product) => (
                <div 
                  key={product.id}
                  className="bg-white/10 rounded p-2 cursor-pointer hover:bg-white/20 transition-colors"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <div className="text-xs font-medium">{product.name}</div>
                  <div className="text-xs text-gray-300">${product.price}</div>
                  <div className="text-xs text-gray-400">by {product.artisan.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArView;
