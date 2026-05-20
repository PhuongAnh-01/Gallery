import React, { useState } from 'react';
import { Campus } from '../types';
import { campusesData } from '../data/landmarks';
import { Landmark, Compass, Award, Building, Users, Calendar, MapPin, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Define academic sectors data as requested
interface Sector {
  id: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  heroImage: string;
  keySpecialization: string[];
}

const academicSectors: Sector[] = [
  {
    id: 'it',
    name: 'Khối ngành Công Nghệ Thông Tin',
    shortDesc: 'Đầu tàu công nghệ, dẫn dắt làn sóng đổi mới sáng tạo toàn cầu.',
    longDesc: 'Khối ngành Công nghệ thông tin của Đại học FPT được xếp hạng đặc biệt uy tín với chương trình đào tạo chuẩn quốc tế, hợp tác mật thiết với các tập đoàn công nghệ Silicon Valley. Sinh viên chuyên sâu vào Trí tuệ nhân tạo (AI), Kỹ thuật phần mềm, An toàn thông tin, IoT, Robotics và Blockchain.',
    heroImage: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1920&q=80',
    keySpecialization: ['Trí tuệ nhân tạo (AI)', 'Kỹ thuật phần mềm', 'An toàn thông tin', 'IoT & Kỹ thuật điện tử']
  },
  {
    id: 'ba',
    name: 'Khối ngành Quản Trị Kinh Doanh',
    shortDesc: 'Kiến tạo doanh nhân số, thủ lĩnh doanh nghiệp tương lai.',
    longDesc: 'Nối kết tri thức kinh doanh hiện đại với tư duy công nghệ số thời thượng. Đào tạo sinh viên rèn dũa tầm nhìn quản trị, quản trị marketing số, tài chính quốc tế, logistics & quản lý chuỗi cung ứng toàn cầu chất lượng cao.',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
    keySpecialization: ['Kinh doanh quốc tế', 'Digital Marketing', 'Tài chính - Ngân hàng', 'Logistics toàn cầu']
  },
  {
    id: 'art',
    name: 'Thiết Kế Mỹ Thuật Số',
    shortDesc: 'Nơi thăng hoa cảm xúc nghệ thuật thị giác và công nghệ đồ họa đồ sộ.',
    longDesc: 'Thiết kế Mỹ thuật số (Digital Art Design) kết hợp hoàn chỉnh giữa năng lực mỹ thuật cơ bản và công cụ thiết kế đồ họa 3D, CGI, VFX và Game Art cao cấp. Biển đồ họa ảo diệu của bạn sẽ chinh phục các studio quốc tế danh tiếng.',
    heroImage: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1920&q=80',
    keySpecialization: ['Thiết kế đồ họa 3D', 'Kỹ xảo điện ảnh (VFX)', 'Concept Art Game', 'UI/UX Interactive Design']
  },
  {
    id: 'lang',
    name: 'Khối ngành Ngôn Ngữ',
    shortDesc: 'Phá bỏ mọi rào cản địa lý, kết nối tư duy văn hóa đa quốc gia.',
    longDesc: 'Trang bị năng lực ngôn ngữ điêu luyện (Nhật, Anh, Hàn, Trung) kết hợp với kiến thức quản trị kinh doanh số thế hệ mới, cho phép sinh viên vững tin hội nhập và trở thành các nhân sự hạt giống làm việc tại nước ngoài.',
    heroImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80',
    keySpecialization: ['Ngôn ngữ Anh thương mại', 'Ngôn ngữ Nhật IT', 'Ngôn ngữ Hàn Quốc', 'Ngôn ngữ Trung Quốc']
  }
];

interface CampusesSidebarProps {
  onBackgroundChange: (imageUrl: string) => void;
}

export default function CampusesSidebar({ onBackgroundChange }: CampusesSidebarProps) {
  const [activeTab, setActiveTab] = useState<'campus' | 'sector'>('campus');
  
  // States to hold the selected items
  const [selectedCampus, setSelectedCampus] = useState<Campus>(campusesData[0]);
  const [selectedSector, setSelectedSector] = useState<Sector>(academicSectors[0]);

  // Handle side list switches
  const handleCampusSelect = (campus: Campus) => {
    setSelectedCampus(campus);
    onBackgroundChange(campus.heroImage);
  };

  const handleSectorSelect = (sector: Sector) => {
    setSelectedSector(sector);
    onBackgroundChange(sector.heroImage);
  };

  return (
    <div id="campuses-sidebar-panel" className="relative w-full h-[calc(100vh-80px)] flex flex-col md:flex-row z-10 overflow-hidden select-none">
      
      {/* 1. LEFT SIDEBAR PANEL (25% Width on Desktop) */}
      <aside 
        className="w-full md:w-[28%] lg:w-[24%] h-1/2 md:h-full bg-white/75 backdrop-blur-2xl border-b md:border-b-0 md:border-r border-neutral-200/80 flex flex-col items-stretch overflow-hidden z-20"
      >
        {/* Toggle switches for Campuses vs Academic Sectors */}
        <div className="p-4 border-b border-neutral-200 flex flex-col gap-2">
          <div className="flex bg-neutral-100/70 border border-neutral-200/80 p-0.5 rounded-lg">
            <button
              onClick={() => {
                setActiveTab('campus');
                onBackgroundChange(selectedCampus.heroImage);
              }}
              className={`flex-1 py-1.5 rounded-md text-[11px] font-sans tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeTab === 'campus' 
                  ? 'bg-[#034EA2] text-white font-semibold shadow-md shadow-[#034EA2]/20' 
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Cơ sở đào tạo
            </button>
            <button
              onClick={() => {
                setActiveTab('sector');
                onBackgroundChange(selectedSector.heroImage);
              }}
              className={`flex-1 py-1.5 rounded-md text-[11px] font-sans tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeTab === 'sector' 
                  ? 'bg-[#034EA2] text-white font-semibold shadow-md shadow-[#034EA2]/20' 
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Khối ngành đào tạo
            </button>
          </div>
        </div>

        {/* Scrollable list items */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1.5">
          <AnimatePresence mode="wait">
            {activeTab === 'campus' ? (
              <motion.div
                key="cam-list"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-1.5"
              >
                {campusesData.map((campus) => {
                  const isSelected = selectedCampus.id === campus.id;
                  return (
                    <button
                      key={campus.id}
                      onClick={() => handleCampusSelect(campus)}
                      className={`w-full text-left p-3.5 rounded-lg border transition-all duration-300 flex items-start gap-3 relative group cursor-pointer ${
                        isSelected
                          ? 'border-[#F37021]/30 bg-[#F37021]/5 shadow-[0_4px_20px_rgba(243,112,33,0.03)]'
                          : 'border-transparent hover:border-neutral-200 hover:bg-neutral-100/50 bg-transparent'
                      }`}
                    >
                      {/* Accent vertical focus line */}
                      {isSelected && (
                        <div className="absolute left-0 top-1/4 bottom-1/4 w-0.5 bg-[#F37021] rounded-r animate-pulse" />
                      )}

                      <Building className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isSelected ? 'text-[#F37021]' : 'text-neutral-400 group-hover:text-neutral-700'}`} />
                      <div>
                        <h4 className={`text-xs font-sans font-semibold tracking-wide transition-colors ${isSelected ? 'text-[#034EA2]' : 'text-neutral-700 group-hover:text-neutral-900'}`}>
                          {campus.name}
                        </h4>
                        <span className="text-[9px] font-mono text-neutral-400 group-hover:text-neutral-500 block truncate max-w-[150px] sm:max-w-xs mt-0.5">
                          {campus.aka}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="sec-list"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-1.5"
              >
                {academicSectors.map((sector) => {
                  const isSelected = selectedSector.id === sector.id;
                  return (
                    <button
                      key={sector.id}
                      onClick={() => handleSectorSelect(sector)}
                      className={`w-full text-left p-3.5 rounded-lg border transition-all duration-300 flex items-start gap-3 relative group cursor-pointer ${
                        isSelected
                          ? 'border-[#F37021]/30 bg-[#F37021]/5 shadow-[0_4px_20px_rgba(243,112,33,0.03)]'
                          : 'border-transparent hover:border-neutral-200 hover:bg-neutral-100/50 bg-transparent'
                      }`}
                    >
                      {/* Accent vertical focus line */}
                      {isSelected && (
                        <div className="absolute left-0 top-1/4 bottom-1/4 w-0.5 bg-[#F37021] rounded-r animate-pulse" />
                      )}

                      <GraduationCap className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isSelected ? 'text-[#F37021]' : 'text-neutral-400 group-hover:text-neutral-700'}`} />
                      <div>
                        <h4 className={`text-xs font-sans font-semibold tracking-wide transition-colors ${isSelected ? 'text-[#034EA2]' : 'text-neutral-700 group-hover:text-neutral-900'}`}>
                          {sector.name}
                        </h4>
                        <span className="text-[9px] font-mono text-neutral-400 group-hover:text-neutral-500 block truncate max-w-[150px] sm:max-w-xs mt-0.5">
                          {sector.shortDesc}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Brand signoff */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50/75 hidden md:flex items-center gap-2">
          <Award className="w-4.5 h-4.5 text-[#F37021]" />
          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest leading-none font-medium">
            FPT CHUẨN BA QUỐC TẾ
          </span>
        </div>
      </aside>

      {/* 2. MAIN DETAIL AREA (75% width on desktop, fills screen space) */}
      <main className="flex-1 h-1/2 md:h-full relative overflow-y-auto px-6 py-8 sm:px-12 md:py-16 flex flex-col justify-end z-10 bg-gradient-to-t from-[#f6f7fa] via-[#f6f7fa]/30 to-transparent">
        
        {/* Transparent grid helper for spacing */}
        <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(0,0,0,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.012)_1px,transparent_1px)] bg-[size:30px_30px]" />

        <div className="max-w-3xl z-10 text-neutral-900 select-text">
          <AnimatePresence mode="wait">
            {activeTab === 'campus' ? (
              <motion.div
                key={selectedCampus.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              >
                {/* Micro heading category */}
                <div className="flex items-center gap-1.5 text-[#F37021] font-mono text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>CÔNG TRÌNH THEO TỈNH PHÂN KHU</span>
                </div>

                {/* Main Minimalist Large Title */}
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-normal leading-none font-medium mb-4 text-neutral-900">
                  {selectedCampus.name}
                </h2>

                {/* Sub title / Aka address */}
                <p className="text-xs sm:text-sm font-mono text-neutral-500 tracking-wider mb-6 pb-6 border-b border-neutral-200/90 max-w-2xl">
                  {selectedCampus.aka}
                </p>

                {/* Large responsive descriptive specs card layout */}
                <p className="text-sm sm:text-base font-light text-neutral-750 leading-relaxed max-w-2xl mb-8">
                  {selectedCampus.description}
                </p>

                {/* Stats row & highlights widget */}
                <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-lg mb-8 bg-white/70 border border-neutral-205/80 p-4 rounded-xl backdrop-blur-md shadow-sm">
                  <div>
                    <span className="flex items-center gap-1 text-[9px] font-mono text-[#034EA2]/80 tracking-wider uppercase mb-1 font-semibold">
                      <Users className="w-3.5 h-3.5 text-[#034EA2]" /> Sinh Viên
                    </span>
                    <span className="text-sm sm:text-lg font-sans font-semibold text-neutral-850">{selectedCampus.stats.students}</span>
                  </div>
                  <div>
                    <span className="flex items-center gap-1 text-[9px] font-mono text-[#034EA2]/80 tracking-wider uppercase mb-1 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-[#51B848]" /> Thành Lập
                    </span>
                    <span className="text-sm sm:text-lg font-sans font-semibold text-neutral-850">{selectedCampus.stats.founded}</span>
                  </div>
                  <div>
                    <span className="flex items-center gap-1 text-[9px] font-mono text-[#034EA2]/80 tracking-wider uppercase mb-1 font-semibold">
                      <Compass className="w-3.5 h-3.5 text-[#F37021]" /> Quy Mô
                    </span>
                    <span className="text-sm sm:text-lg font-sans font-semibold text-neutral-850">{selectedCampus.stats.area}</span>
                  </div>
                </div>

                {/* Highlights tags */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-neutral-400 font-mono text-[9px] uppercase tracking-wider mr-2 font-medium">Cảnh Quan Tiêu Biểu:</span>
                  {selectedCampus.highlights.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-white hover:bg-neutral-50/80 border border-neutral-200 rounded-full text-neutral-700 text-[10px] tracking-wide transition-all shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={selectedSector.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              >
                {/* Micro heading category */}
                <div className="flex items-center gap-1.5 text-[#F37021] font-mono text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  <span>CHƯƠNG TRÌNH KHAI PHÓNG SỐ</span>
                </div>

                {/* Main Minimalist Large Title */}
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-normal leading-none font-medium mb-4 text-neutral-900">
                  {selectedSector.name}
                </h2>

                {/* Sub title / Aka address */}
                <p className="text-xs sm:text-sm font-mono text-neutral-500 tracking-wider mb-6 pb-6 border-b border-neutral-200/90 max-w-2xl">
                  {selectedSector.shortDesc}
                </p>

                {/* Large responsive descriptive specs card layout */}
                <p className="text-sm sm:text-base font-light text-neutral-750 leading-relaxed max-w-2xl mb-8">
                  {selectedSector.longDesc}
                </p>

                {/* Highlights tags */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-neutral-400 font-mono text-[9px] uppercase tracking-wider mr-2 font-medium">Chuyên Ngành Sâu:</span>
                  {selectedSector.keySpecialization.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-[#034EA2]/5 border border-[#034EA2]/18 rounded-full text-[#034EA2] text-[10px] tracking-wide font-medium font-sans">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

    </div>
  );
}
