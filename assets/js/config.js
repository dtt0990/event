/* ============================================================
   CẤU HÌNH WEBSITE | Phòng Marketing THTTEX | Sự kiện
   Sửa file này để đổi thông tin liên hệ, thêm mẫu bao, đổi nhạc.
   ============================================================ */

export const SITE = {
  name: { vi: 'Phòng Marketing THTTEX | Sự kiện', en: 'THTTEX Marketing | Events' },
  owner: 'Thanh Đoàn',
  year: 2026,
  /* Giao thừa Đinh Mùi: 0 giờ ngày 6/2/2027, giờ Việt Nam */
  newYear: '2027-02-06T00:00:00+07:00'
};

export const CONTACT = {
  name: 'Thanh Đoàn',
  role: { vi: 'Phòng Marketing THTTEX', en: 'THTTEX Marketing Department' },
  email: 'thanh.dt@thttextile.com.vn',
  phone: '0986 164 209',
  zalo: '0986164209'
};

/* ------------------------------------------------------------
   BAO LÌ XÌ: mỗi phương án có 3 hình
   front / back : ảnh 3D (mặt trước, mặt sau) dùng để dựng mô hình xoay
   art          : bản artwork 2D dùng để in
   flap         : hình dạng nắp (tỉ lệ theo chiều cao bao)
   patch        : vùng giấy trơn ở mặt sau [x, y, rộng, cao] (0 đến 1)
   palette      : màu tham khảo trên màn hình, lấy từ bản 2D
   foil: 'bright' khi phần ánh kim không phải màu vàng
   ------------------------------------------------------------ */
