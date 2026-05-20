import { Landmark, Campus } from '../types';

export const landmarksData: Landmark[] = [
  {
    id: 'hoi-truong-alpha',
    title: 'Hội trường Alpha & Hồ Sen',
    shortDesc: 'Biểu tượng kiến trúc uốn lượn phản chiếu trên mặt nước sen.',
    longDesc: 'Hội trường Alpha là trung tâm văn hóa và sự kiện nghệ thuật quy mô lớn tiêu biểu nhất của ĐH FPT Hòa Lạc. Được xây dựng với lối kiến trúc uốn lượn đặc thù, tòa nhà mô phỏng hình ảnh con cá chép vượt vũ môn hóa rồng. Mặt trước tòa nhà nhìn ra hồ sen rực rỡ, tạo nên khung cảnh sơn thủy hữu tình mang đậm dấu ấn Á Đông thời thượng.',
    thumbnail: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Hà Nội',
    category: 'Kiến trúc'
  },
  {
    id: 'tuong-self-made-man',
    title: 'Tượng "Self-Made Man"',
    shortDesc: 'Tuyên ngôn về ý chí tự lập rèn giũa bản thân vươn tầm.',
    longDesc: 'Bản sao điêu khắc danh tiếng "Self-Made Man" của nghệ sĩ Bobbie Carlyle được đặt trang trọng giữa quảng trường đại học FPT. Tác phẩm phác họa hình ảnh một người đàn ông dũng mãnh, cầm búa và đục tự khắc tạc bản thân khỏi khối đá thô ráp. Bức tượng gửi gắm thông điệp cốt lõi tới sinh viên: Con người có năng lực vô hạn tự kiến tạo, tự mài dũa học vấn và khí chất để định hình số phận tương lai của chính mình.',
    thumbnail: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Hà Nội',
    category: 'Tác phẩm điêu khắc'
  },
  {
    id: 'tuong-coc-mascot',
    title: 'Đại Tượng Cóc Mascot',
    shortDesc: 'Biểu trưng của nghị lực kiên cường và chí lớn sĩ tử.',
    longDesc: 'Tượng Cóc Trạng Nguyên được điêu khắc tinh xảo từ khối đá cẩm thạch trắng nguyên khối tự nhiên. Linh vật "Cóc vàng" khoác trên mình triều phục áo trạng hoa, tay cầm cuốn chiếu chỉ khoa bảng - hình tượng hóa câu tục ngữ Việt Nam "Con cóc là cậu ông Trời". Đây là biểu tượng của tinh thần gan dạ, khơi dậy khát vọng vượt qua mọi quy chuẩn để đạt tới học vị đỉnh cao.',
    thumbnail: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'TP.HCM',
    category: 'Tác phẩm điêu khắc'
  },
  {
    id: 'khoang-lang-thong-reo',
    title: 'Rừng Thông & Khu Tự Học',
    shortDesc: 'Vẻ đẹp lãng mạn lơ đãng giữa ngàn thông xanh mát mướt.',
    longDesc: 'Nằm e ấp rìa khuôn viên học xá là những rặng thông cao vút tỏa bóng mát lượn quanh như một góc thu nhỏ của Đà Lạt lãng mạn. Giới trẻ FPT thường tụ họp ở đây vào buổi chiều tà, kê những bộ bàn đá trầm mặc để học nhóm, đọc sách hoặc khảy những khúc nhạc lofi phóng khoáng dưới dải nắng chiều lọc qua vòm lá.',
    thumbnail: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Hà Nội',
    category: 'Cảnh quan thiên nhiên'
  },
  {
    id: 'tuong-guong-laptop',
    title: 'Tượng Lập Trình Viên Chrome',
    shortDesc: 'Nơi giao thoa rực rỡ giữa trí tuệ nhân tạo và thiên nhiên.',
    longDesc: 'Bức tượng đài nghệ thuật được lắp ghép tỉ mỉ từ hàng ngàn mặt kính chrome phản chiếu 3D. Khắc họa hình ảnh sinh viên ngồi xếp bằng, ôm chiếc máy tính lập trình. Bề mặt phản quang tinh xảo chụp lại biến chuyển sắc màu của bầu trời Hòa Lạc, rừng thông và nhịp sống sinh viên đi qua, biểu trưng cho sự hòa quyện tuyệt hảo của công nghệ kỹ thuật số thông minh với hơi thở tự nhiên mộc mạc.',
    thumbnail: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Hà Nội',
    category: 'Tác phẩm điêu khắc'
  },
  {
    id: 'cau-tre-ao-sen',
    title: 'Cầu Tre & Bến Thuyền Làng Quê',
    shortDesc: 'Góc thanh đình, mộc mạc giữa nhịp sống công nghệ số dồn dập.',
    longDesc: 'Ngay bên cạnh tòa nhà giảng đường hiếu khách là khu đầm sen ngát hương thơm mùa hạ. Chiếc cầu tre cách điệu mộc mạc bắc nhịp cùng con thuyền độc mộc nhỏ uể oải neo mạn thuyền tạo nên một điểm nghỉ dưỡng tĩnh lặng lý tưởng. Đây là không gian gìn giữ hồn cốt thanh bình của làng quê đồng bằng Bắc Bộ giữa thánh đường công nghệ số cao cấp.',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Hà Nội',
    category: 'Cảnh quan thiên nhiên'
  },
  {
    id: 'toa-nha-innovation',
    title: 'Lab AI & Tòa Nhà Innovation',
    shortDesc: 'Mặt đứng kính phản chiếu hồ nước, cái nôi công nghệ đổi mới.',
    longDesc: 'Tòa nhà Innovation sừng sững bên mặt hồ điều hòa phẳng lặng với cấu trúc kính trắng phản chiếu mây trời tuyệt đẹp. Nơi đây quy tụ hệ thống phòng Lab trí tuệ nhân tạo (AI), IoT, xưởng chế tạo phần cứng và ươm mầm khởi nghiệp công nghệ thông tin. Thiết kế nội thất tối giản, công nghệ kết nối tốc độ cao truyền cảm hứng để vươn tầm trí tuệ ra đấu trường quốc tế.',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Cần Thơ',
    category: 'Không gian kỹ thuật'
  },
  {
    id: 'ho-thien-nga-den',
    title: 'Hồ Súng & Thiên Nga Đen',
    shortDesc: 'Cảnh sắc êm ấm thuần khiết cùng những người bạn thiên nga quý.',
    longDesc: 'Hồ nước điều hòa lớn nhất trung tâm trường vừa là hồ sen vừa nổi bật với quần thể thiên nga đen rực rỡ được nuôi dưỡng cẩn thận. Hình ảnh chim thiên nga đen bơi lội êm đềm trên mặt nước lấp lánh phản chiếu những tòa nhà giảng đường hình khối tạo nên bức tranh thiên nhiên tuyệt mỹ, truyền cảm hứng bình yên và cân bằng cho sinh sinh viên.',
    thumbnail: 'https://images.unsplash.com/photo-1511216113906-8f57bb83e776?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1511216113906-8f57bb83e776?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1511216113906-8f57bb83e776?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Hà Nội',
    category: 'Cảnh quan thiên nhiên'
  },
  {
    id: 'tuong-the-thinker',
    title: 'Tượng "The Thinker"',
    shortDesc: 'Biểu tượng kinh điển thúc đẩy rèn luyện tư duy sâu sắc.',
    longDesc: 'Thừa hưởng tinh túy tri thức nhân loại, bản sao tượng đồng "The Thinker" (Người Suy Tư) của danh sư Auguste Rodin uy nghi tọa lạc trước rặng cây um tùm của khu ký túc xá. Tác phẩm nhắc nhở sinh viên FPT luôn đề cao tinh thần khai phóng tri thức, lắng nghe suy tư nội tại và rèn luyện kỹ năng tư duy phản biện gai góc trước mọi bài toán khó.',
    thumbnail: 'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Đà Nẵng',
    category: 'Tác phẩm điêu khắc'
  },
  {
    id: 'trong-dong-fpt',
    title: 'Trống Đồng Đông Sơn FPT',
    shortDesc: 'Dấu ấn di sản ngàn năm bừng sáng giữa đại lộ thông minh điện tử.',
    longDesc: 'Trống đồng cổ vàng thau nguyên chất đặt tôn nghiêm tại tiền sảnh lớn. Các hoa văn chim lạc, mặt trời tỏa rạng vĩnh cửu như lời khẳng định sâu sắc của Đại học FPT về ý thức bảo tồn quốc túy gia sản Việt Nam bên cạnh nỗ lực tích hợp toàn cầu hóa. Sinh viên học tập công nghệ mũi nhọn nhưng tâm hồn luôn gắn kết chặt chẽ với bản sắc truyền thống cội nguồn.',
    thumbnail: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Quy Nhơn',
    category: 'Kiến trúc'
  },
  {
    id: 'duong-hoa-phong-linh',
    title: 'Đại Lộ Hoa Phong Linh',
    shortDesc: 'Yến tiệc thiên hoa làm choáng ngợp mọi giác quan bước chân lữ khách.',
    longDesc: 'Được tôn vinh là đại lộ nên thơ bậc nhất Hòa Lạc, con đường ôm trọn giảng đường rợp mát những thảm hoa phong linh rực rỡ và đỗ quyên dịu ngọt. Đi dạo dưới cơn mưa hoa vàng ruộm lay nhẹ đón gió mang đến một nguồn cảm xúc sáng tạo mãnh liệt, thăng hoa vẻ đẹp nghệ thuật nên thơ ngay trong môi trường học tập công nghệ thường nhật.',
    thumbnail: 'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'Hà Nội',
    category: 'Cảnh quan thiên nhiên'
  },
  {
    id: 'mat-san-co-fifa',
    title: 'Tổ Hợp Thể Thao Đa Năng',
    shortDesc: 'Nhịp tim bùng cháy, khát vọng tranh tài và dũng khí thể lực xanh.',
    longDesc: 'Khu liên hợp thể thao ĐH FPT bao gồm sân bóng đá tiêu chuẩn cỏ tự nhiên đạt chuẩn, các sân bóng rổ, tennis và khu tự vệ võ thuật Vovinam rực lửa. Đây là nơi nuôi dưỡng những trái tim nhiệt huyết dẻo dai, những giải đấu hừng hực phong trào rèn luyện thân thể để chinh phục sự nghiệp đỉnh cao.',
    thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=400&q=80',
    backgroundImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80'
    ],
    location: 'TP.HCM',
    category: 'Không gian kỹ thuật'
  }
];

