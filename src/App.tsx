import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BackgroundTransition from './components/BackgroundTransition';
import DiamondGrid from './components/DiamondGrid';
import CampusesSidebar from './components/CampusesSidebar';
import GalleryModal from './components/GalleryModal';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import { landmarksData } from './data/landmarks';
import { Landmark } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronRight, CornerDownRight } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'grid' | 'sidebar'>('grid');
  
  // Track active backgrounds independently
  const [activeBackground, setActiveBackground] = useState<string>(landmarksData[0].backgroundImage);
  
  // Active hovered landmark on the Diamond Grid
  const [hoveredLandmarkId, setHoveredLandmarkId] = useState<string | null>(null);
  
  // High fidelity detailed slide-modal popup item on click
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);

  // Auto-play backgrounds slideshow timer when NO diamond is being hovered!
  useEffect(() => {
    if (viewMode !== 'grid' || hoveredLandmarkId !== null || selectedLandmark !== null) return;

    const interval = setInterval(() => {
      setActiveBackground((prev) => {
        const currentIndex = landmarksData.findIndex(item => item.backgroundImage === prev);
        const nextIndex = (currentIndex + 1) % landmarksData.length;
        return landmarksData[nextIndex].backgroundImage;
      });
    }, 5500); // Transitions background color every 5.5s

    return () => clearInterval(interval);
  }, [viewMode, hoveredLandmarkId, selectedLandmark]);

  // Update background image when a specific item is hovered on the Diamond Grid
  const handleDiamondHover = (id: string | null) => {
    setHoveredLandmarkId(id);
    if (id) {
      const match = landmarksData.find(item => item.id === id);
      if (match) {
        setActiveBackground(match.backgroundImage);
      }
    }
  };

  // Safe manual setting for the sidebar background
  const handleSidebarBackgroundChange = (imageUrl: string) => {
    setActiveBackground(imageUrl);
  };

  // Change view modes clearly, matching correct fallback backgrounds
  const handleViewModeChange = (view: 'grid' | 'sidebar') => {
    setViewMode(view);
    if (view === 'grid') {
      setActiveBackground(landmarksData[0].backgroundImage);
    } else {
      // Set to the Hanoi campus background initially
      setActiveBackground('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80');
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative w-full h-screen bg-[#f6f7fa] text-neutral-900 flex flex-col justify-start items-stretch select-none overflow-hidden font-sans"
          >
            {/* Cinematic background layers (fades, zooms, mouse parallax & grain noise textures) */}
            <BackgroundTransition 
              activeImage={activeBackground} 
              isZoomed={hoveredLandmarkId !== null} 
            />

            {/* Contemporary fine arts exhibition Navbar controls */}
            <Navbar 
              currentView={viewMode} 
              onViewChange={handleViewModeChange} 
            />

            {/* Middle stage contents wrapper */}
            <div className="relative flex-1 w-full h-[calc(100vh-80px)] z-10 pt-20">
              <AnimatePresence mode="wait">
                {viewMode === 'grid' ? (
                  <motion.div
                    key="display-grid"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full"
                  >
                    <DiamondGrid
                      landmarks={landmarksData}
                      activeId={hoveredLandmarkId}
                      setActiveId={handleDiamondHover}
                      onItemClick={(landmark) => setSelectedLandmark(landmark)}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="display-sidebar"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full"
                  >
                    <CampusesSidebar 
                      onBackgroundChange={handleSidebarBackgroundChange} 
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Interactive detailed photo slideshow modal drawer popup */}
            <AnimatePresence>
              {selectedLandmark && (
                <GalleryModal
                  landmark={selectedLandmark}
                  onClose={() => setSelectedLandmark(null)}
                />
              )}
            </AnimatePresence>

            {/* Floating Quick Action Helper: Mode Switcher Hint for desktop only */}
            <div className="absolute bottom-6 left-6 z-20 hidden xl:flex items-center gap-2 bg-white/80 backdrop-blur-md border border-neutral-200/80 shadow-sm px-3.5 py-1.5 rounded-full text-[10px] font-mono tracking-wider text-neutral-500 opacity-80 hover:opacity-100 transition-all duration-300">
              <HelpCircle className="w-3.5 h-3.5 text-[#F37021] animate-spin-slow" />
              <span>Gợi ý:</span>
              <button 
                onClick={() => handleViewModeChange(viewMode === 'grid' ? 'sidebar' : 'grid')}
                className="text-neutral-700 hover:text-[#034EA2] underline transition-colors uppercase flex items-center font-semibold"
              >
                Chuyển sang Chế độ {viewMode === 'grid' ? 'Thống kê cơ sở' : 'Lưới tác phẩm'}
                <ChevronRight className="w-3 h-3 inline-block text-[#F37021]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