const P = n => `assets/designs/lx27-${n}`;
export const DESIGNS = [
  {
    id: 'lx27-01', code: 'LX27 01', group: 'red',
    name: { vi: 'Vòng Tròn Thịnh Vượng', en: 'Circle of Prosperity' },
    meaning: {
      vi: 'Những vòng chỉ vàng nối nhau không dứt quanh biểu tượng tám cánh, như một năm tròn đầy và chặng đường phát triển bền vững cứ thế tiếp nối.',
      en: 'Unbroken rings of golden thread circle an eight point emblem, like a year that comes full circle and a path of steady growth that keeps moving forward.'
    },
    motif: {
      vi: 'Vòng chỉ vàng, biểu tượng tám cánh, cành mai vàng, mây cát tường và sóng nước ở chân bao. Nắp vòm mang biểu tượng tám cánh.',
      en: 'Gold thread rings, an eight point emblem, yellow apricot sprigs, lucky clouds and waves along the base. The arched flap carries the emblem.'
    },
    layout: {
      vi: 'Biểu tượng đặt lệch tâm, vòng chỉ ôm trọn nửa thân trước. Mặt sau để thoáng, đủ chỗ ghi lời chúc.',
      en: 'The emblem sits off centre with the rings wrapping half the front. The back stays open, leaving room for a handwritten wish.'
    },
    finish: {
      vi: 'Ép kim vàng cho vòng chỉ, biểu tượng và mai. Dập chìm nhẹ cho sóng nước.',
      en: 'Gold foil for the rings, emblem and blossoms. Light debossing for the waves.'
    },
    tags: { vi: ['Vòng tròn', 'Mai vàng', 'Ép kim vàng'], en: ['Circles', 'Apricot blossom', 'Gold foil'] },
    music: 'assets/audio/lx01.mp3', musicName: { vi: 'Vòng xuân', en: 'Spring Circle' },
    front: P('01') + '-front.jpg', back: P('01') + '-back.jpg', art: P('01') + '-2d.jpg',
    flap: { s: -0.048, d: 0.239, m: 0.017, shape: 'arc' }, patch: [0.05, 0.59, 0.4, 0.12],
    palette: ['#9e030a', '#be5e3f', '#d89a63', '#174b90']
  },
  {
    id: 'lx27-02', code: 'LX27 02', group: 'red',
    name: { vi: 'Sợi Lụa Kết Nối', en: 'Threads of Connection' },
    meaning: {
      vi: 'Những dải lụa vàng đan vào nhau như sợi dệt, nhắc về sự gắn bó lâu bền giữa THTTEX với khách hàng và đối tác.',
      en: 'Golden ribbons interlaced like woven threads, a nod to the lasting bond between THTTEX, its customers and its partners.'
    },
    motif: {
      vi: 'Dải lụa vàng đan chéo, đường viền hoa, sóng nước. Logo THTTEX giữ màu thương hiệu ở cả hai mặt.',
      en: 'Interlaced gold ribbons, outlined blossoms and waves. The THTTEX logo keeps its brand colours on both sides.'
    },
    layout: {
      vi: 'Dải lụa chạy chéo từ góc trên xuống chân bao, tạo nhịp chuyển động. Logo nằm ở khoảng nền đỏ trống.',
      en: 'The ribbons run diagonally from the top corner to the base for a sense of movement. The logo sits in open red space.'
    },
    finish: {
      vi: 'Ép kim vàng cho dải lụa và đường viền hoa. Logo in màu thương hiệu.',
      en: 'Gold foil for the ribbons and blossom outlines. Logo printed in brand colours.'
    },
    tags: { vi: ['Sợi dệt', 'Sóng nước', 'Logo màu'], en: ['Woven threads', 'Waves', 'Brand colours'] },
    music: 'assets/audio/lx02.mp3', musicName: { vi: 'Dệt xuân', en: 'Weaving Spring' },
    front: P('02') + '-front.jpg', back: P('02') + '-back.jpg', art: P('02') + '-2d.jpg',
    flap: { s: -0.024, d: 0.21, m: 0.017, shape: 'arc' }, patch: [0.55, 0.59, 0.4, 0.12],
    palette: ['#9f020c', '#d47941', '#eab679', '#0d4c8f']
  },
  {
    id: 'lx27-03', code: 'LX27 03', group: 'red',
    name: { vi: 'Mai Vàng Phú Quý', en: 'Blooming Fortune' },
    meaning: {
      vi: 'Mai vàng nở rộ trong khung hồi văn, gửi lời chúc một năm đủ đầy và may mắn ngay từ những ngày đầu xuân.',
      en: 'Golden apricot blossoms in full bloom inside a classic fretwork frame, wishing a year of plenty and good luck from its very first days.'
    },
    motif: {
      vi: 'Nhánh mai vàng nổi, khung hồi văn, vòng đan nan quanh logo vàng. Nắp vòm đan nan với nút thắt may mắn.',
      en: 'Raised golden blossoms, a fretwork frame and a woven ring around the gold logo. A woven arched flap with a lucky knot.'
    },
    layout: {
      vi: 'Khung hồi văn chạy viền cả hai mặt. Logo vàng đặt chính giữa vòng đan nan, mai vàng ở hai góc chéo.',
      en: 'The fretwork frame borders both sides. The gold logo sits in the woven ring, with blossoms in opposite corners.'
    },
    finish: {
      vi: 'Ép kim vàng cho khung, mai và logo. Dập nổi cùng màu nền cho vòng đan nan.',
      en: 'Gold foil for the frame, blossoms and logo. Tone on tone embossing for the woven ring.'
    },
    tags: { vi: ['Mai vàng', 'Hồi văn', 'Logo vàng'], en: ['Apricot blossom', 'Fretwork', 'Gold logo'] },
    music: 'assets/audio/lx03.mp3', musicName: { vi: 'Mai nở', en: 'Blossom Morning' },
    front: P('03') + '-front.jpg', back: P('03') + '-back.jpg', art: P('03') + '-2d.jpg',
    flap: { s: 0.02, d: 0.17, m: 0.017, shape: 'arc' }, patch: [0.16, 0.3, 0.65, 0.36],
    palette: ['#9d030c', '#d37e3a', '#f0c174', '#0e4c8e']
  },
  {
    id: 'lx27-04', code: 'LX27 04', group: 'red',
    name: { vi: 'Hoa Đào Đón Lộc', en: 'Peach Blossom Fortune' },
    meaning: {
      vi: 'Đóa đào lớn ôm đồng tiền vàng nơi nhụy, dải lụa vàng uốn quanh, mang lời chúc tài lộc và niềm vui sum vầy ngày Tết.',
      en: 'A great peach blossom cradles a golden coin at its heart, wrapped in a flowing ribbon, wishing good fortune and the joy of reunion at Tết.'
    },
    motif: {
      vi: 'Đóa đào lớn với đồng tiền ở nhụy, nhành đào nhỏ, dải lụa vàng, góc hồi văn. Nắp vòm điểm một bông đào.',
      en: 'A large peach blossom with a coin at its centre, small peach sprigs, a gold ribbon and fretwork corners. A single blossom on the flap.'
    },
    layout: {
      vi: 'Hoa đào là điểm nhấn giữa mặt trước. Mặt sau lặp lại nhành đào và dải lụa ở nửa dưới.',
      en: 'The peach blossom anchors the front. The back repeats a sprig and the ribbon across its lower half.'
    },
    finish: {
      vi: 'In màu cho cánh đào. Ép kim vàng cho dải lụa, đồng tiền và góc hồi văn.',
      en: 'Full colour print for the petals. Gold foil for the ribbon, coin and fretwork corners.'
    },
    tags: { vi: ['Hoa đào', 'Đồng tiền', 'Dải lụa'], en: ['Peach blossom', 'Lucky coin', 'Ribbon'] },
    music: 'assets/audio/lx04.mp3', musicName: { vi: 'Đào hồng', en: 'Peach Pink' },
    front: P('04') + '-front.jpg', back: P('04') + '-back.jpg', art: P('04') + '-2d.jpg',
    flap: { s: -0.025, d: 0.213, m: 0.017, shape: 'arc' }, patch: [0.1, 0.61, 0.4, 0.12],
    palette: ['#a0020b', '#df654c', '#f8c097', '#efa056']
  },
  {
    id: 'lx27-05', code: 'LX27 05', group: 'jade',
    name: { vi: 'Nút Thắt Cát Tường', en: 'Knot of Blessings' },
    meaning: {
      vi: 'Nút thắt may mắn kết từ những dải xanh ngọc mềm mại, chúc mọi mối quan hệ thêm bền chặt và mọi việc hanh thông trong năm mới.',
      en: 'A lucky knot tied from soft jade ribbons, wishing stronger bonds and smooth paths in every undertaking this new year.'
    },
    motif: {
      vi: 'Nút thắt cát tường có tua rua, các lớp sóng xanh ngọc xếp tầng, nụ hoa trắng. Mặt sau là sóng xanh và đường chỉ mảnh.',
      en: 'An auspicious knot with a tassel, layered jade waves and white buds. The back carries waves and fine lines.'
    },
    layout: {
      vi: 'Nút thắt và tua rua đặt giữa thân trước, sóng xanh xếp tầng hai bên. Logo ở phần nền sáng phía trên.',
      en: 'The knot and tassel sit at the centre of the front, with waves layered on both sides. The logo rests on the light area above.'
    },
    finish: {
      vi: 'Ép kim nhũ vàng nhạt cho viền nút thắt. Dập nổi các lớp sóng.',
      en: 'Pale gold foil for the knot outline. Embossing for the wave layers.'
    },
    tags: { vi: ['Xanh ngọc', 'Nút thắt', 'Dập nổi'], en: ['Jade green', 'Lucky knot', 'Embossing'] },
    music: 'assets/audio/lx05.mp3', musicName: { vi: 'Ngọc xuân', en: 'Jade Spring' },
    front: P('05') + '-front.jpg', back: P('05') + '-back.jpg', art: P('05') + '-2d.jpg',
    flap: { s: -0.036, d: 0.241, m: 0.017, shape: 'arc' }, patch: [0.43, 0.32, 0.4, 0.12],
    palette: ['#b9ddb8', '#78bb80', '#117c58', '#549c64']
  },
  {
    id: 'lx27-06', code: 'LX27 06', group: 'jade',
    name: { vi: 'Ngọc Bích Vàng Son', en: 'Emerald and Gold' },
    meaning: {
      vi: 'Mặt trời trống đồng tỏa sáng trên nền ngọc bích, dải lụa vàng cùng nhành mai gợi một mùa xuân sung túc và bản sắc Việt đầy tự hào.',
      en: 'A bronze drum sun shines over deep emerald, with golden ribbons and apricot blossoms evoking a prosperous spring and proud Vietnamese heritage.'
    },
    motif: {
      vi: 'Mặt trời trống đồng, dải lụa vàng, mai vàng, mây cát tường và sóng nước. Nắp vòm mang mặt trời nhỏ.',
      en: 'A bronze drum sun, gold ribbons, apricot blossoms, lucky clouds and waves. A small sun on the arched flap.'
    },
    layout: {
      vi: 'Mặt trời đặt ở nửa trên, dải lụa vàng cắt chéo nửa dưới. Mặt sau giữ nền xanh trơn với lụa và sóng ở chân bao.',
      en: 'The sun sits in the upper half while the ribbon cuts across the lower half. The back keeps a plain green field with ribbon and waves at the base.'
    },
    finish: {
      vi: 'Ép kim vàng cho mặt trời, dải lụa và mai. Nền xanh in phủ mờ.',
      en: 'Gold foil for the sun, ribbons and blossoms. Matte coating on the green ground.'
    },
    tags: { vi: ['Ngọc bích', 'Trống đồng', 'Ép kim vàng'], en: ['Emerald', 'Bronze drum', 'Gold foil'] },
    music: 'assets/audio/lx06.mp3', musicName: { vi: 'Trống xuân', en: 'Spring Drum' },
    front: P('06') + '-front.jpg', back: P('06') + '-back.jpg', art: P('06') + '-2d.jpg',
    flap: { s: -0.026, d: 0.224, m: 0.017, shape: 'arc' }, patch: [0.05, 0.58, 0.4, 0.12],
    palette: ['#03452b', '#dead3d', '#4d6433', '#edc767']
  },
  {
    id: 'lx27-07', code: 'LX27 07', group: 'night',
    name: { vi: 'Pháo Hoa Giao Thừa', en: "New Year's Eve Fireworks" },
    meaning: {
      vi: 'Chùm pháo hoa kết từ những dải lụa vàng, bạc và đỏ bừng sáng giữa nền xanh đêm, như khoảnh khắc giao thừa mở ra một năm rực rỡ.',
      en: 'A burst of gold, silver and red ribbons lights up the midnight blue, like the stroke of midnight opening a brilliant year.'
    },
    motif: {
      vi: 'Pháo hoa bằng dải lụa vàng, bạc, đỏ quanh đồng tiền. Nắp vòm và góc dưới mặt sau có tia pháo nhỏ.',
      en: 'Fireworks of gold, silver and red ribbons around a coin. Small bursts on the flap and the lower corner of the back.'
    },
    layout: {
      vi: 'Pháo hoa bung từ tâm thân trước, logo ở phía trên. Mặt sau để nền xanh đêm thoáng.',
      en: 'The fireworks burst from the centre of the front, with the logo above. The back keeps an open midnight field.'
    },
    finish: {
      vi: 'Ép kim vàng và bạc cho tia pháo. Điểm đỏ in màu, nền xanh đêm in phủ mờ.',
      en: 'Gold and silver foil for the bursts. Red accents in colour print, matte midnight ground.'
    },
    tags: { vi: ['Xanh đêm', 'Pháo hoa', 'Kim vàng bạc'], en: ['Midnight blue', 'Fireworks', 'Gold and silver foil'] },
    music: 'assets/audio/lx07.mp3', musicName: { vi: 'Đêm giao thừa', en: 'Midnight Bells' },
    front: P('07') + '-front.jpg', back: P('07') + '-back.jpg', art: P('07') + '-2d.jpg',
    flap: { s: 0.001, d: 0.201, m: 0.017, shape: 'arc' }, patch: [0.54, 0.56, 0.4, 0.12],
    palette: ['#071c37', '#7e2523', '#936955', '#c9a986']
  },
  {
    id: 'lx27-08', code: 'LX27 08', group: 'night',
    name: { vi: 'Sợi Xanh Vươn Xa', en: 'Weave of Tomorrow' },
    meaning: {
      vi: 'Sắc xanh biển và xanh lá đan thành nút thắt bên vòng hồi văn, gửi lời chúc một năm vững vàng và một tương lai xanh cùng THTTEX.',
      en: 'Ocean blue and leaf green threads tie into a knot beside a fretwork ring, wishing a steady year and a greener future shared with THTTEX.'
    },
    motif: {
      vi: 'Dải sợi xanh dương và xanh lá đan thành nút, vòng hồi văn, logo THTTEX màu trắng. Mặt sau lặp lại dải sợi ở góc dưới.',
      en: 'Blue and green ribbons woven into a knot, a fretwork ring and a white THTTEX logo. The back repeats the ribbons in its lower corner.'
    },
    layout: {
      vi: 'Nút đan chiếm trọn thân trước, logo trắng ở trên cùng. Nắp vòm trơn.',
      en: 'The woven knot fills the front, with the white logo at the top. A plain arched flap.'
    },
    finish: {
      vi: 'In nhũ ánh kim cho các dải sợi, ép kim vàng cho vòng hồi văn.',
      en: 'Metallic ink for the ribbons, gold foil for the fretwork ring.'
    },
    tags: { vi: ['Xanh navy', 'Sợi dệt', 'Phát triển xanh'], en: ['Navy blue', 'Woven threads', 'Green growth'] },
    music: 'assets/audio/lx08.mp3', musicName: { vi: 'Sóng xanh', en: 'Blue Tide' },
    front: P('08') + '-front.jpg', back: P('08') + '-back.jpg', art: P('08') + '-2d.jpg', foil: 'bright',
    flap: { s: -0.035, d: 0.228, m: 0.017, shape: 'arc' }, patch: [0.05, 0.59, 0.4, 0.12],
    palette: ['#02244d', '#065d97', '#188c49', '#13b8d3']
  },
  {
    id: 'lx27-09', code: 'LX27 09', group: 'sky',
    name: { vi: 'Én Báo Xuân Sang', en: 'Swallows of Spring' },
    meaning: {
      vi: 'Đôi chim én bay giữa sóng xanh và hoa trắng, báo tin xuân về và chúc mỗi người một năm nhẹ nhàng, thênh thang.',
      en: 'Swallows glide over blue waves and white blossoms, bringing news of spring and wishing everyone a light, open year ahead.'
    },
    motif: {
      vi: 'Chim én, hoa mơ trắng, sóng xanh nhiều lớp có viền vàng mảnh. Mặt sau là nhành hoa và sóng ở nửa dưới.',
      en: 'Swallows, white plum blossoms and layered blue waves edged in fine gold. The back carries a sprig and waves on its lower half.'
    },
    layout: {
      vi: 'Chim én và hoa trắng ở nửa trên, sóng xanh trải dài nửa dưới. Logo màu thương hiệu trên nền sáng.',
      en: 'Swallows and blossoms fill the upper half, waves stretch across the lower half. The brand colour logo sits on the light ground.'
    },
    finish: {
      vi: 'Ép kim vàng mảnh cho cánh én và viền sóng. Nền in màu xanh trời.',
      en: 'Fine gold foil for the wings and wave edges. Sky blue colour print for the ground.'
    },
    tags: { vi: ['Xanh trời', 'Chim én', 'Hoa trắng'], en: ['Sky blue', 'Swallows', 'White blossoms'] },
    music: 'assets/audio/lx09.mp3', musicName: { vi: 'Én liệng', en: 'Swallow Flight' },
    front: P('09') + '-front.jpg', back: P('09') + '-back.jpg', art: P('09') + '-2d.jpg',
    flap: { s: -0.041, d: 0.248, m: 0.017, shape: 'arc' }, patch: [0.39, 0.38, 0.4, 0.12],
    palette: ['#def1fb', '#a8dff6', '#5ac5eb', '#0b90cf']
  },
  {
    id: 'lx27-10', code: 'LX27 10', group: 'sky',
    name: { vi: 'Chân Trời Tươi Mới', en: 'Fresh Horizon' },
    meaning: {
      vi: 'Dải xanh lá vắt ngang những lớp sóng xanh, đôi én tung cánh về phía trước, như một khởi đầu tươi mới cho hành trình phát triển xanh.',
      en: 'A green ribbon sweeps across layers of blue waves as swallows fly ahead, a fresh start for a journey of green growth.'
    },
    motif: {
      vi: 'Chim én, hoa trắng, dải xanh lá và những lớp sóng xanh trong suốt. Mặt sau trắng với sóng xanh ở góc dưới.',
      en: 'Swallows, white blossoms, a leaf green ribbon and translucent blue waves. A white back with waves in the lower corner.'
    },
    layout: {
      vi: 'Bố cục chéo từ góc dưới trái lên góc trên phải, chừa khoảng trắng phía trên cho logo.',
      en: 'A diagonal composition from lower left to upper right, leaving white space at the top for the logo.'
    },
    finish: {
      vi: 'In màu chuyển sắc cho sóng. Ép kim vàng mảnh cho hoa và viền sóng.',
      en: 'Gradient colour print for the waves. Fine gold foil for the blossoms and wave edges.'
    },
    tags: { vi: ['Trắng xanh', 'Chim én', 'Dải xanh lá'], en: ['White and blue', 'Swallows', 'Green ribbon'] },
    music: 'assets/audio/lx10.mp3', musicName: { vi: 'Chân trời', en: 'Horizon' },
    front: P('10') + '-front.jpg', back: P('10') + '-back.jpg', art: P('10') + '-2d.jpg',
    flap: { s: -0.027, d: 0.222, m: 0.017, shape: 'arc' }, patch: [0.2, 0.52, 0.4, 0.12],
    palette: ['#e5f2f8', '#99dbee', '#49c2e2', '#0886cb']
  }
];

