/* Toàn bộ chữ trên giao diện. Tiếng Việt và tiếng Anh tách riêng hoàn toàn.
   Cụm từ trong <span class="nw"> sẽ không bị ngắt xuống dòng. */
export const T = {
  vi: {
    nav: { home: 'Trang chủ', lixi: 'Bao lì xì Tết', game: 'Mini game sự kiện', calendar: 'Lịch sự kiện', ecard: 'Thiệp chúc Tết', gallery: 'Thư viện khoảnh khắc', feedback: 'Thảo luận và góp ý', design: 'Thiết kế theo nhu cầu', contact: 'Liên hệ' },
    navGroup: { main: 'Khám phá', more: 'Cùng phát triển' },
    menu: 'Mở menu', collapse: 'Thu gọn menu', expand: 'Mở rộng menu',
    soon: 'Sắp ra mắt', open: 'Đang mở', new: 'Mới',
    countTitle: 'Đếm ngược đến Giao thừa', units: ['Ngày', 'Giờ', 'Phút', 'Giây'],
    countDone: 'Chúc cả nhà THTTEX một năm Đinh Mùi bình an, nhà nhà rộn tiếng cười!',
    sideCountLead: 'Còn', sideCountTail: 'ngày nữa là Tết', sideCountBtn: 'Xem bao lì xì',

    home: {
      kick: 'Truyền thông THTTEX | Sự kiện',
      big1: 'Tết', big2: '<span class="nw">Đinh Mùi</span>', year: '2027',
      lead: 'Một năm cùng làm việc, có đồng nghiệp nào bạn vẫn muốn nói lời cảm ơn? Tết này, mời bạn mở một bao lì xì đón lời chúc đầu xuân rồi cùng cả nhà THTTEX chọn mẫu mình thích nhé!',
      cta1: 'Xem bao lì xì 3D', cta2: 'Xem bảng đánh giá',
      heroTip: 'Chạm vào bao để mở · Chạm lên trời để ngắm pháo hoa',
      storyKick: '<span class="nw">Mở một bao,</span> <span class="nw">đón một lời chúc</span>',
      story: [
        ['Xoay nhẹ để ngắm', 'Kéo chiếc bao qua lại, bạn sẽ thấy ánh vàng lướt trên từng đường vân giấy.'],
        ['Mở bao đón lộc', 'Chạm nhẹ vào nắp bao. Tấm thiệp nhỏ sẽ hé lộ lời chúc đầu năm dành cho bạn.'],
        ['Chọn từ 1 đến 5 sao', 'Nếu muốn đổi màu hay thêm một nhành mai, bạn cứ nhắn trong khung chat nhé.']
      ],
      secTitle: '<span class="nw">Tết ở THTTEX</span> <em class="nw">có gì vui?</em>', secSub: 'Hôm nay, mời bạn mở bao lì xì. Những trò chơi và hoạt động mới sẽ lần lượt ra mắt trong năm.',
      topTitle: '<span class="nw">Những mẫu</span> <span class="nw">được cả nhà</span> <em class="nw">yêu thích</em>', topSub: 'Các mẫu được xếp theo số sao trung bình, từ cao xuống thấp.', topAll: 'Xem bảng đánh giá', topEmpty: 'Chưa có lượt chấm nào. Bạn muốn dành những ngôi sao đầu tiên cho mẫu nào?',
      tlTitle: '<span class="nw">Từ ngày tiễn Táo quân</span> <em class="nw">đến Rằm tháng Giêng</em>', tlSub: 'Lịch các mốc truyền thống. Lịch sự kiện nội bộ sẽ cập nhật tại mục Lịch sự kiện.',
      timeline: [
        { d: '30/01/2027', t: 'Ông Công ông Táo', s: '23 tháng Chạp' },
        { d: '05/02/2027', t: 'Tất niên và đêm Giao thừa', s: '29 tháng Chạp' },
        { d: '06/02/2027', t: 'Mùng Một Tết Đinh Mùi', s: 'Thứ Bảy' },
        { d: '20/02/2027', t: 'Rằm tháng Giêng', s: 'Tết Nguyên Tiêu' }
      ]
    },
    cards: {
      lixi: 'Ngắm 10 mẫu lì xì ở chế độ 3D cùng 3 mẫu phiên bản đặc biệt 2027, xem bản in 2D rồi mở bao và chấm sao.',
      game: 'Rủ đồng nghiệp cùng thử tài, từ tiệc tất niên đến ngày khai xuân và những dịp lễ trong năm.',
      calendar: 'Xem tháng này cả nhà mình có hẹn gì.',
      ecard: 'Gửi một tấm thiệp Tết đến người đồng nghiệp đã giúp bạn trong năm qua.',
      gallery: 'Tìm lại một nụ cười quen trong ảnh và video từ những lần mình gặp nhau.',
      feedback: 'Lần tới, bạn muốn chúng mình cùng làm gì? Gửi ý tưởng cho Truyền thông THTTEX nhé.',
      design: 'Cần thiệp mời, phông sân khấu hay video cho sự kiện của phòng bạn? Gửi yêu cầu tại đây.',
      contact: 'Trao đổi trực tiếp với Thanh Đoàn, Truyền thông THTTEX.'
    },

    lixi: {
      kick: 'Bộ sưu tập Tết Đinh Mùi 2027', title: 'Bao lì xì <em>Tết</em>',
      tabs: { stage: 'Phòng trưng bày', collection: 'Bộ sưu tập', ratings: 'Bảng đánh giá', review: 'Mẫu đã chọn', admin: 'Tổng hợp' },
      mode3d: '3D', mode2d: 'Bản in 2D',
      badge: 'BẢN XEM TRƯỚC', hint: 'Kéo để xoay · Chạm vào bao để mở', hint2d: 'Chạm vào hình để phóng to',
      loading: 'Đang chuẩn bị mẫu…', loadFail: 'Chưa tải được hình mẫu. Bạn thử tải lại trang nhé.', noGL: 'Trình duyệt này chưa bật WebGL nên chưa xem được mô hình 3D. Bạn vẫn xem được bản in 2D.',
      openBtn: 'Mở bao nhận lời chúc', closeBtn: 'Cất thiệp vào bao', pick: 'Lưu mẫu', picked: 'Đã lưu',
      vFront: 'Mặt trước', vBack: 'Mặt sau', vTilt: 'Nghiêng',
      zin: 'Phóng to', zout: 'Thu nhỏ', spin: 'Tự xoay', petals: 'Hoa mai rơi', full: 'Toàn màn hình', prev: 'Phương án trước', next: 'Phương án sau',
      option: 'Phương án', motif: 'Họa tiết', layout: 'Bố cục', finish: 'Gợi ý gia công', palette: 'Màu chủ đạo',
      paletteNote: 'Màu trên màn hình chỉ để tham khảo. Khi in, vui lòng dùng thông số CMYK trong file gốc.',
      printNote: 'Bạn đang xem bản mô phỏng. Liên hệ Truyền thông THTTEX để nhận file in CMYK và file vector gốc.',
      view3d: 'Xem 3D', view2d: 'Bản in 2D', special: 'Phiên bản đặc biệt 2027', viewSpecial: 'Xem mẫu', swipe: 'Vuốt nhanh sang trái hoặc phải để đổi mẫu',
      colSub: 'Xoay từng mẫu để ngắm cả hai mặt hoặc chuyển sang bản in 2D để xem bố cục. Chạm vào trái tim để lưu mẫu bạn ưng ý.',
      all: 'Tất cả',
      revSub: 'Danh sách chỉ lưu trên trình duyệt này. Bạn có thể sao chép và gửi cho Thanh Đoàn qua Zalo hoặc email.',
      pickedH: 'Mẫu đã chọn', empty: 'Bạn chưa lưu mẫu nào. Thấy mẫu nào ưng ý, hãy chạm vào trái tim nhé.',
      noteLbl: 'Ghi chú gửi Thanh Đoàn', notePh: 'Bạn cần bao nhiêu chiếc? Muốn đổi màu nhũ hay chỉnh chi tiết nào?',
      copy: 'Sao chép danh sách', clear: 'Xóa danh sách',
      copied: 'Đã sao chép. Bạn dán vào tin nhắn Zalo hoặc email gửi Thanh Đoàn nhé.', copyFail: 'Trình duyệt chặn sao chép tự động. Bạn chọn và sao chép nội dung bên dưới nhé.', nothing: 'Bạn chọn ít nhất một phương án trước nhé.',
      msgHead: 'DANH SÁCH BAO LÌ XÌ TẾT 2027 ĐÃ CHỌN', msgNote: 'Ghi chú', msgFoot: 'Nhờ anh chị gửi file in CMYK và vector gốc của các phương án trên.',
      sendTo: 'Gửi đến',
      wishTitle: 'Lời chúc đầu xuân', wishAgain: 'Mở lời chúc khác', wishClose: 'Cảm ơn nhé',
      cardTop: 'LỜI CHÚC ĐẦU XUÂN', cardBig: '', cardYear: 'Xuân Đinh Mùi 2027'
    },

    rate: {
      ask: 'Bạn chấm mẫu này mấy sao?', yours: 'Bạn đã chấm', yoursN: n => `Bạn đã chấm ${n} sao`, avg: 'Điểm trung bình', votes: 'lượt chấm', noVotes: 'Chưa có lượt chấm',
      star: n => `${n} sao`, labels: ['Chưa ưng', 'Tạm được', 'Khá đẹp', 'Rất đẹp', 'Tuyệt vời'],
      boardKick: 'Bảng đánh giá', boardTitle: '<span class="nw">Mẫu nào</span> <em class="nw">đang dẫn đầu?</em>', boardSub: 'Mỗi lần bạn chấm sao, bảng xếp hạng sẽ cập nhật ngay.',
      overall: 'Điểm chung cả bộ', total: 'Tổng lượt chấm', best: 'Đang dẫn đầu', mostVoted: 'Nhiều lượt chấm nhất',
      rank: 'Hạng', design: 'Phương án', score: 'Điểm', dist: 'Phân bố', rateNow: 'Chấm điểm',
      local: 'Bản này đang hiển thị lượt chấm trên máy của bạn. Kết quả chung sẽ hiện khi web được nối kho dữ liệu.',
      live: 'Dữ liệu chung, cập nhật trực tiếp.'
    },
    assist: {
      title: 'Trợ lý THTTEX', status: 'Luôn sẵn sàng trả lời', fab: 'Hỏi trợ lý', open: 'Mở trợ lý THTTEX', ph: 'Nhập câu hỏi của bạn…',
      teaser: 'Phân vân chưa biết chọn mẫu nào? Hỏi mình nhé!',
      hello: 'Chào bạn! Mình là trợ lý của Truyền thông THTTEX. Bạn có thể hỏi mình về **13 mẫu bao lì xì**, nhờ gợi ý mẫu theo người nhận, xem cách dùng web, lịch Tết, phong tục hay xin một lời chúc. Bạn muốn bắt đầu từ đâu?',
      start: ['Gợi ý mẫu tặng khách hàng', 'Mẫu nào đang dẫn đầu?', 'Còn bao nhiêu ngày đến Tết?', 'Cho mình một lời chúc', 'Bạn làm được gì?'],
      after: ['Gợi ý mẫu cho mình', 'Cho mình một lời chúc', 'Liên hệ admin'],
      afterRate: 'Bạn còn muốn hỏi gì về các mẫu, lịch Tết hay cách dùng web không? Cứ nhắn mình nhé.',
      other: 'Hỏi câu khác', sendAdmin: 'Gửi câu hỏi cho admin', sendThis: 'Gửi câu này cho admin', cancel: 'Thôi, không gửi',
      zalo: 'Nhắn Zalo', mail: 'Gửi email', call: 'Gọi điện',
      askName: 'Bạn cho mình xin tên để anh Thanh Đoàn tiện phản hồi nhé. Bạn có thể bỏ qua nếu không muốn để tên.', noName: 'Không để tên',
      sent: name => `Mình đã chuyển câu hỏi${name ? ' của ' + name : ''} tới anh Thanh Đoàn, Truyền thông THTTEX. Câu trả lời chính xác sẽ được cập nhật sớm nhất. Nếu cần gấp, bạn nhắn Zalo **0986 164 209** hoặc gửi email để được phản hồi trực tiếp.`,
      notSent: 'Bản này chưa nối được kho dữ liệu nên mình chưa gửi được. Bạn nhắn Zalo hoặc gửi email trực tiếp cho anh Thanh Đoàn giúp mình nhé, nội dung đã được điền sẵn trong email.'
    },
    chat: {
      title: 'Trợ lý THTTEX', status: 'Trực tuyến',
      thanks: (n, name) => `Cảm ơn bạn đã dành ${n} sao cho mẫu ${name}!`,
      ask: 'Nếu được chỉnh một chi tiết, bạn sẽ chọn gì? Chọn bên dưới hoặc nhắn cho mình nhé.',
      chips: ['Màu sắc', 'Họa tiết', 'Chữ và logo', 'Bố cục', 'Nhũ và gia công'], none: 'Không cần chỉnh',
      more: 'Bạn muốn chỉnh chỗ nào và chỉnh ra sao? Chẳng hạn, bạn muốn màu đỏ trầm hơn hay nhành mai nhỏ lại?',
      gotIt: 'Mình ghi lại rồi. Bạn còn muốn nhắn thêm gì không?', done: 'Xong rồi',
      askName: 'Mình có thể ghi tên bạn vào phần góp ý để Truyền thông THTTEX tiện trao đổi thêm không?',
      hiName: name => `Cảm ơn ${name}! Mình đã ghi tên bạn cùng lời góp ý.`,
      saved: 'Mình đã chuyển góp ý đến người phụ trách thiết kế. Cảm ơn bạn đã cùng chăm chút cho chiếc bao lì xì năm nay. Chúc bạn đón Tết thật vui!',
      savedNone: 'Cảm ơn bạn đã chấm sao. Chúc bạn một mùa Tết ấm áp bên những người mình thương!',
      offline: 'Bản này chưa nối kho dữ liệu. Bạn bấm sao chép rồi gửi góp ý cho Thanh Đoàn qua Zalo hoặc email giúp mình nhé.',
      copy: 'Sao chép góp ý', copied: 'Đã sao chép',
      ph: 'Nhập tin nhắn…', namePh: 'Nhập tên của bạn…', send: 'Gửi', close: 'Đóng'
    },
    admin: {
      kick: 'Dành cho người phụ trách', title: 'Tổng hợp <em>góp ý</em>',
      sub: 'Toàn bộ góp ý từ khung chat và điểm chấm của từng phương án. Bấm tải về để có file mở được bằng Excel.',
      download: 'Tải file tổng hợp', none: 'Chưa có góp ý nào.', noAccess: 'Mục này chỉ người phụ trách xem được.',
      cols: ['Thời gian', 'Tên', 'Phương án', 'Số sao', 'Nội dung góp ý'],
      saved: 'Đã tải file.', fail: 'Chưa tải được file. Bạn thử lại nhé.'
    },

    game: {
      kick: 'Mini game sự kiện', title: '<span class="nw">Rủ nhau chơi,</span> <em class="nw">cùng đón lộc</em>',
      lead: 'Ai nhớ nhất chuyện công ty năm qua? Ai sẽ hái được lộc đầu xuân? Đây là những trò chơi dự kiến ra mắt theo từng dịp. Đến ngày chơi, bạn chỉ cần mở điện thoại và rủ thêm đồng đội.',
      groups: [
        { k: 'tet', t: 'Tết', items: [['Hái lộc đầu xuân', 'Chạm vào cành mai. Lộc của bạn là một lời chúc hay một món quà bất ngờ?'], ['Rút bao lì xì may mắn', 'Chiếc bao nào khiến bạn chú ý đầu tiên? Chọn bao 3D ấy và mở xem lộc đầu năm.'], ['Ô chữ Tết', 'Từ món ngon trên mâm cỗ đến tục lệ đầu năm, bạn đoán được bao nhiêu ô chữ?']] },
        { k: 'yearend', t: 'Tất niên và Tân niên', items: [['Vòng quay may mắn', 'Cùng đếm ngược trước màn hình lớn. Khi vòng quay dừng lại, ai sẽ là người nhận quà?'], ['Đố vui THTTEX năm qua', 'Thử xem bạn nhớ được bao nhiêu dấu mốc của THTTEX trong năm vừa qua.'], ['Bình chọn gương mặt của năm', 'Đồng nghiệp nào đã tiếp thêm động lực cho bạn năm qua? Hãy dành cho họ một phiếu.'], ['Xin chữ đầu năm', 'Phúc, Lộc hay An? Rút một chữ để xem lời chúc dành cho bạn trong ngày đầu năm.']] },
        { k: 'festival', t: 'Khai xuân và lễ hội trong năm', items: [['Bốc thăm khai xuân', 'Mở đầu ngày đi làm đầu tiên sau Tết bằng một lượt bốc thăm cùng đồng đội.'], ['Thiệp tôn vinh 8/3 và 20/10', 'Ngày 8/3 và 20/10, gửi một tấm thiệp cảm ơn đồng nghiệp nữ vì điều bạn vẫn nhớ họ đã làm cho mình.'], ['Giải đố đèn lồng Trung thu', 'Chọn một chiếc đèn, mở câu đố bên trong rồi thử tài cùng đồng đội dưới trăng rằm.'], ['Đố vui ngày thành lập', 'Từ những ngày đầu đến hôm nay, mỗi câu hỏi mở lại một trang trong câu chuyện THTTEX.']] }
      ]
    },
    calendar: { kick: 'Lịch sự kiện', title: 'Mình <em class="nw">có hẹn</em>', lead: 'Từ buổi tất niên đến lần gặp đầu năm, bạn sẽ biết mình hẹn nhau ở đâu, lúc nào và cần liên hệ ai. Lưu lịch để điện thoại nhắc bạn trước giờ gặp nhé.', feats: [['Dòng thời gian', 'Xem nhanh sự kiện theo tháng và theo mùa.'], ['Chi tiết từng sự kiện', 'Thời gian, địa điểm, trang phục, người phụ trách.'], ['Thêm vào lịch', 'Lưu sự kiện vào lịch điện thoại chỉ với một lần bấm.']] },
    ecard: { kick: 'Thiệp chúc Tết điện tử', title: '<span class="nw">Tết này, bạn muốn</span> <em class="nw">nhắn ai đôi lời?</em>', lead: 'Bạn còn nhớ ai đã ở lại giúp mình cho kịp việc hôm ấy không? Viết đôi dòng kể lại chuyện đó, chọn một mẫu lì xì rồi gửi đường link để người đồng nghiệp ấy tự tay mở thiệp nhé.', feats: [['Chọn mẫu', 'Dùng chính bộ bao lì xì Tết Đinh Mùi.'], ['Viết lời chúc', 'Gợi ý sẵn lời chúc hoặc tự viết theo cách của bạn.'], ['Gửi bằng link', 'Gửi cho đồng nghiệp qua Zalo hoặc email nội bộ.']] },
    gallery: { kick: 'Thư viện khoảnh khắc', title: '<span class="nw">Còn nhớ</span> <em class="nw">hôm ấy không?</em>', lead: 'Có khi chỉ cần nhìn lại một tấm ảnh là nhớ ngay vì sao hôm ấy cả nhóm cười nghiêng ngả. Chọn năm và tên sự kiện để tìm lại những bức ảnh, đoạn phim của chúng mình.', feats: [['Album theo sự kiện', 'Tất niên, Tân niên, Hội nghị, Lễ hội trong năm.'], ['Video tổng kết', 'Những clip ngắn ghi lại không khí từng sự kiện.'], ['Tìm theo năm', 'Lướt nhanh qua hành trình các năm.']] },
    feedback: { kick: 'Thảo luận và góp ý', title: '<span class="nw">Lần tới,</span> <em class="nw">mình thử làm gì khác?</em>', lead: 'Có tiết mục nào bạn muốn xem lại? Có điều gì khiến bạn chưa thật thoải mái? Trong lúc chờ biểu mẫu góp ý, bạn cứ nhắn trực tiếp cho Thanh Đoàn nhé.', feats: [['Góp ý sự kiện', 'Điều bạn thích và điều nên làm khác đi.'], ['Đề xuất ý tưởng', 'Trò chơi, chủ đề hay hoạt động mới.'], ['Bình chọn', 'Cùng chọn phương án cho các sự kiện sắp tới.']] },
    design: {
      kick: 'Thiết kế theo nhu cầu', title: '<span class="nw">Từ tấm thiệp mời</span> <em><span class="nw">đến lúc sân khấu</span> <span class="nw">sáng đèn</span></em>',
      lead: 'Bạn muốn đồng nghiệp nhớ điều gì nhất sau sự kiện của phòng mình? Hãy kể cho Truyền thông THTTEX nghe. Trong lúc chờ biểu mẫu, bạn có thể nhắn Thanh Đoàn để cùng bàn ý tưởng.',
      feats: [['Ấn phẩm sự kiện', 'Backdrop, standee, thiệp mời, bao lì xì, quà tặng.'], ['Ấn phẩm số', 'Banner, ảnh bìa, khung ảnh đại diện, slide.'], ['Video và hình động', 'Clip mở màn, video tổng kết, hiệu ứng trình chiếu.']],
      steps: [['Gửi yêu cầu', 'Mô tả nhu cầu, số lượng và thời hạn.'], ['Trao đổi', 'Thống nhất ý tưởng và phương án.'], ['Thiết kế', 'Nhận bản nháp và góp ý chỉnh sửa.'], ['Bàn giao', 'Nhận file hoàn chỉnh để in hoặc đăng.']], stepsTitle: 'Quy trình dự kiến'
    },
    contact: {
      kick: 'Liên hệ', title: '<span class="nw">Nhắn</span> <em class="nw">chúng tôi nhé</em>',
      lead: 'Bạn đã chọn được mẫu lì xì hay đang ấp ủ một ý tưởng cho sự kiện sắp tới? Chúng tôi sẽ hỗ trợ bạn về file in, thông số kỹ thuật và các yêu cầu thiết kế.',
      email: 'Email', phone: 'Điện thoại', zalo: 'Zalo', zaloBtn: 'Nhắn Zalo', mailBtn: 'Gửi email', callBtn: 'Gọi điện',
      faqTitle: 'Câu hỏi thường gặp',
      faq: [['Làm sao để nhận file in?', 'Gửi mã mẫu, chẳng hạn LX27 03, cho Thanh Đoàn để nhận file CMYK và vector gốc.'], ['Tôi có thể dùng ảnh trên web để in ngay không?', 'Ảnh này chỉ dùng để duyệt mẫu. Hãy dùng file in chính thức từ Truyền thông THTTEX.'], ['Muốn đổi màu hoặc sửa chữ, tôi góp ý ở đâu?', 'Chấm sao cho mẫu bạn đang xem rồi nhắn nội dung cần chỉnh trong khung chat vừa mở.']]
    },
    flipHint: 'Chạm để xem cách chơi',
    soonText: 'Chúng mình đang chuẩn bị những chi tiết cuối cùng. Hẹn bạn sớm trở lại!', planned: 'Dự kiến có',
    backHome: 'Về trang chủ', contactAdmin: 'Liên hệ Truyền thông THTTEX',
    footer: { made: 'Thiết kế và phát triển bởi', rights: 'Bảo lưu mọi quyền.', demo: 'Các mẫu lì xì đang trong giai đoạn duyệt. Bản in chính thức có thể khác hình xem trước.', admin: 'Tổng hợp góp ý' },
    wishes: [
      'Chúc bạn một năm đi đâu cũng bình an, về nhà luôn có người đợi cửa.',
      'Chúc bạn đủ sức khỏe để làm điều mình thích, đủ thảnh thơi để tận hưởng điều mình làm.',
      'Chúc nhà mình rủng rỉnh quanh năm, mở ví thấy tiền, mở cửa thấy người thương.',
      'Mong năm nay nhà mình có thêm nhiều bữa cơm đông đủ, chuyện kể đến hết bữa vẫn còn.',
      'Chúc bạn sớm được báo tin vui về điều mình đã âm thầm cố gắng suốt năm qua.',
      'Chúc bạn gặp người cùng chí hướng, để những ý tưởng hay luôn có người cùng làm.',
      'Chúc bạn đi làm có đồng đội cùng chia việc, tan ca có thời gian cho mình và những người thân yêu.',
      'Chúc bạn đi được đến nơi vẫn hẹn, gặp được người vẫn nhớ và mang về thật nhiều chuyện vui.',
      'Chúc mỗi sáng đến THTTEX, bạn có đồng đội để sẻ chia và một điều đáng mong chờ.',
      'Mong năm nay bạn cũng nhận được nhiều yêu thương như cách bạn vẫn dành cho mọi người.'
    ]
  },

  en: {
    nav: { home: 'Home', lixi: 'Lucky Envelopes', game: 'Event Mini Games', calendar: 'Event Calendar', ecard: 'New Year eCards', gallery: 'Moments Gallery', feedback: 'Ideas and Feedback', design: 'Design on Request', contact: 'Contact' },
    navGroup: { main: 'Explore', more: 'Grow together' },
    menu: 'Open menu', collapse: 'Collapse menu', expand: 'Expand menu',
    soon: 'Coming soon', open: 'Open now', new: 'New',
    countTitle: 'Countdown to Lunar New Year', units: ['Days', 'Hours', 'Minutes', 'Seconds'],
    countDone: 'Happy Year of the Goat, THTTEX! May your home be filled with peace and laughter.',
    sideCountLead: 'Days until Tết', sideCountTail: '', sideCountBtn: 'See the envelopes',

    home: {
      kick: 'THTTEX Communications | Events',
      big1: 'Lunar', big2: '<span class="nw">New Year</span>', year: '2027',
      lead: 'Think of a colleague you’ve been meaning to thank this year. Open a lucky envelope for a Tết wish, then join the rest of the THTTEX team in choosing a favourite!',
      cta1: 'View envelopes in 3D', cta2: 'View ratings',
      heroTip: 'Tap the envelope to open it · Tap the sky for fireworks',
      storyKick: '<span class="nw">An envelope</span> <span class="nw">with a wish inside</span>',
      story: [
        ['Take a closer look', 'Drag the envelope from side to side and watch the gold catch the light against the grain of the paper.'],
        ['Open your envelope', 'Tap the flap and a little card will slide out with a New Year wish for you.'],
        ['Give the design 1 to 5 stars', 'Fancy a different colour or another sprig of apricot blossom? Tell us in the chat.']
      ],
      secTitle: '<span class="nw">What’s on</span> <span class="nw">at THTTEX</span> <em class="nw">this Tết?</em>', secSub: 'Start with a lucky envelope today. More games and activities will follow throughout the year.',
      topTitle: 'Team <em>favourites</em>', topSub: 'Designs are ranked by average star rating, highest first.', topAll: 'View ratings', topEmpty: 'No ratings yet. Which design will get the first stars?',
      tlTitle: '<span class="nw">From Kitchen Gods’ Day</span> <em class="nw">to the first full moon</em>', tlSub: 'Traditional dates for the season. Internal events will appear in the Event Calendar.',
      timeline: [
        { d: '30 Jan 2027', t: 'Kitchen Gods Day', s: '23rd of the 12th lunar month' },
        { d: '5 Feb 2027', t: 'Year end gathering and New Year\'s Eve', s: '29th of the 12th lunar month' },
        { d: '6 Feb 2027', t: 'Lunar New Year\'s Day', s: 'Saturday' },
        { d: '20 Feb 2027', t: 'First Full Moon', s: 'Lantern Festival' }
      ]
    },
    cards: {
      lixi: 'Explore 10 envelopes in 3D plus 3 special 2027 editions, check the 2D previews, then open and rate your favourites.',
      game: 'Challenge your colleagues at the year-end party, on the first day back and at celebrations throughout the year.',
      calendar: 'See what’s coming up this month.',
      ecard: 'Send a Tết card to a colleague who made a difference to your year.',
      gallery: 'Find a familiar smile in photos and videos from past gatherings.',
      feedback: 'What would you like us to do together next time? Share your ideas with the Communications team.',
      design: 'Need invitations, a stage backdrop or a video for your team’s event? Send a request here.',
      contact: 'Get in touch with Thanh Đoàn from THTTEX Communications.'
    },

    lixi: {
      kick: 'Lunar New Year 2027 Collection', title: 'Lucky <em>Envelopes</em>',
      tabs: { stage: 'Showroom', collection: 'Collection', ratings: 'Ratings', review: 'My picks', admin: 'Summary' },
      mode3d: '3D', mode2d: 'Print artwork',
      badge: 'PREVIEW', hint: 'Drag to rotate · Tap the envelope to open', hint2d: 'Tap the image to zoom',
      loading: 'Preparing designs…', loadFail: 'The design images did not load. Please refresh the page.', noGL: 'WebGL is not available in this browser, so the 3D model cannot be shown. The print artwork is still available.',
      openBtn: 'Open for a New Year wish', closeBtn: 'Put the card back', pick: 'Save design', picked: 'Saved',
      vFront: 'Front', vBack: 'Back', vTilt: 'Angled',
      zin: 'Zoom in', zout: 'Zoom out', spin: 'Auto rotate', petals: 'Falling blossoms', full: 'Full screen', prev: 'Previous design', next: 'Next design',
      option: 'Design', motif: 'Motifs', layout: 'Layout', finish: 'Suggested finishing', palette: 'Key colours',
      paletteNote: 'Screen colours are a guide only. For printing, use the CMYK values in the original file.',
      printNote: 'This is a preview. Contact the Communications team for the CMYK print file and original vector artwork.',
      view3d: 'View in 3D', view2d: 'Print artwork', special: '2027 Special Edition', viewSpecial: 'View design', swipe: 'Flick left or right to change design',
      colSub: 'Turn each envelope to see both sides or switch to the 2D preview to check the layout. Tap the heart to save a favourite.',
      all: 'All',
      revSub: 'Your picks are saved only in this browser. Copy the list and send it to Thanh Đoàn via Zalo or email.',
      pickedH: 'My picks', empty: 'No saved designs yet. Tap the heart when one catches your eye.',
      noteLbl: 'Notes for Thanh Đoàn', notePh: 'How many envelopes do you need? Any changes to the foil colour or design?',
      copy: 'Copy list', clear: 'Clear list',
      copied: 'Copied. Paste it into a Zalo message or email to Thanh Đoàn.', copyFail: 'Your browser blocked automatic copying. Select and copy the text below.', nothing: 'Please pick at least one design first.',
      msgHead: 'LUCKY ENVELOPES PICKED | LUNAR NEW YEAR 2027', msgNote: 'Notes', msgFoot: 'Please share the CMYK print files and original vectors for these designs.',
      sendTo: 'Send to',
      wishTitle: 'A New Year wish', wishAgain: 'Open another wish', wishClose: 'Thank you',
      cardTop: 'A NEW YEAR WISH', cardBig: '', cardYear: 'Year of the Goat 2027'
    },

    rate: {
      ask: 'How many stars would you give this design?', yours: 'Your rating', yoursN: n => `Your rating · ${n}/5`, avg: 'Average score', votes: 'ratings', noVotes: 'No ratings yet',
      star: n => `${n} star${n > 1 ? 's' : ''}`, labels: ['Not for me', 'It is fine', 'Quite nice', 'Lovely', 'Outstanding'],
      boardKick: 'Ratings board', boardTitle: '<span class="nw">Which design</span> <em class="nw">is in the lead?</em>', boardSub: 'The rankings update as soon as you rate a design.',
      overall: 'Overall score', total: 'Total ratings', best: 'In the lead', mostVoted: 'Most rated',
      rank: 'Rank', design: 'Design', score: 'Score', dist: 'Distribution', rateNow: 'Rate it',
      local: 'This copy shows ratings saved on your device. Shared results appear once the site is connected to a data store.',
      live: 'Shared data, updated live.'
    },
    assist: {
      title: 'THTTEX Assistant', status: 'Here to help', fab: 'Ask me', open: 'Open the THTTEX assistant', ph: 'Type your question…',
      teaser: 'Not sure which design to pick? Ask me!',
      hello: 'Hello! I am the THTTEX Communications assistant. Ask me about the **13 envelope designs**, get a suggestion for whoever you are giving to, learn how the site works, check Tết dates and customs, or ask for a wish. Where shall we start?',
      start: ['Suggest a design for clients', 'Which design is leading?', 'How many days until Tết?', 'Give me a wish', 'What can you do?'],
      after: ['Suggest a design', 'Give me a wish', 'Contact the admin'],
      afterRate: 'Anything else about the designs, Tết dates or the site? Just ask.',
      other: 'Ask something else', sendAdmin: 'Send my question to the admin', sendThis: 'Send this to the admin', cancel: 'Never mind',
      zalo: 'Zalo', mail: 'Email', call: 'Call',
      askName: 'May I have your name so Thanh Đoàn can reply? You can skip this if you prefer.', noName: 'Skip',
      sent: name => `I have passed your question${name ? ', ' + name + ',' : ''} to Thanh Đoàn in Communications. An accurate answer will follow as soon as possible. If it is urgent, message Zalo **0986 164 209** or send an email for a direct reply.`,
      notSent: 'This copy is not connected to the data store, so I could not send it. Please message Thanh Đoàn on Zalo or by email; the email is pre-filled with your question.'
    },
    chat: {
      title: 'THTTEX assistant', status: 'Online',
      thanks: (n, name) => `Thanks for rating ${name} ${n} out of 5!`,
      ask: 'If you could change one detail, what would it be? Choose below or send me a message.',
      chips: ['Colours', 'Motifs', 'Text and logo', 'Layout', 'Foil and finishing'], none: 'No changes needed',
      more: 'What would you change? A deeper red, perhaps, or a smaller sprig of blossoms?',
      gotIt: 'Got it. Anything else you’d like to add?', done: 'That’s all',
      askName: 'May I add your name to the feedback so the Communications team can follow up?',
      hiName: name => `Thanks, ${name}! I’ve added your name to your feedback.`,
      saved: 'I’ve passed your comments on to the designer. Thanks for helping shape this year’s envelopes. Have a wonderful Tết!',
      savedNone: 'Thanks for voting. Wishing you a warm and happy Tết with the people you love!',
      offline: 'This copy is not connected to a data store yet. Please copy your feedback and send it to Thanh Đoàn by Zalo or email.',
      copy: 'Copy feedback', copied: 'Copied',
      ph: 'Type a message…', namePh: 'Type your name…', send: 'Send', close: 'Close'
    },
    admin: {
      kick: 'For the person in charge', title: 'Feedback <em>summary</em>',
      sub: 'Every piece of feedback from the chat and every score for each design. Download a file that opens in Excel.',
      download: 'Download summary file', none: 'No feedback yet.', noAccess: 'Only the person in charge can view this section.',
      cols: ['Time', 'Name', 'Design', 'Stars', 'Feedback'],
      saved: 'File downloaded.', fail: 'The file could not be downloaded. Please try again.'
    },

    game: {
      kick: 'Event mini games', title: '<span class="nw">Play together,</span> <em class="nw">share the luck</em>',
      lead: 'Who remembers the most about our year? Who’ll get the first lucky pick of spring? Here’s a preview of the games planned for each occasion. When they go live, grab your phone and invite a teammate.',
      groups: [
        { k: 'tet', t: 'Tết', items: [['Spring lucky pick', 'Tap the apricot branch. Will you find a wish or a surprise gift?'], ['Lucky envelope draw', 'Which 3D envelope caught your eye first? Open it to discover your New Year surprise.'], ['Tết crossword', 'From festive dishes to New Year customs, how many clues can you solve?']] },
        { k: 'yearend', t: 'Year-end party and New Year gathering', items: [['Lucky wheel', 'Count down together as the wheel spins on the big screen. Who’ll win when it stops?'], ['THTTEX year in review', 'How many moments from the past year at THTTEX can you recall?'], ['Face of the year', 'Which colleague inspired you this year? Give them your vote.'], ['New Year calligraphy', 'Happiness, prosperity or peace? Draw a character to reveal your New Year wish.']] },
        { k: 'festival', t: 'First day back and festivities', items: [['First day back lucky draw', 'Start your first day back after Tết with a lucky draw alongside your team.'], ['Women’s Day cards', 'On 8 March and 20 October, send a colleague an eCard thanking her for a kindness you still remember.'], ['Mid-Autumn lantern riddles', 'Pick a lantern and challenge your teammates to solve the riddle inside under the full moon.'], ['Anniversary quiz', 'Each question opens a chapter in the THTTEX story, from our earliest days to today.']] }
      ]
    },
    calendar: { kick: 'Event calendar', title: 'Save <em class="nw">the date</em>', lead: 'From the year-end party to our first gathering in spring, find out when and where to meet and whom to contact. Save the date for a reminder.', feats: [['Timeline', 'Browse events by month and by season.'], ['Event details', 'Time, venue, dress code and person in charge.'], ['Add to calendar', 'Save an event to your phone calendar in one tap.']] },
    ecard: { kick: 'New Year eCards', title: '<span class="nw">Who’s on</span> <span class="nw">your mind</span> <em class="nw">this Tết?</em>', lead: 'Remember the colleague who stayed to help you finish on time? Tell them what that meant to you. Choose an envelope and send them the link so they can open the card themselves.', feats: [['Pick a design', 'Use the same Lunar New Year envelope collection.'], ['Write a wish', 'Start from a suggestion or write your own.'], ['Share a link', 'Send it to a colleague via Zalo or company email.']] },
    gallery: { kick: 'Moments gallery', title: 'Remember <em class="nw">that day?</em>', lead: 'Sometimes a single photo brings back exactly what had everyone laughing. Choose a year and an event to find the photos and videos we shared.', feats: [['Albums by event', 'Year end parties, kick offs, conferences and holidays.'], ['Recap videos', 'Short clips that capture the spirit of each event.'], ['Browse by year', 'Scroll through our journey year by year.']] },
    feedback: { kick: 'Ideas and feedback', title: '<span class="nw">What shall</span> <span class="nw">we try</span> <em class="nw">next time?</em>', lead: 'Which act would you love to see again? Was there anything that made you uncomfortable? While the form is in the works, send your thoughts directly to Thanh Đoàn.', feats: [['Event feedback', 'What you enjoyed and what could be done differently.'], ['New ideas', 'Games, themes or activities to try.'], ['Polls', 'Help choose options for upcoming events.']] },
    design: {
      kick: 'Design on request', title: '<span class="nw">From the first invitation</span> <em class="nw">to lights up</em>',
      lead: 'What would you like colleagues to remember about your event? Tell the Communications team about it. While the request form is being prepared, message Thanh Đoàn to talk through your ideas.',
      feats: [['Event print', 'Backdrops, standees, invitations, envelopes and gifts.'], ['Digital', 'Banners, covers, profile frames and slides.'], ['Video and motion', 'Opening clips, recap videos and presentation effects.']],
      steps: [['Send a request', 'Describe the need, quantity and deadline.'], ['Discuss', 'Agree on the idea and the approach.'], ['Design', 'Review drafts and request changes.'], ['Hand over', 'Receive final files for print or posting.']], stepsTitle: 'Planned process'
    },
    contact: {
      kick: 'Contact', title: '<span class="nw">Get in touch</span> <em class="nw">with us</em>',
      lead: 'Picked an envelope or planning an event? We can help with print files, technical specifications and design requests.',
      email: 'Email', phone: 'Phone', zalo: 'Zalo', zaloBtn: 'Message on Zalo', mailBtn: 'Send an email', callBtn: 'Call',
      faqTitle: 'Frequently asked questions',
      faq: [['How do I get print files?', 'Send Thanh Đoàn the design code, such as LX27 03, for the CMYK file and original vector artwork.'], ['Can I print the website image?', 'It’s for review only. Please use the official print file from the Communications team.'], ['Where can I suggest changes to colours or text?', 'Rate the design and leave your suggestions in the chat that opens.']]
    },
    flipHint: 'Tap to see how it works',
    soonText: 'We’re adding the finishing touches. See you soon!', planned: 'What to expect',
    backHome: 'Back to home', contactAdmin: 'Contact Communications',
    footer: { made: 'Designed and developed by', rights: 'All rights reserved.', demo: 'The envelopes are still under review. Final prints may differ from these previews.', admin: 'Feedback summary' },
    wishes: [
      'May you travel safely and always have someone waiting to welcome you home.',
      'May you have the energy to do what you love and the time to enjoy it.',
      'May your wallet be full and the people you love always close at hand.',
      'May your family share more meals this year, with stories that outlast dinner.',
      'May you soon have good news to share about the goal you’ve worked so quietly towards.',
      'May you meet kindred spirits ready to bring your best ideas to life with you.',
      'May you have teammates to share the work and time after your shift for yourself and the people you love.',
      'May you finally take that trip, see the people you miss and come home with stories to tell.',
      'May every morning at THTTEX bring you teammates to count on and something to look forward to.',
      'May the care you give so freely come back to you this year.'
    ]
  }
};