export const campusesData: Campus[] = [
  {
    id: 'hn',
    name: 'Đại Học FPT Hà Nội',
    aka: 'Hòa Lạc Campus - Khu Công nghệ cao Hòa Lạc, Thạch Thất, Hà Nội',
    description: 'Nổi danh là khuôn viên sinh thái thông minh thơ mộng bậc nhất cả nước. Hòa Lạc campus nổi tiếng với những rặng hoa lãng mạn, hồ bơi thiên nga đen kiêu sa, sân tập golf hiện đại và hệ thống kiến trúc từng đoạt giải vàng quốc tế danh giá.',
    heroImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80',
    stats: {
      students: '18,500+',
      founded: '2006',
      area: '30 Hécta'
    },
    highlights: ['Hội trường Alpha', 'Tượng Self-Made Man', 'Đại Lộ Hoa Phong Linh', 'Khu Rừng Thông Sĩ Tử']
  },
  {
    id: 'hcm',
    name: 'Đại Học FPT TP. Hồ Chí Minh',
    aka: 'Saigon Innovation Hub - Lô E2a-7, Đường D1 Khu Công nghệ cao, P. Long Thạnh Mỹ, Quận 9',
    description: 'Mang tinh thần năng động cực độ, học xá Sài Gòn sở hữu những đường nét kiến trúc bê tông đúc sẵn bọc cây leo xanh kín kẽ tinh tế, kết hợp khu phức hợp thể thao đa năng cùng trung tâm ươm tạo robot, coder rực lửa khởi nghiệp.',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
    stats: {
      students: '15,000+',
      founded: '2008',
      area: '15 Hécta'
    },
    highlights: ['Tượng Cóc Mascot', 'Tổ hợp Thể Thao Đa Năng', 'Khu Vovinam Đại Sảnh', 'Kệ sách Tri thức mở']
  },
  {
    id: 'dn',
    name: 'Đại Học FPT Đà Nẵng',
    aka: 'FPT City, Hòa Hải, Ngũ Hành Sơn, Đà Nẵng',
    description: 'Học xá bên bờ biển xanh ngắt, giao thoa tuyệt vời giữa nắng gió và cát trắng. Sở hữu tòa nhà xanh sinh thái lượn sóng trập trùng lấy cảm hứng từ đại dương, đem tới một nguồn năng lượng rèn luyện tươi tắn sảng khoái.',
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    stats: {
      students: '8,000+',
      founded: '2012',
      area: '10 Hécta'
    },
    highlights: ['Tượng The Thinker', 'Tòa nhà xanh Ocean-Ring', 'Tổ hợp Không gian biển nghỉ dưỡng', 'Hệ thống AI IoT Sandbox']
  },
  {
    id: 'ct',
    name: 'Đại Học FPT Cần Thơ',
    aka: 'Khu đô thị FPT Diamond, Cần Thơ',
    description: 'Biểu tượng học vấn miền Tây Đông sông nước trữ tình. Tòa nhà học xá tích hợp văn hóa Nam Bộ với đầm sen tỏa ngọc thanh lịch, công viên bóng tùng mát rượi hòa quyện với những phòng máy tính Silicon Valley tối tân.',
    heroImage: 'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=1920&q=80',
    stats: {
      students: '5,500+',
      founded: '2018',
      area: '12 Hécta'
    },
    highlights: ['Tòa nhà Innovation', 'Công viên rặng dừa nhân văn', 'Đầm sen lãng mạn tây đô', 'Trống Đồng FPT Cần Thơ']
  },
  {
    id: 'qn',
    name: 'Đại Học FPT Quy Nhơn',
    aka: 'Khu đô thị An Phú Thịnh, Quy Nhơn, Bình Định',
    description: 'Chuyên khu đào tạo trí tuệ nhân tạo (AI) tầm cỡ châu lục đầu tiên ở Quy Nhơn. Với kiến trúc hoành tráng lấy cảm hứng từ cấu trúc toán học của mạng neuron nhân tạo và thuật toán nhị phân sắc bén.',
    heroImage: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=1920&q=80',
    stats: {
      students: '3,000+',
      founded: '2021',
      area: '8 Hécta'
    },
    highlights: ['Trống Đồng Đông Sơn Cổ', 'Tòa nhà Toán học Neural-Grid', 'Quảng trường trí tuệ số', 'Bể bơi dưỡng chất khoáng']
  }
];