export const GROUPS = {
  red: { vi: 'Đỏ son', en: 'Vermilion' },
  jade: { vi: 'Xanh ngọc', en: 'Jade' },
  night: { vi: 'Xanh đêm', en: 'Midnight' },
  sky: { vi: 'Xanh trời', en: 'Sky' }
};

/* Lời chúc trên tấm thiệp bên trong bao */
export const CARD = {
  vi: { top: 'CUNG CHÚC', big: 'Tân Xuân', l1: 'An Khang', l2: 'Thịnh Vượng', year: 'Xuân Đinh Mùi 2027' },
  en: { top: 'HAPPY', big: 'New Year', l1: 'Health, Peace', l2: 'and Prosperity', year: 'Year of the Goat 2027' }
};

/* Nhạc nền: tự phát rất nhỏ (volume 0 đến 1), mỗi mục một giai điệu.
   Mục Bao lì xì phát nhạc theo phương án đang xem. */
export const MUSIC = {
  volume: 0.12, crossfade: 3,
  sting: 'assets/audio/sting.mp3', stingVolume: 0.5,
  routes: {
    home: 'assets/audio/home.mp3',
    collection: 'assets/audio/lixi.mp3',
    review: 'assets/audio/lixi.mp3',
    game: 'assets/audio/game.mp3',
    calendar: 'assets/audio/calendar.mp3',
    ecard: 'assets/audio/ecard.mp3',
    gallery: 'assets/audio/gallery.mp3',
    feedback: 'assets/audio/feedback.mp3',
    design: 'assets/audio/design.mp3',
    contact: 'assets/audio/contact.mp3'
  }
};
