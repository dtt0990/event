/* Toàn bộ chữ trên giao diện. Tiếng Việt và tiếng Anh tách riêng hoàn toàn. */
export const T = {
  vi: {
    nav: { home: 'Trang chủ', lixi: 'Bao lì xì Tết', game: 'Mini game sự kiện', calendar: 'Lịch sự kiện', ecard: 'Thiệp chúc Tết', gallery: 'Thư viện khoảnh khắc', feedback: 'Thảo luận và góp ý', design: 'Thiết kế theo nhu cầu', contact: 'Liên hệ' },
    navGroup: { main: 'Khám phá', more: 'Cùng phát triển' },
    menu: 'Mở menu', closeMenu: 'Đóng menu', collapse: 'Thu gọn menu', expand: 'Mở rộng menu',
    soon: 'Sắp ra mắt', open: 'Đang mở', new: 'Mới',
    countTitle: 'Đếm ngược Giao thừa', countSub: 'Xuân Đinh Mùi 2027',
    units: ['Ngày', 'Giờ', 'Phút', 'Giây'], unitsShort: ['ngày', 'giờ', 'phút'],
    countDone: 'Chúc mừng năm mới Đinh Mùi 2027',
    sideCountLead: 'Còn', sideCountTail: 'ngày đến Giao thừa', sideCountBtn: 'Xem bao lì xì',

    home: {
      kick: 'Phòng Marketing THTTEX | Sự kiện',
      title: 'Xuân <em class="nw">Đinh Mùi</em><br>2027',
      lead: 'Nơi cả nhà THTTEX cùng đón Tết: ngắm bộ bao lì xì 3D, chơi mini game và gửi những lời chúc đầu xuân.',
      cta1: 'Xem bao lì xì 3D', cta2: 'Khám phá mini game',
      hint: 'Chạm vào bầu trời để bắn pháo hoa',
      secTitle: 'Khám phá <em>các mục</em>', secSub: 'Mỗi mục là một góc nhỏ của mùa sự kiện năm nay. Những mục đang chuẩn bị sẽ lần lượt ra mắt.',
      colTitle: 'Bộ sưu tập <em>bao lì xì</em>', colSub: 'Mười phương án, bốn sắc màu. Chọn một chiếc để xem 3D và mở thử.', colAll: 'Xem toàn bộ',
      tlTitle: 'Những mốc <em>Tết Đinh Mùi</em>', tlSub: 'Lịch các mốc truyền thống. Lịch sự kiện nội bộ sẽ được cập nhật tại mục Lịch sự kiện.',
      timeline: [
        { d: '30/01/2027', t: 'Ông Công ông Táo', s: '23 tháng Chạp' },
        { d: '05/02/2027', t: 'Tất niên và đêm Giao thừa', s: '29 tháng Chạp' },
        { d: '06/02/2027', t: 'Mùng 1 Tết Đinh Mùi', s: 'Thứ Bảy' },
        { d: '20/02/2027', t: 'Rằm tháng Giêng', s: 'Tết Nguyên Tiêu' }
      ]
    },
    cards: {
      lixi: 'Mười phương án bao lì xì xem 3D, mở nắp, bản in 2D và danh sách duyệt.',
      game: 'Trò chơi cho Tết, Tất niên, Tân niên và các dịp lễ trong năm.',
      calendar: 'Mọi sự kiện nội bộ trên một dòng thời gian, dễ theo dõi.',
      ecard: 'Chọn mẫu, viết lời chúc và gửi thiệp Tết bằng một đường link.',
      gallery: 'Ảnh và video các sự kiện qua từng năm.',
      feedback: 'Góp ý để những sự kiện sau thêm trọn vẹn.',
      design: 'Đặt yêu cầu thiết kế ấn phẩm cho sự kiện của phòng ban.',
      contact: 'Kết nối trực tiếp với người phụ trách.'
    },

    lixi: {
      kick: 'Bộ sưu tập Tết Đinh Mùi 2027', title: 'Bao lì xì <em>Tết</em>',
      tabs: { stage: 'Phòng trưng bày', collection: 'Bộ sưu tập', review: 'Danh sách duyệt' },
      mode3d: 'Mô hình 3D', mode2d: 'Bản in 2D',
      badge: 'BẢN DEMO', hint: 'Kéo để xoay · Chạm vào bao để mở', hint2d: 'Bản artwork phẳng dùng để in',
      loading: 'Đang chuẩn bị mẫu…', loadFail: 'Không tải được hình mẫu.', noGL: 'Trình duyệt này chưa bật WebGL nên chưa xem được mô hình 3D. Bạn vẫn xem được bản in 2D.',
      openBtn: 'Mở bao', closeBtn: 'Cất thiệp', pick: 'Chọn phương án này', picked: 'Đã chọn',
      vFront: 'Mặt trước', vBack: 'Mặt sau', vTilt: 'Nghiêng',
      zin: 'Phóng to', zout: 'Thu nhỏ', spin: 'Tự xoay', petals: 'Hoa mai rơi', full: 'Toàn màn hình', prev: 'Phương án trước', next: 'Phương án sau',
      option: 'Phương án', motif: 'Họa tiết', layout: 'Bố cục', finish: 'Gợi ý gia công', palette: 'Màu chủ đạo',
      paletteNote: 'Màu tham khảo trên màn hình, chưa phải thông số CMYK.',
      printNote: 'Bản trên web là ảnh xem trước. File in CMYK và vector gốc: liên hệ admin.',
      demoNote: 'Hình ảnh là bản demo mô phỏng. Liên hệ admin để xem file vector gốc trước khi in.',
      view3d: 'Xem 3D', view2d: 'Bản in 2D',
      colSub: 'Mỗi phương án có mô hình 3D để ngắm và bản artwork 2D để in. Bấm trái tim để đưa vào danh sách duyệt.',
      all: 'Tất cả',
      revSub: 'Danh sách lưu ngay trên trình duyệt của bạn. Sao chép rồi gửi admin qua email hoặc Zalo.',
      pickedH: 'Phương án đã chọn', empty: 'Chưa có phương án nào. Bấm trái tim ở mẫu bạn thích.',
      noteLbl: 'Ghi chú cho admin', notePh: 'Ví dụ: số lượng, màu nhũ, góp ý chỉnh sửa',
      copy: 'Sao chép để gửi admin', clear: 'Xóa danh sách',
      copied: 'Đã sao chép. Dán vào email hoặc tin nhắn Zalo gửi admin.', copyFail: 'Trình duyệt chặn sao chép tự động. Hãy chọn và sao chép nội dung bên dưới.', nothing: 'Hãy chọn ít nhất một phương án trước.',
      msgHead: 'DANH SÁCH BAO LÌ XÌ TẾT 2027 ĐÃ CHỌN', msgNote: 'Ghi chú', msgFoot: 'Đề nghị gửi file in CMYK và vector gốc của các phương án trên.',
      sendTo: 'Gửi đến'
    },

    game: {
      kick: 'Mini game sự kiện', title: 'Vui hết mình, <em>lộc đầy tay</em>',
      lead: 'Các trò chơi nhỏ cho từng dịp trong năm, chơi ngay trên điện thoại. Đây là danh sách ý tưởng, từng trò sẽ ra mắt theo mùa sự kiện.',
      groups: [
        { k: 'tet', t: 'Tết', items: [
          ['Hái lộc đầu xuân', 'Chạm vào cành mai để nhận một lời chúc hoặc phần quà may mắn.'],
          ['Rút bao lì xì may mắn', 'Chọn một chiếc bao 3D, mở ra xem lộc đầu năm của bạn.'],
          ['Ô chữ Tết', 'Giải ô chữ về phong tục, món ăn và những điều quen thuộc ngày Tết.'] ] },
        { k: 'yearend', t: 'Tất niên', items: [
          ['Vòng quay may mắn', 'Bốc thăm trúng thưởng ngay trên màn hình lớn của buổi tiệc.'],
          ['Đố vui THTTEX năm qua', 'Những câu hỏi về các dấu mốc của công ty trong năm.'],
          ['Bình chọn gương mặt của năm', 'Cùng bình chọn những đồng nghiệp truyền cảm hứng.'] ] },
        { k: 'newyear', t: 'Tân niên', items: [
          ['Xin chữ đầu năm', 'Rút ngẫu nhiên một chữ như Phúc, Lộc, An kèm lời chúc riêng.'],
          ['Bốc thăm khai xuân', 'Lượt bốc thăm mở hàng cho ngày làm việc đầu tiên của năm.'] ] },
        { k: 'festival', t: 'Lễ hội trong năm', items: [
          ['Thiệp tôn vinh 8/3 và 20/10', 'Gửi lời cảm ơn đến các đồng nghiệp nữ bằng thiệp điện tử.'],
          ['Giải đố đèn lồng Trung thu', 'Mỗi chiếc đèn lồng là một câu đố vui.'],
          ['Đố vui ngày thành lập', 'Ôn lại hành trình của THTTEX qua từng câu hỏi.'] ] }
      ]
    },
    calendar: {
      kick: 'Lịch sự kiện', title: 'Một năm, <em>nhiều dấu mốc</em>',
      lead: 'Toàn bộ sự kiện nội bộ trong mùa Tết và cả năm sẽ nằm trên một dòng thời gian: ngày giờ, địa điểm, người phụ trách và nhắc lịch.',
      feats: [['Dòng thời gian', 'Xem nhanh sự kiện theo tháng và theo mùa.'], ['Chi tiết từng sự kiện', 'Thời gian, địa điểm, trang phục, người phụ trách.'], ['Thêm vào lịch', 'Lưu sự kiện vào lịch điện thoại chỉ với một lần bấm.']]
    },
    ecard: {
      kick: 'Thiệp chúc Tết điện tử', title: 'Lời chúc <em>gói trong bao đỏ</em>',
      lead: 'Chọn một mẫu bao lì xì, viết lời chúc của riêng bạn và gửi đi bằng một đường link. Người nhận sẽ tự mở bao và đọc thiệp.',
      feats: [['Chọn mẫu', 'Dùng chính bộ bao lì xì Tết Đinh Mùi.'], ['Viết lời chúc', 'Gợi ý sẵn lời chúc hoặc tự viết theo cách của bạn.'], ['Gửi bằng link', 'Chia sẻ qua Zalo, email hoặc mạng xã hội.']]
    },
    gallery: {
      kick: 'Thư viện khoảnh khắc', title: 'Giữ lại <em>những nụ cười</em>',
      lead: 'Ảnh và video các sự kiện của THTTEX, xếp theo từng năm và từng dịp, để ai cũng tìm lại được khoảnh khắc của mình.',
      feats: [['Album theo sự kiện', 'Tất niên, Tân niên, Hội nghị, Lễ hội trong năm.'], ['Video tổng kết', 'Những clip ngắn ghi lại không khí từng sự kiện.'], ['Tìm theo năm', 'Lướt nhanh qua hành trình các năm.']]
    },
    feedback: {
      kick: 'Thảo luận và góp ý', title: 'Cùng nhau <em>làm tốt hơn</em>',
      lead: 'Mỗi ý kiến đều giúp những sự kiện sau thêm trọn vẹn. Biểu mẫu góp ý đang được chuẩn bị. Trong lúc chờ, bạn có thể gửi trực tiếp cho admin.',
      feats: [['Góp ý sự kiện', 'Điều bạn thích và điều nên làm khác đi.'], ['Đề xuất ý tưởng', 'Trò chơi, chủ đề hay hoạt động mới.'], ['Bình chọn', 'Cùng chọn phương án cho các sự kiện sắp tới.']]
    },
    design: {
      kick: 'Thiết kế theo nhu cầu', title: 'Ý tưởng của bạn, <em>thiết kế của chúng tôi</em>',
      lead: 'Phòng ban cần ấn phẩm cho sự kiện? Biểu mẫu đặt yêu cầu đang được chuẩn bị. Trong lúc chờ, hãy liên hệ admin để trao đổi.',
      feats: [['Ấn phẩm sự kiện', 'Backdrop, standee, thiệp mời, bao lì xì, quà tặng.'], ['Ấn phẩm số', 'Banner, ảnh bìa, khung ảnh đại diện, slide.'], ['Video và hình động', 'Clip mở màn, video tổng kết, hiệu ứng trình chiếu.']],
      steps: [['Gửi yêu cầu', 'Mô tả nhu cầu, số lượng và thời hạn.'], ['Trao đổi', 'Thống nhất ý tưởng và phương án.'], ['Thiết kế', 'Nhận bản nháp và góp ý chỉnh sửa.'], ['Bàn giao', 'Nhận file hoàn chỉnh để in hoặc đăng.']],
      stepsTitle: 'Quy trình dự kiến'
    },
    contact: {
      kick: 'Liên hệ', title: 'Luôn sẵn sàng <em>kết nối</em>',
      lead: 'Cần file vector gốc, thông số in, góp ý mẫu hay hỗ trợ cho sự kiện, hãy liên hệ trực tiếp.',
      email: 'Email', phone: 'Điện thoại', zalo: 'Zalo', zaloBtn: 'Nhắn Zalo', mailBtn: 'Gửi email', callBtn: 'Gọi điện',
      faqTitle: 'Câu hỏi thường gặp',
      faq: [
        ['Làm sao để có file in bao lì xì?', 'Gửi mã phương án (ví dụ LX27 03) cho admin để nhận file CMYK và vector gốc.'],
        ['Hình trên web có phải bản in cuối cùng?', 'Chưa. Mọi hình trên web là bản demo mô phỏng để duyệt mẫu.'],
        ['Tôi muốn góp ý chỉnh màu hoặc chữ?', 'Ghi chú trong Danh sách duyệt, bấm sao chép rồi gửi admin qua email hoặc Zalo.']
      ]
    },
    soonTitle: 'Đang chuẩn bị', soonText: 'Mục này đang được hoàn thiện và sẽ ra mắt trong thời gian tới.', planned: 'Dự kiến có',
    backHome: 'Về trang chủ', contactAdmin: 'Liên hệ admin',
    footer: { made: 'Thiết kế và phát triển bởi', rights: 'Bảo lưu mọi quyền.', demo: 'Hình ảnh bao lì xì là bản demo, chưa phải bản in chính thức.' },
    music: 'Nhạc nền'
  },

  en: {
    nav: { home: 'Home', lixi: 'Lucky Envelopes', game: 'Event Mini Games', calendar: 'Event Calendar', ecard: 'New Year eCards', gallery: 'Moments Gallery', feedback: 'Ideas and Feedback', design: 'Design on Request', contact: 'Contact' },
    navGroup: { main: 'Explore', more: 'Grow together' },
    menu: 'Open menu', closeMenu: 'Close menu', collapse: 'Collapse menu', expand: 'Expand menu',
    soon: 'Coming soon', open: 'Open now', new: 'New',
    countTitle: 'Countdown to Lunar New Year', countSub: 'Year of the Goat 2027',
    units: ['Days', 'Hours', 'Minutes', 'Seconds'], unitsShort: ['days', 'hrs', 'min'],
    countDone: 'Happy Lunar New Year 2027',
    sideCountLead: '', sideCountTail: 'days to Lunar New Year', sideCountBtn: 'See the envelopes',

    home: {
      kick: 'THTTEX Marketing | Events',
      title: 'Spring <em class="nw">of the Goat</em><br>2027',
      lead: 'Where the THTTEX family welcomes Lunar New Year: explore our 3D lucky envelopes, play mini games and share the first wishes of spring.',
      cta1: 'View envelopes in 3D', cta2: 'Explore mini games',
      hint: 'Tap the sky to launch fireworks',
      secTitle: 'Explore <em>the sections</em>', secSub: 'Each section is a small corner of this year\'s event season. Those still in preparation will open one by one.',
      colTitle: 'The <em>lucky envelope</em> collection', colSub: 'Ten options in four colours. Choose one to view in 3D and open it.', colAll: 'See them all',
      tlTitle: 'Lunar New Year <em>milestones</em>', tlSub: 'Traditional dates for the season. Internal events will be listed in the Event Calendar.',
      timeline: [
        { d: '30 Jan 2027', t: 'Kitchen Gods Day', s: '23rd of the 12th lunar month' },
        { d: '5 Feb 2027', t: 'Year end gathering and New Year\'s Eve', s: '29th of the 12th lunar month' },
        { d: '6 Feb 2027', t: 'Lunar New Year\'s Day', s: 'Saturday' },
        { d: '20 Feb 2027', t: 'First Full Moon', s: 'Lantern Festival' }
      ]
    },
    cards: {
      lixi: 'Ten envelope options to explore in 3D, open, see as print artwork and shortlist.',
      game: 'Games for Lunar New Year, year end parties, new year kick offs and holidays.',
      calendar: 'Every internal event on one easy timeline.',
      ecard: 'Pick a design, write a wish and send a New Year card with one link.',
      gallery: 'Photos and videos from our events, year after year.',
      feedback: 'Share ideas that make our next events even better.',
      design: 'Request event designs for your department.',
      contact: 'Reach the person in charge directly.'
    },

    lixi: {
      kick: 'Lunar New Year 2027 Collection', title: 'Lucky <em>Envelopes</em>',
      tabs: { stage: 'Showroom', collection: 'Collection', review: 'Review list' },
      mode3d: '3D model', mode2d: 'Print artwork',
      badge: 'DEMO', hint: 'Drag to rotate · Tap the envelope to open', hint2d: 'Flat artwork for printing',
      loading: 'Preparing designs…', loadFail: 'Could not load the design images.', noGL: 'WebGL is not available in this browser, so the 3D model cannot be shown. The print artwork is still available.',
      openBtn: 'Open envelope', closeBtn: 'Put card back', pick: 'Pick this option', picked: 'Picked',
      vFront: 'Front', vBack: 'Back', vTilt: 'Angled',
      zin: 'Zoom in', zout: 'Zoom out', spin: 'Auto rotate', petals: 'Falling blossoms', full: 'Full screen', prev: 'Previous option', next: 'Next option',
      option: 'Option', motif: 'Motifs', layout: 'Layout', finish: 'Suggested finishing', palette: 'Key colours',
      paletteNote: 'Screen reference colours, not CMYK values.',
      printNote: 'The web shows a preview image. For CMYK print files and original vectors, contact the admin.',
      demoNote: 'All images are rendered demos. Contact the admin to see the original vector files before printing.',
      view3d: 'View in 3D', view2d: 'Print artwork',
      colSub: 'Each option comes with a 3D model to explore and a flat 2D artwork for printing. Tap the heart to add it to your review list.',
      all: 'All',
      revSub: 'Your list stays in this browser. Copy it and send it to the admin by email or Zalo.',
      pickedH: 'Options picked', empty: 'Nothing picked yet. Tap the heart on a design you like.',
      noteLbl: 'Notes for the admin', notePh: 'For example: quantity, foil colour, requested changes',
      copy: 'Copy for the admin', clear: 'Clear list',
      copied: 'Copied. Paste it into an email or Zalo message to the admin.', copyFail: 'Your browser blocked automatic copying. Select and copy the text below.', nothing: 'Please pick at least one option first.',
      msgHead: 'LUCKY ENVELOPES PICKED | LUNAR NEW YEAR 2027', msgNote: 'Notes', msgFoot: 'Please share the CMYK print files and original vectors for these options.',
      sendTo: 'Send to'
    },

    game: {
      kick: 'Event mini games', title: 'Play hard, <em>win luck</em>',
      lead: 'Small games for every occasion of the year, played right on your phone. This is our idea list, and each game will launch with its season.',
      groups: [
        { k: 'tet', t: 'Lunar New Year', items: [
          ['Picking spring luck', 'Tap the apricot branch to receive a wish or a lucky gift.'],
          ['Lucky envelope draw', 'Choose a 3D envelope and open it to see your fortune.'],
          ['New Year crossword', 'Solve clues about customs, food and festive traditions.'] ] },
        { k: 'yearend', t: 'Year end party', items: [
          ['Lucky wheel', 'A prize draw spun live on the party screen.'],
          ['THTTEX year in review quiz', 'Questions about the company\'s milestones this year.'],
          ['Face of the year', 'Vote for the colleagues who inspired us most.'] ] },
        { k: 'newyear', t: 'New year kick off', items: [
          ['First calligraphy of the year', 'Draw a character such as Fortune, Prosperity or Peace with a personal wish.'],
          ['Opening day draw', 'A lucky draw to start the first working day of the year.'] ] },
        { k: 'festival', t: 'Holidays through the year', items: [
          ['Women\'s Day cards', 'Thank our female colleagues on 8 March and 20 October with eCards.'],
          ['Mid Autumn lantern riddles', 'Every lantern hides a fun riddle.'],
          ['Founding day quiz', 'Revisit the THTTEX journey one question at a time.'] ] }
      ]
    },
    calendar: {
      kick: 'Event calendar', title: 'One year, <em>many milestones</em>',
      lead: 'Every internal event of the season and the year on a single timeline: date, time, venue, person in charge and reminders.',
      feats: [['Timeline', 'Browse events by month and by season.'], ['Event details', 'Time, venue, dress code and person in charge.'], ['Add to calendar', 'Save an event to your phone calendar in one tap.']]
    },
    ecard: {
      kick: 'New Year eCards', title: 'A wish <em>inside a red envelope</em>',
      lead: 'Choose a lucky envelope design, write your own wish and send it with a link. The recipient opens the envelope and reads the card.',
      feats: [['Pick a design', 'Use the same Lunar New Year envelope collection.'], ['Write a wish', 'Start from a suggestion or write your own.'], ['Share a link', 'Send it by Zalo, email or social media.']]
    },
    gallery: {
      kick: 'Moments gallery', title: 'Keeping <em>every smile</em>',
      lead: 'Photos and videos from THTTEX events, sorted by year and occasion, so everyone can find their moment again.',
      feats: [['Albums by event', 'Year end parties, kick offs, conferences and holidays.'], ['Recap videos', 'Short clips that capture the spirit of each event.'], ['Browse by year', 'Scroll through our journey year by year.']]
    },
    feedback: {
      kick: 'Ideas and feedback', title: 'Better, <em>together</em>',
      lead: 'Every opinion helps make our next events more complete. The feedback form is in preparation. Meanwhile, you can write to the admin directly.',
      feats: [['Event feedback', 'What you enjoyed and what could be done differently.'], ['New ideas', 'Games, themes or activities to try.'], ['Polls', 'Help choose options for upcoming events.']]
    },
    design: {
      kick: 'Design on request', title: 'Your idea, <em>our design</em>',
      lead: 'Does your department need materials for an event? The request form is in preparation. Meanwhile, contact the admin to talk it through.',
      feats: [['Event print', 'Backdrops, standees, invitations, envelopes and gifts.'], ['Digital', 'Banners, covers, profile frames and slides.'], ['Video and motion', 'Opening clips, recap videos and presentation effects.']],
      steps: [['Send a request', 'Describe the need, quantity and deadline.'], ['Discuss', 'Agree on the idea and the approach.'], ['Design', 'Review drafts and request changes.'], ['Hand over', 'Receive final files for print or posting.']],
      stepsTitle: 'Planned process'
    },
    contact: {
      kick: 'Contact', title: 'Always ready <em>to connect</em>',
      lead: 'For original vector files, print specifications, design feedback or event support, get in touch directly.',
      email: 'Email', phone: 'Phone', zalo: 'Zalo', zaloBtn: 'Message on Zalo', mailBtn: 'Send an email', callBtn: 'Call',
      faqTitle: 'Frequently asked questions',
      faq: [
        ['How do I get the envelope print files?', 'Send the option code (for example LX27 03) to the admin to receive the CMYK file and original vectors.'],
        ['Are the images on this site the final print?', 'Not yet. Every image here is a rendered demo for review.'],
        ['I want to suggest a colour or text change.', 'Add a note in the Review list, copy it and send it to the admin by email or Zalo.']
      ]
    },
    soonTitle: 'In preparation', soonText: 'This section is being finished and will launch soon.', planned: 'What to expect',
    backHome: 'Back to home', contactAdmin: 'Contact the admin',
    footer: { made: 'Designed and developed by', rights: 'All rights reserved.', demo: 'Envelope images are demos, not final print artwork.' },
    music: 'Background music'
  }
};
