export interface Landmark {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  thumbnail: string;
  backgroundImage: string;
  galleryImages: string[];
  location: string;
  category: 'Kiến trúc' | 'Tác phẩm điêu khắc' | 'Cảnh quan thiên nhiên' | 'Không gian kỹ thuật';
}

export interface Campus {
  id: string;
  name: string;
  aka: string;
  description: string;
  heroImage: string;
  stats: {
    students: string;
    founded: string;
    area: string;
  };
  highlights: string[];
}
