/* ============================================================
   KHO TRI THỨC CỦA TRỢ LÝ THTTEX
   Mỗi ý định (intent) gồm: id, từ khóa (kw), câu trả lời song ngữ, gợi ý tiếp (chips).
   Từ khóa viết không dấu hoặc có dấu đều được; "tu khoa:3" nghĩa là trọng số 3.
   Muốn thêm kiến thức: sao chép một khối, đổi id, từ khóa và câu trả lời.
   Câu trả lời hỗ trợ **in đậm**, xuống dòng và liên kết [chữ](#dia-chi).
   ============================================================ */

/* Từ đồng nghĩa: các cách nói khác nhau được gộp về một từ gốc (bên phải) */
export const SYN = [
  [['so dien thoai', 'sdt', 'hotline', 'goi dien', 'phone number'], 'lienhe'],
  [['bao li xi', 'bao lixi', 'li xi', 'lixi', 'phong bao', 'bao do', 'bao mung tuoi', 'hong bao', 'red envelope', 'red envelopes', 'lucky envelope', 'lucky envelopes', 'envelope', 'envelopes'], 'lixi'],
  [['phuong an', 'mau bao', 'design', 'designs', 'mau thiet ke'], 'mau'],
  [['cam on', 'thanks', 'thank you', 'thank', 'tks', 'thanks you', 'thx', 'cam on ban', 'cam on nhieu'], 'camon'],
  [['xin chao', 'chao ban', 'chao', 'hello', 'hi', 'hey', 'alo', 'helo', 'hii', 'good morning', 'good afternoon'], 'chao'],
  [['ep kim', 'nhu vang', 'gold foil', 'foil', 'kim vang', 'ep nhu', 'nhu bac', 'kim bac', 'in nhu', 'co nhu', 'nhu kim', 'ep nhu vang'], 'epkim'],
  [['y nghia', 'y ngia', 'y nghi', 'y nhia', 'ynghia', 'thong diep', 'meaning', 'means', 'mean', 'tuong trung', 'bieu tuong cho', 'noi len dieu gi', 'muon noi gi'], 'ynghia'],
  [['goi y', 'de xuat', 'nen chon', 'nen lay', 'nen dung', 'chon giup', 'chon dum', 'tu van', 'recommend', 'recommendation', 'suggest', 'suggestion', 'phu hop', 'hop voi', 'thich hop', 'hop nhat', 'should i choose', 'which one should'], 'goiy'],
  [['danh gia', 'cham diem', 'cham sao', 'binh chon', 'rating', 'ratings', 'rate', 'vote', 'votes', 'so sao', 'diem so', 'stars', 'star'], 'chamsao'],
  [['file in', 'ban in', 'file goc', 'vector', 'cmyk', 'print file', 'print files', 'artwork', 'in an', 'printing', 'print'], 'filein'],
  [['3 d', 'ba chieu'], '3d'],
  [['2 d', 'hai chieu', 'ban phang', 'hinh phang'], '2d'],
  [['lien he', 'contact', 'zalo', 'email', 'e mail', 'mail', 'nhan tin'], 'lienhe'],
  [['mini game', 'minigame', 'tro choi', 'game', 'games', 'choi game'], 'minigame'],
  [['loi chuc', 'cau chuc', 'chuc tet', 'wish', 'wishes', 'greeting', 'greetings', 'chuc mung nam moi'], 'loichuc'],
  [['giao thua', 'new year s eve', 'new year eve', 'nye', 'dem 30'], 'giaothua'],
  [['ong cong ong tao', 'ong tao', 'tao quan', 'kitchen god', 'kitchen gods', '23 thang chap', 'cung ong tao'], 'ongtao'],
  [['ram thang gieng', 'tet nguyen tieu', 'full moon', 'first full moon', 'ram gieng'], 'ramgieng'],
  [['mung 1', 'mung mot', 'mung1', 'ngay dau nam', 'new year day', 'first day of tet', 'mong 1', 'mong mot'], 'mungmot'],
  [['tat nien', 'year end party', 'year end', 'tiec cuoi nam', 'tiec tat nien'], 'tatnien'],
  [['tan nien', 'khai xuan', 'first day back', 'new year gathering', 'ngay di lam dau tien', 'khai truong'], 'tannien'],
  [['bao lau nua', 'bao nhieu ngay', 'con may ngay', 'con bao nhieu ngay', 'how many days', 'how long until', 'dem nguoc', 'countdown', 'may ngay nua', 'con bao lau'], 'demnguoc'],
  [['xoay', 'rotate', 'quay', 'spin', 'turn around', 'xoay tron'], 'xoay'],
  [['mat sau', 'back side', 'the back', 'mat lung', 'phia sau'], 'matsau'],
  [['mat truoc', 'front side', 'the front'], 'mattruoc'],
  [['trai tim', 'yeu thich', 'heart', 'favorite', 'favourite', 'favourites', 'favorites', 'luu lai', 'luu mau', 'save'], 'luu'],
  [['dien thoai', 'mobile', 'phone', 'smartphone', 'iphone', 'android', 'ipad', 'may tinh bang'], 'dienthoai'],
  [['tieng anh', 'english'], 'tienganh'],
  [['tieng viet', 'vietnamese'], 'tiengviet'],
  [['nhac nen', 'nhac', 'music', 'am thanh', 'sound', 'bai hat'], 'nhac'],
  [['bi loi', 'gap loi', 'bao loi', 'loi web', 'web loi', 'loi 3d', 'loi trang', 'bug', 'khong hien', 'khong chay', 'khong load', 'trang trang', 'man hinh trang', 'khong xem duoc', 'error', 'broken', 'khong mo duoc', 'dung hinh', 'bi lag', 'lag', 'giat', 'load cham', 'khong thay', 'not working', 'doesn t work', 'blank'], 'webloi'],
  [['tran hiep thanh', 'thttex', 'cong ty'], 'congty'],
  [['admin', 'quan tri', 'nguoi phu trach', 'thanh doan'], 'admin'],
  [['phien ban dac biet', 'dac biet', 'special edition', 'special', 'mau cua nam 2027', 'mau nam 2027'], 'dacbiet']
];

/* Tên gọi khác của từng mẫu (số thứ tự từ 1 đến 13) */
export const DESIGN_ALIASES = {
  1: ['vong tron thinh vuong', 'vong tron', 'circle of prosperity', 'circle', 'thinh vuong'],
  2: ['soi lua ket noi', 'soi lua', 'threads of connection', 'threads', 'ket noi'],
  3: ['mai vang phu quy', 'mai vang', 'blooming fortune', 'phu quy'],
  4: ['hoa dao don loc', 'hoa dao', 'peach blossom fortune', 'peach blossom', 'don loc'],
  5: ['nut that cat tuong', 'cat tuong', 'knot of blessings'],
  6: ['ngoc bich vang son', 'ngoc bich', 'vang son', 'emerald and gold', 'emerald', 'trong dong'],
  7: ['phao hoa giao thua', 'phao hoa', 'new year s eve fireworks', 'fireworks'],
  8: ['soi xanh vuon xa', 'soi xanh', 'vuon xa', 'weave of tomorrow', 'weave'],
  9: ['en bao xuan sang', 'en bao xuan', 'bao xuan', 'swallows of spring'],
  10: ['chan troi tuoi moi', 'chan troi', 'fresh horizon', 'horizon'],
  11: ['en lieng sac xuan', 'en lieng', 'sac xuan', 'swallows in spring aqua', 'swallows in aqua'],
  12: ['nut that ngoc lam', 'ngoc lam', 'aqua knot of blessings', 'aqua knot'],
  13: ['vong song don xuan', 'vong song', 'spring wave', 'wave']
};

/* Người nhận lì xì, dùng để gợi ý mẫu và lời chúc */
export const AUDIENCE = {
  customer: ['khach hang', 'doi tac', 'nha cung cap', 'customer', 'customers', 'client', 'clients', 'partner', 'partners', 'buyer'],
  boss: ['sep', 'lanh dao', 'ban giam doc', 'giam doc', 'truong phong', 'quan ly', 'cap tren', 'boss', 'manager', 'director', 'leader'],
  colleague: ['dong nghiep', 'anh chi em', 'dong doi', 'nhan vien', 'cap duoi', 'team', 'colleague', 'colleagues', 'coworker', 'coworkers', 'staff'],
  family: ['gia dinh', 'bo me', 'ba me', 'cha me', 'ong ba', 'ba noi', 'ba ngoai', 'nguoi lon tuoi', 'nguoi gia', 'parents', 'family', 'grandparents'],
  kids: ['tre em', 'tre con', 'em be', 'cac be', 'be trai', 'be gai', 'chau', 'con nit', 'thieu nhi', 'kids', 'kid', 'children', 'child', 'nephew', 'niece'],
  friends: ['ban be', 'ban than', 'nguoi yeu', 'friend', 'friends', 'partner yeu'],
  young: ['gen z', 'tre trung', 'hien dai', 'nguoi tre', 'young', 'modern'],
  traditional: ['truyen thong', 'co dien', 'co truyen', 'traditional', 'classic'],
  luxury: ['nhieu nhu', 'nhieu nhu vang', 'nhieu kim tuyen', 'lap lanh', 'sang trong', 'cao cap', 'sang', 'luxury', 'premium', 'elegant', 'quy phai'],
  green: ['phat trien xanh', 'ben vung', 'moi truong', 'green', 'sustainable', 'eco']
};

/* ---------- Tiện ích dựng câu trả lời ---------- */
const pad = n => String(n).padStart(2, '0');
const nm = (D, L) => D.name[L] || D.name.vi;
const link = (label, hash) => `[${label}](#${hash})`;
const fmt = (n, L) => (L === 'vi' ? n.toFixed(1).replace('.', ',') : n.toFixed(1));
const daysTo = SITE => Math.ceil((new Date(SITE.newYear) - Date.now()) / 864e5);
const groupName = (G, k, L) => (G[k] ? G[k][L] || G[k].vi : k);
const designLine = (D, i, L) => `**${D.code}** ${nm(D, L)}`;
const viewLink = (D, L) => link(L === 'en' ? `Open ${D.code}` : `Xem ${D.code}`, D.id);
const pickD = a => (a.D ? a.D : a.ctx.design != null ? a.DESIGNS[a.ctx.design] : null);

/* Gợi ý mẫu theo người nhận (theo số thứ tự mẫu) */
const RECO = {
  customer: { ids: [2, 6, 3], vi: 'Với khách hàng và đối tác, mình gợi ý các mẫu trang trọng, nhắc tới sự gắn bó lâu dài', en: 'For customers and partners, I would pick formal designs that speak of a lasting relationship' },
  boss: { ids: [6, 3, 1], vi: 'Biếu lãnh đạo thì nên chọn mẫu sang, nhiều nhũ vàng và ý nghĩa thịnh vượng', en: 'For senior leaders, choose a refined design with rich gold foil and a message of prosperity' },
  colleague: { ids: [1, 8, 11], vi: 'Tặng đồng nghiệp thì hợp nhất là các mẫu nói về đồng hành và phát triển cùng nhau', en: 'For colleagues, designs about growing together fit best' },
  family: { ids: [4, 5, 12], vi: 'Mừng tuổi ông bà, bố mẹ thì nên chọn mẫu ấm áp, mang ý sum vầy và bình an', en: 'For parents and grandparents, warm designs about reunion and peace work well' },
  kids: { ids: [7, 9, 13], vi: 'Các bạn nhỏ thường thích mẫu vui mắt, có pháo hoa và chim én', en: 'Children usually love lively designs with fireworks and swallows' },
  friends: { ids: [10, 11, 7], vi: 'Tặng bạn bè thì chọn mẫu tươi mới, trẻ trung', en: 'For friends, go for something fresh and youthful' },
  young: { ids: [13, 10, 11], vi: 'Nếu thích phong cách hiện đại, đây là các mẫu tươi và nhẹ nhàng nhất', en: 'If you like a modern look, these are the freshest and lightest designs' },
  traditional: { ids: [3, 4, 6], vi: 'Thích nét truyền thống thì đây là các mẫu có mai, đào, hồi văn và trống đồng', en: 'For a traditional feel, these feature apricot and peach blossoms, fretwork and the bronze drum' },
  luxury: { ids: [6, 7, 3], vi: 'Muốn sang trọng, nổi bật thì chọn các mẫu nhiều nhũ kim loại', en: 'For a luxurious look, pick the designs with the most metallic foil' },
  green: { ids: [8, 10, 2], vi: 'Nếu muốn nhắc tới phát triển xanh và bền vững của THTTEX', en: 'If you want to echo THTTEX green and sustainable growth' }
};

/* Lời chúc theo đối tượng (bổ sung cho 10 lời chúc trong bao) */
const WISH = {
  customer: {
    vi: ['Cảm ơn anh chị đã đồng hành cùng THTTEX suốt năm qua. Chúc năm Đinh Mùi kinh doanh hanh thông, mọi kế hoạch đều về đích.', 'Chúc quý đối tác một năm mới thuận lợi, đơn hàng đều tay và nhiều cơ hội hợp tác mới cùng THTTEX.', 'Năm mới, chúc anh chị và công ty luôn vững vàng, phát triển bền lâu như những sợi vải tốt.'],
    en: ['Thank you for standing with THTTEX this past year. Wishing you smooth business and every plan achieved in the Year of the Goat.', 'Wishing you a prosperous new year with steady orders and new opportunities to work together.', 'May your company grow strong and lasting in the new year, like the finest woven fabric.']
  },
  boss: {
    vi: ['Chúc anh chị một năm mới thật nhiều sức khỏe, sáng suốt dẫn dắt cả nhà THTTEX vững bước.', 'Năm Đinh Mùi, chúc anh chị an khang, gia đình hạnh phúc và mọi quyết định đều mang lại thành công.', 'Cảm ơn anh chị đã tin tưởng và đồng hành cùng chúng em. Chúc anh chị năm mới vạn sự như ý.'],
    en: ['Wishing you good health and clear vision as you lead the THTTEX family forward.', 'In the Year of the Goat, may you enjoy peace, a happy family and success in every decision.', 'Thank you for your trust and support. Wishing you every success in the new year.']
  },
  colleague: {
    vi: ['Cảm ơn bạn đã luôn sẵn lòng giúp mình những lúc gấp. Năm mới mình lại cùng nhau làm thật tốt nhé!', 'Chúc bạn năm mới việc gì cũng suôn sẻ, deadline nào cũng kịp và cuối tuần nào cũng được nghỉ ngơi.', 'Chúc đồng đội của mình một năm khỏe mạnh, vui vẻ và có thêm thật nhiều thành tích để tự hào.'],
    en: ['Thanks for always helping me out when things got busy. Let us do great things together again this year!', 'Wishing you smooth work, deadlines met with ease and restful weekends all year.', 'Wishing my teammate a healthy, happy year full of achievements to be proud of.']
  },
  family: {
    vi: ['Con chúc ông bà, bố mẹ năm mới thật nhiều sức khỏe, sống vui bên con cháu.', 'Chúc cả nhà mình năm mới bình an, bữa cơm nào cũng đông đủ và rộn tiếng cười.', 'Năm mới, con mong bố mẹ ít lo toan hơn, ngủ ngon hơn và luôn mạnh khỏe.'],
    en: ['Wishing my grandparents and parents good health and many happy days with the family.', 'May our family stay safe and share many full, laughter filled meals this year.', 'This year, I hope you worry less, sleep better and stay strong and well.']
  },
  kids: {
    vi: ['Chúc con năm mới hay ăn chóng lớn, học giỏi và luôn vui vẻ.', 'Chúc bé một năm thật nhiều niềm vui, khỏe mạnh và ngoan ngoãn.', 'Năm mới, chúc con chăm học, có thêm nhiều bạn tốt và luôn cười thật tươi.'],
    en: ['Wishing you a year of growing strong, learning lots and smiling every day.', 'May you have a joyful, healthy year full of fun.', 'Study well, make good friends and keep that bright smile this year.']
  },
  friends: {
    vi: ['Chúc bạn năm mới đi nhiều nơi, gặp nhiều người hay và luôn có lý do để cười.', 'Năm nay chúc bạn đủ đầy, đủ vui và đủ thời gian cho những điều mình thích.', 'Chúc bạn thân của mình một năm rực rỡ, mọi ước mơ đều có lối đi.'],
    en: ['Wishing you new places, great people and plenty of reasons to smile this year.', 'May this year bring you enough of everything, including time for what you love.', 'Wishing my dear friend a brilliant year where every dream finds its way.']
  }
};

const GAMES = [
  ['game_hai_loc', ['hai loc dau xuan', 'hai loc:2', 'canh mai', 'spring lucky pick', 'lucky pick'], 0, 0],
  ['game_rut_bao', ['rut lixi', 'rut lixi may man', 'lucky lixi draw', 'lixi draw', 'rut bao'], 0, 1],
  ['game_o_chu', ['o chu', 'o chu tet', 'crossword', 'tu khoa tet'], 0, 2],
  ['game_vong_quay', ['vong quay', 'vong quay may man', 'lucky wheel', 'wheel', 'quay thuong'], 1, 0],
  ['game_do_vui', ['quiz:2', 'do vui thttex', 'do vui nam qua', 'year in review', 'quiz cong ty', 'do vui'], 1, 1],
  ['game_guong_mat', ['guong mat cua nam', 'guong mat', 'face of the year', 'binh chon guong mat', 'nhan vien xuat sac'], 1, 2],
  ['game_xin_chu', ['xin chu', 'xin chu dau nam', 'calligraphy', 'thu phap', 'chu phuc', 'chu loc'], 1, 3],
  ['game_boc_tham', ['boc tham', 'boc tham tannien', 'lucky draw', 'first day back lucky draw', 'mo hang'], 2, 0],
  ['game_thiep_83', ['8 3', '20 10', 'thiep 8 3', 'quoc te phu nu', 'phu nu viet nam', 'women s day', 'womens day', 'dong nghiep nu'], 2, 1],
  ['game_den_long', ['den long', 'trung thu', 'mid autumn', 'lantern', 'lantern riddles', 'cau do'], 2, 2],
  ['game_thanh_lap', ['ngay thanh lap', 'thanh lap', 'anniversary', 'sinh nhat congty', 'founding'], 2, 3]
];

/* ============================================================
   CÁC Ý ĐỊNH
   ============================================================ */
export const INTENTS = [
  /* ---------- Trò chuyện ---------- */
  { id: 'greet', kw: ['chao:3', 'good evening:3', 'buoi sang', 'chao buoi sang:3', 'co ai khong:3', 'anyone there:3', 'ban oi:2', 'ad oi:2', 'admin oi:2', 'em oi:2', 'anh oi:2', 'chi oi:2'], noClarify: 1, weight: .9,
    answer: a => ({ text: a.tx(`Chào bạn! Mình là trợ lý của Truyền thông THTTEX. Mình có thể kể về **13 mẫu bao lì xì**, gợi ý mẫu theo người nhận, chỉ cách dùng web, nhắc lịch Tết và gửi bạn vài lời chúc hay. Bạn muốn bắt đầu từ đâu?`, `Hello! I am the THTTEX Communications assistant. I can walk you through the **13 lucky envelope designs**, suggest one for whoever you are giving to, explain how the site works, share Tết dates and offer a few good wishes. Where shall we start?`) }),
    chips: { vi: ['Gợi ý mẫu tặng khách hàng', 'Mẫu nào đang dẫn đầu?', 'Còn bao nhiêu ngày đến Tết?', 'Cho mình một lời chúc'], en: ['Suggest a design for clients', 'Which design is leading?', 'How many days until Tết?', 'Give me a wish'] } },
  { id: 'thanks', kw: ['camon:3', 'hay qua:2', 'tuyet voi:2', 'ok cam on:3', 'duoc roi:2', 'great:2', 'awesome:2', 'perfect:2', 'helpful:2'], noClarify: 1,
    answer: a => a.tx('Không có gì đâu! Bạn cần gì thêm cứ nhắn mình nhé. Chúc bạn một mùa Tết thật ấm áp.', 'You are very welcome! Message me anytime. Have a warm and happy Tết.'),
    chips: { vi: ['Cho mình một lời chúc', 'Xem bộ sưu tập'], en: ['Give me a wish', 'View the collection'] } },
  { id: 'bye', kw: ['tam biet:3', 'bye:3', 'goodbye:3', 'hen gap lai:3', 'see you:3', 'thoi nhe:2', 'di day:2'], noClarify: 1,
    answer: a => a.tx('Tạm biệt bạn! Chúc bạn năm mới an khang, vạn sự như ý. Khi cần, mình vẫn ở góc dưới màn hình.', 'Goodbye! Wishing you peace and good fortune in the new year. I will be right here in the corner whenever you need me.') },
  { id: 'who', kw: ['ban la ai:3', 'ban ten gi:3', 'who are you:3', 'what are you:3', 'gioi thieu ban than:3', 'ban la gi:3', 'tro ly ao:2', 'chatbot:2', 'bot:1'],
    answer: a => a.tx('Mình là trợ lý tự động của website **Truyền thông THTTEX | Sự kiện**. Mình trả lời dựa trên kho kiến thức do Truyền thông THTTEX soạn. Câu nào mình chưa chắc, mình sẽ chuyển tới anh Thanh Đoàn để trả lời chính xác cho bạn.', 'I am the automated assistant of **THTTEX Communications | Events**. I answer from a knowledge base written by the Communications team. When I am not sure, I pass your question to Thanh Đoàn so you get an accurate answer.'),
    chips: { vi: ['Bạn làm được gì?', 'Liên hệ admin'], en: ['What can you do?', 'Contact the admin'] } },
  { id: 'human', kw: ['nguoi that+hay:3', 'robot:3', 'human:2', 'may hay nguoi:3', 'nguoi that khong:3', 'la nguoi hay may:3', 'are you human:3', 'are you a robot:3', 'ban la robot:3', 'ban la ai that:3', 'noi chuyen voi admin:3', 'gap nguoi that:3', 'talk to a human:3', 'talk to someone:3'],
    answer: a => ({ text: a.tx('Mình là trợ lý tự động, không phải người thật. Nếu bạn muốn trao đổi trực tiếp, bạn có thể nhắn Zalo hoặc email cho anh Thanh Đoàn. Hoặc gửi câu hỏi qua mình, mình sẽ chuyển ngay.', 'I am an automated assistant, not a person. To talk to someone directly, message Thanh Đoàn on Zalo or by email, or send your question through me and I will pass it on.'), escalate: true }) },
  { id: 'help', kw: ['ban lam duoc gi:3', 'giup duoc gi:3', 'huong dan:2', 'help:3', 'what can you do:3', 'tro giup:3', 'hoi gi duoc:3', 'menu:2', 'chuc nang:2'],
    answer: a => a.tx(`Bạn có thể hỏi mình những chuyện này:\n• **Mẫu bao lì xì:** ý nghĩa, họa tiết, cách in, màu sắc, so sánh hai mẫu, mẫu nào đang dẫn đầu\n• **Gợi ý mẫu** theo người nhận: khách hàng, sếp, đồng nghiệp, gia đình, trẻ nhỏ\n• **Cách dùng web:** xoay 3D, mở bao, lưu mẫu, chấm sao, gửi danh sách\n• **In ấn:** cách nhận file CMYK, vector, ép kim\n• **Tết:** còn bao nhiêu ngày, các mốc, phong tục, cách lì xì\n• **Lời chúc** theo từng đối tượng\n• **Mini game** và các mục sắp ra mắt`, `You can ask me about:\n• **Envelope designs:** meaning, motifs, printing, colours, comparing two designs, which one is leading\n• **Suggestions** by recipient: clients, managers, colleagues, family, kids\n• **Using the site:** 3D view, opening an envelope, saving, rating, sending your list\n• **Printing:** CMYK files, vectors, foil\n• **Tết:** countdown, key dates, customs, how to give lucky money\n• **Wishes** for different people\n• **Mini games** and upcoming sections`),
    chips: { vi: ['Gợi ý mẫu tặng sếp', 'Cách xoay bao 3D', 'Phong tục lì xì'], en: ['Suggest one for my manager', 'How do I rotate in 3D?', 'Lucky money customs'] } },
  { id: 'compliment', kw: ['ban gioi qua:3', 'thong minh qua:3', 'ban hay qua:3', 'web dep qua:3', 'dep qua:2', 'xin qua:2', 'qua dep:2', 'you are smart:3', 'love this:2', 'beautiful:2', 'nice site:3'], noClarify: 1,
    answer: a => a.tx('Cảm ơn bạn nhiều! Lời khen này mình xin chuyển tới Truyền thông THTTEX. Bạn đã chọn được mẫu ưng ý chưa?', 'Thank you so much! I will pass that on to the Communications team. Have you found a favourite design yet?'),
    chips: { vi: ['Mẫu nào đang dẫn đầu?', 'Gợi ý mẫu cho mình'], en: ['Which design is leading?', 'Suggest a design'] } },
  { id: 'negative', kw: ['bot ngu:3', 'ban ngu:3', 'ngu vay:3', 'ngu the:3', 'do te:3', 'vo dung:3', 'te qua:3', 'chan qua:3', 'kem qua:3', 'stupid:3', 'useless:3', 'dumb:3', 'khong hieu gi:3', 'tra loi sai:3', 'wrong answer:3'], noClarify: 1,
    answer: a => ({ text: a.tx('Xin lỗi vì mình chưa giúp được như bạn mong. Bạn thử hỏi lại theo cách khác nhé, hoặc để mình chuyển câu hỏi tới anh Thanh Đoàn trả lời trực tiếp.', 'Sorry I have not been as helpful as you hoped. Try rephrasing, or let me pass your question to Thanh Đoàn for a direct answer.'), escalate: true }) },
  { id: 'offtopic', kw: ['thoi tiet:3', 'bong da:3', 'chung khoan:3', 'gia vang:3', 'ty gia:3', 'chinh tri:3', 'xo so:3', 'weather:3', 'football:3', 'stock:3', 'crypto:3', 'bitcoin:3', 'nau an:3', 'cong thuc:2', 'ke chuyen cuoi:3', 'joke:3', 'lam tho:3', 'poem:3'],
    answer: a => a.tx('Câu này nằm ngoài phạm vi của mình rồi. Mình chỉ rành chuyện bao lì xì, sự kiện và Tết ở THTTEX thôi. Bạn có muốn mình gợi ý một mẫu lì xì hay gửi bạn một lời chúc không?', 'That is outside what I know. I only cover lucky envelopes, events and Tết at THTTEX. Would you like a design suggestion or a New Year wish instead?'),
    chips: { vi: ['Gợi ý mẫu cho mình', 'Cho mình một lời chúc'], en: ['Suggest a design', 'Give me a wish'] } },

  /* ---------- Mẫu bao lì xì ---------- */
  { id: 'design_list', kw: ['may loai:3', 'bao nhieu loai:3', 'kieu lixi:2', 'loai lixi:2', 'bao nhieu mau:3', 'co may mau:3', 'tat ca mau:3', 'danh sach mau:3', 'cac mau:2', 'bo suu tap:2', 'how many mau:3', 'all mau:3', 'list mau:3', 'list of mau:3', 'collection:2', 'mau lixi:1', 'xem mau:1'],
    answer: a => {
      const G = {}; a.DESIGNS.forEach(D => (G[D.group] = G[D.group] || []).push(D));
      const lines = Object.entries(G).map(([g, list]) => `**${groupName(a.GROUPS, g, a.L)}:** ${list.map(D => `${D.code.slice(-2)} ${nm(D, a.L)}`).join(', ')}`);
      return { text: a.tx(`Bộ sưu tập có **${a.DESIGNS.length} mẫu**: 10 mẫu thường xem được 3D và bản in 2D, cùng 3 mẫu phiên bản đặc biệt 2027 chỉ xem dạng xoay.\n${lines.join('\n')}\n${link('Mở bộ sưu tập', 'bo-suu-tap')}`, `The collection has **${a.DESIGNS.length} designs**: 10 regular ones with 3D and 2D print views, plus 3 special 2027 editions shown in 3D only.\n${lines.join('\n')}\n${link('Open the collection', 'bo-suu-tap')}`) };
    },
    ask: { vi: 'Có bao nhiêu mẫu bao lì xì?', en: 'How many designs are there?' },
    chips: { vi: ['Phiên bản đặc biệt 2027 là gì?', 'Gợi ý mẫu cho mình'], en: ['What is the 2027 special edition?', 'Suggest a design'] } },
  { id: 'design_overview', kw: ['gioi thieu mau:3', 'ke ve mau:3', 'thong tin mau:3', 'tell me about:3', 'about mau:2', 'mau nay the nao:3', 'mau do the nao:3', 'chi tiet mau:3'], needDesign: 1,
    answer: a => {
      const D = pickD(a); if (!D) return a.tx('Bạn muốn hỏi mẫu nào? Bạn gõ số từ 1 đến 13 hoặc tên mẫu nhé.', 'Which design? Type a number from 1 to 13 or its name.');
      const s = a.stats()[D.id];
      return { text: `**${D.code} | ${nm(D, a.L)}**\n${groupName(a.GROUPS, D.group, a.L)}${D.special ? a.tx(' · chỉ xem dạng xoay', ' · 3D view only') : ''}\n${D.meaning[a.L]}\n${s && s.count ? a.tx(`Điểm hiện tại: **${fmt(s.avg, 'vi')}/5** từ ${s.count} lượt chấm.`, `Current score: **${fmt(s.avg, 'en')}/5** from ${s.count} ratings.`) : a.tx('Mẫu này chưa có lượt chấm nào.', 'No ratings yet for this one.')}\n${viewLink(D, a.L)}`,
        chips: a.L === 'en' ? ['Motifs?', 'How is it printed?', 'Show the back', 'Compare with another'] : ['Họa tiết gồm những gì?', 'Mẫu này in thế nào?', 'Xem mặt sau', 'So sánh với mẫu khác'] };
    } },
  { id: 'design_meaning', kw: ['ynghia:3', 'vi sao dat ten:2', 'ten mau co nghia:3', 'story:1', 'cau chuyen:2'], needDesign: 1, boostAfter: ['design_overview', 'design_motif', 'design_finish', 'design_layout', 'design_colors', 'design_rating'],
    answer: a => { const D = pickD(a); if (!D) return a.tx('Bạn muốn biết ý nghĩa của mẫu nào? Gõ số hoặc tên mẫu giúp mình nhé.', 'Which design would you like the meaning of?'); return { text: `**${D.code} | ${nm(D, a.L)}**\n${D.meaning[a.L]}\n${viewLink(D, a.L)}` }; },
    ask: { vi: 'Ý nghĩa của mẫu này là gì?', en: 'What does this design mean?' } },
  { id: 'design_motif', kw: ['hoa tiet:3', 'hinh ve:3', 've gi:3', 'co hinh gi:3', 'trang tri:2', 'motif:3', 'motifs:3', 'pattern:2', 'chi tiet:1', 'hinh anh tren:2', 'tren mat:1'], needDesign: 1, boostAfter: ['design_overview', 'design_meaning', 'design_finish'],
    answer: a => { const D = pickD(a); if (!D) return a.tx('Bạn hỏi họa tiết của mẫu nào nhỉ?', 'Which design are you asking about?'); return { text: `**${D.code} | ${nm(D, a.L)}**\n${D.motif[a.L]}` }; },
    ask: { vi: 'Họa tiết trên mẫu gồm những gì?', en: 'What motifs are on it?' } },
  { id: 'design_layout', kw: ['bo cuc:3', 'sap xep:2', 'layout:3', 'composition:3', 'logo o dau:3', 'vi tri logo:3', 'cho ghi:2', 'ghi loi chuc:2'], needDesign: 1, boostAfter: ['design_overview', 'design_motif'],
    answer: a => { const D = pickD(a); if (!D) return a.tx('Bạn muốn xem bố cục mẫu nào?', 'Which design layout?'); return { text: `**${D.code} | ${nm(D, a.L)}**\n${D.layout[a.L]}${D.special ? '' : '\n' + link(a.tx('Xem bản in 2D', 'See the 2D print view'), D.id + '-2d')}` }; },
    ask: { vi: 'Bố cục mẫu này thế nào?', en: 'What is the layout?' } },
  { id: 'design_finish', kw: ['gia cong:3', 'epkim:3', 'dap noi:3', 'dap chim:3', 'in the nao:3', 'in nhu the nao:3', 'in ra sao:3', 'finish:3', 'finishing:3', 'emboss:3', 'how is it printed:3', 'chat lieu:2', 'giay gi:2'], needDesign: 1, boostAfter: ['design_overview', 'design_motif', 'design_meaning'],
    answer: a => { const D = pickD(a); if (!D) return a.tx('Bạn hỏi cách in của mẫu nào? Gõ số hoặc tên mẫu nhé.', 'Which design do you mean?'); return { text: a.tx(`**${D.code} | ${nm(D, a.L)}**\nGợi ý gia công: ${D.finish.vi}\nĐây là gợi ý của nhà thiết kế. Thông số giấy và nhũ cụ thể sẽ chốt với nhà in.`, `**${D.code} | ${nm(D, a.L)}**\nSuggested finishing: ${D.finish.en}\nThis is the designer's suggestion. Paper and foil specs are confirmed with the printer.`) }; },
    ask: { vi: 'Mẫu này in và ép kim thế nào?', en: 'How is it printed and foiled?' } },
  { id: 'design_colors', kw: ['mau sac:3', 'mau chu dao:3', 'tong mau:3', 'ma mau:3', 'colours:3', 'colors:3', 'colour:2', 'color:2', 'palette:3', 'hex:2', 'mau gi:2'], needDesign: 1, boostAfter: ['design_overview'],
    answer: a => { const D = pickD(a); if (!D) return a.tx('Bạn muốn biết màu của mẫu nào?', 'Which design colours?'); return { text: a.tx(`**${D.code} | ${nm(D, a.L)}** thuộc nhóm ${groupName(a.GROUPS, D.group, 'vi')}. Màu tham khảo trên màn hình: ${D.palette.join(', ')}.\nKhi in, vui lòng dùng thông số CMYK trong file gốc vì màu màn hình chỉ để tham khảo.`, `**${D.code} | ${nm(D, a.L)}** belongs to the ${groupName(a.GROUPS, D.group, 'en')} group. Screen reference colours: ${D.palette.join(', ')}.\nFor printing, use the CMYK values in the original file.`) }; },
    ask: { vi: 'Mẫu này màu gì?', en: 'What colours does it use?' } },
  { id: 'design_back', kw: ['matsau:3', 'xem matsau:3', 'nap bao:2', 'flap:2', 'show the back:3'], needDesign: 1, boostAfter: ['design_overview', 'design_view'],
    answer: a => { const D = pickD(a); if (!D) return a.tx('Bạn mở mẫu muốn xem, rồi bấm nút **Mặt sau** dưới nút mở bao nhé.', 'Open a design and press **Back** below the open button.'); return { text: a.tx(`Bạn mở ${link(D.code, D.id)} rồi bấm nút **Mặt sau** ngay dưới nút "Mở bao nhận lời chúc". Hoặc kéo xoay chiếc bao nửa vòng. ${D.layout.vi}`, `Open ${link(D.code, D.id)} and press **Back** under "Open for a New Year wish", or drag the envelope half a turn. ${D.layout.en}`) }; },
    ask: { vi: 'Xem mặt sau của mẫu', en: 'See the back of the envelope' } },
  { id: 'design_view', kw: ['mo mau:3', 'xem mau:2', 'cho xem:2', 'show me:2', 'open mau:3', 'di toi mau:3', 'den mau:2', 'open:1', 'xem:1'], needDesign: 1, weight: .9,
    answer: a => { const D = pickD(a); if (!D) return { text: a.tx(`Bạn có thể xem toàn bộ trong ${link('Bộ sưu tập', 'bo-suu-tap')}.`, `See them all in the ${link('Collection', 'bo-suu-tap')}.`) }; return { text: a.tx(`Đây là **${D.code} | ${nm(D, 'vi')}**. Bấm vào liên kết để mở mẫu ở dạng 3D.\n${viewLink(D, 'vi')}`, `Here is **${D.code} | ${nm(D, 'en')}**. Tap the link to open it in 3D.\n${viewLink(D, 'en')}`), go: D.id }; },
    ask: { vi: 'Mở mẫu này để xem', en: 'Open this design' } },
  { id: 'design_rating', kw: ['chamsao mau:3', 'diem mau:3', 'may sao:3', 'bao nhieu sao:3', 'duoc bao nhieu diem:3', 'diem trung binh:3', 'how many chamsao:3', 'score:2', 'chamsao:1'], needDesign: 1, weight: 1.05,
    answer: a => { const D = pickD(a); if (!D) return a.tx('Bạn muốn xem điểm của mẫu nào?', 'Which design score?'); const s = a.stats()[D.id]; const mine = a.mine()[D.id];
      return { text: (s && s.count ? a.tx(`**${D.code} | ${nm(D, 'vi')}** đang có **${fmt(s.avg, 'vi')}/5** từ ${s.count} lượt chấm.`, `**${D.code} | ${nm(D, 'en')}** has **${fmt(s.avg, 'en')}/5** from ${s.count} ratings.`) : a.tx(`**${D.code}** chưa có lượt chấm nào. Bạn chấm đầu tiên nhé!`, `**${D.code}** has no ratings yet. Be the first!`)) + (mine ? a.tx(` Bạn đã chấm mẫu này ${mine} sao.`, ` You gave it ${mine} stars.`) : '') + '\n' + link(a.tx('Xem bảng đánh giá', 'Open the ratings board'), 'bang-danh-gia') }; },
    ask: { vi: 'Mẫu này được bao nhiêu sao?', en: 'What is its score?' } },
  { id: 'design_compare', boostAfter: ['recommend', 'group_list'], kw: ['hai mau dau:3', 'hai mau nay:3', 'the first two:3', 'so sanh:3', 'khac nhau:3', 'giong nhau:2', 'compare:3', 'difference:3', 'versus:3', 'vs:2', 'nen chon mau nao giua:3', 'hay la:1'],
    answer: a => {
      const ids = a.E.designs.length >= 2 ? a.E.designs.slice(0, 2) : (a.ctx.design != null && a.E.designs.length === 1 && a.E.designs[0] !== a.ctx.design ? [a.ctx.design, a.E.designs[0]] : (a.ctx.designs.length >= 2 ? a.ctx.designs.slice(0, 2) : null));
      if (!ids) return a.tx('Bạn muốn so sánh hai mẫu nào? Ví dụ: "so sánh mẫu 3 và mẫu 6".', 'Which two designs? For example: "compare 3 and 6".');
      const S = a.stats(); const [A, B] = ids.map(i => a.DESIGNS[i]);
      const row = D => `**${D.code} | ${nm(D, a.L)}** (${groupName(a.GROUPS, D.group, a.L)})\n${D.tags[a.L].join(', ')}. ${D.finish[a.L]}${S[D.id]?.count ? a.tx(` Điểm ${fmt(S[D.id].avg, 'vi')}/5.`, ` Score ${fmt(S[D.id].avg, 'en')}/5.`) : ''}`;
      let tip = '';
      if (S[A.id]?.count && S[B.id]?.count && S[A.id].avg !== S[B.id].avg) { const w = S[A.id].avg > S[B.id].avg ? A : B; tip = a.tx(`\nTheo bình chọn hiện tại, **${w.code}** đang được thích hơn.`, `\nRight now, voters prefer **${w.code}**.`); }
      return { text: `${row(A)}\n\n${row(B)}${tip}\n${viewLink(A, a.L)} · ${viewLink(B, a.L)}` };
    },
    ask: { vi: 'So sánh hai mẫu', en: 'Compare two designs' } },
  { id: 'group_list', kw: ['nhom mau:3', 'mau xanh:2', 'mau do:2', 'nhung mau:2', 'cac mau:1', 'group:2', 'which mau are:3', 'tong:1'], needGroup: 1,
    answer: a => { const g = a.E.group || 'red'; const list = a.DESIGNS.filter(D => D.group === g);
      return { text: a.tx(`Nhóm **${groupName(a.GROUPS, g, 'vi')}** có ${list.length} mẫu:\n`, `The **${groupName(a.GROUPS, g, 'en')}** group has ${list.length} designs:\n`) + list.map(D => `• ${designLine(D, 0, a.L)}: ${D.tags[a.L].join(', ')}`).join('\n') + '\n' + list.map(D => viewLink(D, a.L)).join(' · ') }; },
    ask: { vi: 'Những mẫu theo màu', en: 'Designs by colour' } },
  { id: 'special', kw: ['2d+11:3', '2d+12:3', '2d+13:3', 'khong co+2d:3', 'dacbiet:3', 'mau nam 2027:3', 'mau cua nam:3', 'chi co 3d:2', 'khong co 2d:3', 'ban dac biet:3', '11 12 13:2'],
    answer: a => ({ text: a.tx(`**Phiên bản đặc biệt 2027** gồm 3 mẫu theo sắc xanh ngọc của năm 2027:\n• ${designLine(a.DESIGNS[10], 0, 'vi')}\n• ${designLine(a.DESIGNS[11], 0, 'vi')}\n• ${designLine(a.DESIGNS[12], 0, 'vi')}\nBa mẫu này chỉ xem dạng xoay, không có bản in 2D trên web. Muốn nhận file in, bạn liên hệ Truyền thông THTTEX nhé.\n${viewLink(a.DESIGNS[10], 'vi')} · ${viewLink(a.DESIGNS[11], 'vi')} · ${viewLink(a.DESIGNS[12], 'vi')}`, `The **2027 Special Edition** has 3 designs in the aqua tone of 2027:\n• ${designLine(a.DESIGNS[10], 0, 'en')}\n• ${designLine(a.DESIGNS[11], 0, 'en')}\n• ${designLine(a.DESIGNS[12], 0, 'en')}\nThey are shown in 3D only, with no 2D print view on the site. Contact the Communications team for print files.\n${viewLink(a.DESIGNS[10], 'en')} · ${viewLink(a.DESIGNS[11], 'en')} · ${viewLink(a.DESIGNS[12], 'en')}`) }),
    ask: { vi: 'Phiên bản đặc biệt 2027 là gì?', en: 'What is the 2027 special edition?' } },
  { id: 'top', kw: ['thich nhat:3', 'nhieu nguoi thich:3', 'bang xep hang:3', 'dan dau:3', 'cao diem nhat:3', 'nhieu sao nhat:3', 'top:2', 'top 3:3', 'xep hang:3', 'hang nhat:3', 'duoc thich nhat:3', 'yeu thich nhat:3', 'pho bien nhat:3', 'most popular:3', 'best rated:3', 'leading:3', 'in the lead:3', 'ranking:3', 'favourite mau:2', 'mau nao dep nhat:3', 'dep nhat:2'],
    answer: a => { const S = a.stats(); const list = a.DESIGNS.filter(D => S[D.id]?.count).sort((x, y) => S[y.id].avg - S[x.id].avg || S[y.id].count - S[x.id].count).slice(0, 3);
      if (!list.length) return { text: a.tx(`Hiện chưa có lượt chấm nào nên chưa có mẫu dẫn đầu. Bạn mở một mẫu và chấm sao để mở màn nhé!\n${link('Mở phòng trưng bày', 'bao-li-xi')}`, `No ratings yet, so nothing is leading. Open a design and be the first to rate!\n${link('Open the showroom', 'bao-li-xi')}`) };
      return { text: a.tx('Bảng xếp hạng hiện tại:\n', 'Current ranking:\n') + list.map((D, i) => `${i + 1}. ${designLine(D, 0, a.L)}: **${fmt(S[D.id].avg, a.L)}/5** (${S[D.id].count} ${a.tx('lượt', 'ratings')})`).join('\n') + '\n' + link(a.tx('Xem bảng đánh giá đầy đủ', 'See the full board'), 'bang-danh-gia') }; },
    ask: { vi: 'Mẫu nào đang dẫn đầu?', en: 'Which design is leading?' } },
  { id: 'most_rated', kw: ['bao nhieu nguoi:3', 'tong cong+chamsao:3', 'nhieu luot nhat:3', 'nhieu nguoi cham nhat:3', 'tong luot cham:3', 'bao nhieu nguoi da cham:3', 'bao nhieu luot:3', 'most rated:3', 'how many people:3', 'total chamsao:3'],
    answer: a => { const S = a.stats(); const tot = a.DESIGNS.reduce((n, D) => n + (S[D.id]?.count || 0), 0); const m = a.DESIGNS.slice().sort((x, y) => (S[y.id]?.count || 0) - (S[x.id]?.count || 0))[0];
      return { text: tot ? a.tx(`Tổng cộng đã có **${tot} lượt chấm**. Mẫu được chấm nhiều nhất là ${designLine(m, 0, 'vi')} với ${S[m.id].count} lượt.`, `There are **${tot} ratings** in total. The most rated is ${designLine(m, 0, 'en')} with ${S[m.id].count}.`) : a.tx('Hiện chưa có lượt chấm nào.', 'No ratings yet.') }; },
    ask: { vi: 'Đã có bao nhiêu lượt chấm?', en: 'How many ratings so far?' } },
  { id: 'my_ratings', kw: ['toi da cham:3', 'minh da cham:3', 'em da cham:3', 'diem cua toi:3', 'my ratings:3', 'what did i rate:3', 'toi cham gi:3'],
    answer: a => { const m = a.mine(); const e = Object.entries(m); if (!e.length) return a.tx('Bạn chưa chấm mẫu nào trên trình duyệt này.', 'You have not rated anything in this browser yet.');
      return { text: a.tx('Các mẫu bạn đã chấm:\n', 'Your ratings:\n') + e.map(([id, s]) => { const D = a.DESIGNS.find(x => x.id === id); return D ? `• ${designLine(D, 0, a.L)}: ${s} ★` : ''; }).join('\n') }; } },
  { id: 'recommend', needAudience: 1, kw: ['mau nao+nhat:1', 'nhieu epkim:3', 'mau nao+epkim+nhat:3', 'goiy:3', 'tang ai:2', 'nen tang:3', 'mau nao hop:3', 'mau nao dep:2', 'chon mau nao:3', 'chon cai nao:3', 'phan van:3', 'khong biet chon:3', 'which one:2', 'which mau:2', 'best for:3', 'for my:2', 'tang:1', 'bieu:2', 'mung tuoi:2'], weight: 1.05,
    answer: a => { const k = a.E.audience;
      if (!k) return { text: a.tx('Bạn định tặng lì xì cho ai để mình gợi ý cho trúng nhé?', 'Who are you giving to? I will tailor the suggestion.'), chips: a.L === 'en' ? ['Clients and partners', 'My manager', 'Colleagues', 'Parents and grandparents', 'Kids', 'Modern style', 'Traditional style'] : ['Khách hàng, đối tác', 'Sếp, lãnh đạo', 'Đồng nghiệp', 'Ông bà, bố mẹ', 'Trẻ nhỏ', 'Phong cách hiện đại', 'Phong cách truyền thống'] };
      const R = RECO[k]; const list = R.ids.map(n => a.DESIGNS[n - 1]); a.ctx.design = R.ids[0] - 1; a.ctx.designs = R.ids.map(n => n - 1); if (WISH[k]) a.ctx.wishAud = k;
      return { text: `${R[a.L]}:\n` + list.map(D => `• ${designLine(D, 0, a.L)}: ${D.meaning[a.L].split('. ')[0]}.`).join('\n') + '\n' + list.map(D => viewLink(D, a.L)).join(' · '),
        chips: a.L === 'en' ? ['Compare the first two', 'A wish for them', 'Which design is leading?'] : ['So sánh hai mẫu đầu', 'Lời chúc cho người này', 'Mẫu nào đang dẫn đầu?'] }; },
    ask: { vi: 'Gợi ý mẫu theo người nhận', en: 'Suggest a design for someone' } },
  { id: 'random_pick', kw: ['chon ngau nhien:3', 'chon dai:3', 'random:3', 'pick one for me:3', 'chon giup mot mau:3', 'bat ky mau nao:3', 'surprise me:3'],
    answer: a => { const D = a.DESIGNS[Math.floor(Math.random() * a.DESIGNS.length)]; a.ctx.design = a.DESIGNS.indexOf(D);
      return { text: a.tx(`Mình bốc thăm được **${D.code} | ${nm(D, 'vi')}**. ${D.meaning.vi.split('. ')[0]}.\n${viewLink(D, 'vi')}`, `The draw says **${D.code} | ${nm(D, 'en')}**. ${D.meaning.en.split('. ')[0]}.\n${viewLink(D, 'en')}`), chips: a.L === 'en' ? ['Another one', 'Tell me more'] : ['Bốc mẫu khác', 'Kể thêm về mẫu này'] }; } },

  /* ---------- Cách dùng website ---------- */
  { id: 'howto_rotate', kw: ['xoay:3', 'xoay 3d:3', 'phong to:3', 'thu nho:3', 'zoom:3', 'toan man hinh:3', 'full screen:3', 'fullscreen:3', 'keo:1', 'how do i 3d:2', '3d:1', 'xem 3d:2'],
    answer: a => ({ text: a.tx(`Cách xem 3D:\n• **Xoay:** giữ chuột hoặc ngón tay trên chiếc bao rồi kéo theo hướng bạn muốn\n• **Phóng to, thu nhỏ:** cuộn chuột, chụm hai ngón tay, hoặc bấm nút + và − bên trái khung\n• **Tự xoay:** nút mũi tên tròn bên trái khung\n• **Toàn màn hình:** nút khung vuông cuối cùng bên trái\n• **Góc nhìn nhanh:** các nút Mặt trước, Mặt sau, Nghiêng\n${link('Mở phòng trưng bày', 'bao-li-xi')}`, `3D view:\n• **Rotate:** drag the envelope with your mouse or finger\n• **Zoom:** scroll, pinch, or use the + and − buttons on the left\n• **Auto spin:** the round arrow button on the left\n• **Full screen:** the last square button on the left\n• **Quick views:** Front, Back and Angled buttons\n${link('Open the showroom', 'bao-li-xi')}`) }),
    ask: { vi: 'Cách xoay và phóng to bao 3D', en: 'How to rotate and zoom in 3D' } },
  { id: 'howto_open', kw: ['mo lixi:3', 'mo bao:3', 'mo phong bao:3', 'nhan loichuc:3', 'loichuc trong lixi:3', 'open lixi:3', 'open the lixi:3', 'thiep ben trong:3', 'rut thiep:3', 'tam thiep:2'],
    answer: a => a.tx('Bạn chạm vào chiếc bao hoặc bấm nút **Mở bao nhận lời chúc**. Nắp bao sẽ mở, tấm thiệp trượt lên và một lời chúc đầu xuân hiện ra. Muốn đọc lời chúc khác, bấm **Mở lời chúc khác**. Bấm **Cất thiệp vào bao** để đóng lại.', 'Tap the envelope or press **Open for a New Year wish**. The flap lifts, a card slides out and a wish appears. Press **Open another wish** for a new one, or **Put the card back** to close it.'),
    ask: { vi: 'Làm sao mở bao để nhận lời chúc?', en: 'How do I open an envelope?' } },
  { id: 'howto_2d', kw: ['2d:3', 'ban in 2d:3', 'xem 2d:3', 'chuyen 2d:3', 'print view:3', 'print artwork:3', 'xem ban in:3'],
    answer: a => a.tx('Ở khung bên phải phòng trưng bày, bạn bấm công tắc **Bản in 2D** để xem artwork phẳng của mẫu, bấm **3D** để quay lại. Ba mẫu phiên bản đặc biệt 2027 (LX27 11, 12, 13) chỉ có dạng xoay nên không có công tắc này.', 'In the showroom panel, switch to **Print artwork** to see the flat 2D design and back to **3D** to return. The three 2027 special editions (LX27 11, 12, 13) are 3D only.'),
    ask: { vi: 'Xem bản in 2D ở đâu?', en: 'Where is the 2D print view?' } },
  { id: 'howto_save', kw: ['luu:3', 'mau da chon:3', 'danh sach cua toi:3', 'my picks:3', 'saved mau:3', 'luu nhieu mau:3', 'bookmark:2'],
    answer: a => ({ text: a.tx(`Bấm biểu tượng **trái tim** ở mẫu bạn thích để lưu. Các mẫu đã lưu nằm trong thẻ ${link('Mẫu đã chọn', 'danh-sach-duyet')}. Danh sách chỉ lưu trên trình duyệt này, đổi máy sẽ không còn.`, `Tap the **heart** on any design to save it. Saved designs live under ${link('My picks', 'danh-sach-duyet')}. The list is kept in this browser only.`) }),
    ask: { vi: 'Lưu mẫu yêu thích thế nào?', en: 'How do I save a favourite?' } },
  { id: 'howto_copy', kw: ['gui+danh sach:3', 'danh sach+admin:2', 'mau da chon+gui:3', 'sao chep:3', 'copy:3', 'gui danh sach:3', 'gui mau da chon:3', 'gui cho admin:2', 'send my list:3', 'dat in:2', 'order:2', 'dat hang:3', 'muon in:3', 'so luong:2'],
    answer: a => ({ text: a.tx(`Bạn vào ${link('Mẫu đã chọn', 'danh-sach-duyet')}, ghi chú số lượng hay điều muốn chỉnh vào ô ghi chú, bấm **Sao chép danh sách**, rồi dán vào tin nhắn Zalo hoặc email gửi anh Thanh Đoàn.`, `Go to ${link('My picks', 'danh-sach-duyet')}, add quantities or changes in the notes, press **Copy list**, then paste it into a Zalo message or email to Thanh Đoàn.`) }),
    ask: { vi: 'Gửi danh sách mẫu đã chọn cho admin', en: 'Send my picks to the admin' } },
  { id: 'howto_rate', kw: ['chamsao the nao:3', 'chamsao+cach:3', 'chamsao+lam sao:3', 'cach chamsao:3', 'lam sao chamsao:3', 'chamsao o dau:3', 'how to chamsao:3', 'how do i chamsao:3', 'muon chamsao:3', 'cho diem:2'],
    answer: a => a.tx('Mở một mẫu bất kỳ, kéo xuống ô **"Bạn chấm mẫu này mấy sao?"** dưới nút mở bao rồi chọn từ 1 đến 5 sao. Điểm được cộng ngay vào bảng chung. Sau đó khung chat sẽ hỏi bạn có muốn góp ý chỉnh mẫu không.', 'Open any design, find **"How many stars would you give this design?"** below the open button and pick 1 to 5 stars. The board updates right away, then the chat asks if you would like to suggest changes.'),
    ask: { vi: 'Chấm sao cho mẫu thế nào?', en: 'How do I rate a design?' } },
  { id: 'howto_rerate', kw: ['cham lai:3', 'sua diem:3', 'doi diem:3', 'xoa diem:3', 'huy chamsao:3', 'change my chamsao:3', 'cham nham:3', 'cham sai:3', 'chamsao lai:3', 'cham nhieu lan:3'],
    answer: a => a.tx('Bạn chỉ cần chấm lại, số sao mới sẽ thay cho số sao cũ. Mỗi người chỉ được tính một điểm cho mỗi mẫu nên không lo bị cộng trùng.', 'Just rate again and the new score replaces the old one. Each person counts once per design.'),
    ask: { vi: 'Chấm nhầm thì sửa thế nào?', en: 'How do I change my rating?' } },
  { id: 'howto_board', kw: ['bang chamsao:3', 'bang danh gia:3', 'bang xep hang:3', 'bang diem:3', 'xem diem:3', 'ratings board:3', 'leaderboard:3', 'tong hop diem:3'],
    answer: a => ({ text: a.tx(`${link('Bảng đánh giá', 'bang-danh-gia')} cho thấy điểm chung cả bộ, tổng lượt chấm, mẫu dẫn đầu, mẫu nhiều lượt chấm nhất và phân bố sao từng mẫu. Bảng tự cập nhật khi có người chấm.`, `The ${link('Ratings board', 'bang-danh-gia')} shows the overall score, total ratings, the leader, the most rated design and each design's star spread. It updates live.`) }),
    ask: { vi: 'Xem bảng đánh giá ở đâu?', en: 'Where is the ratings board?' } },
  { id: 'howto_lang', kw: ['tienganh:3', 'tiengviet:3', 'doi ngon ngu:3', 'chuyen ngon ngu:3', 'language:3', 'switch language:3', 'song ngu:2'],
    answer: a => a.tx('Ở cuối menu bên trái có nút **VI** và **EN** để đổi ngôn ngữ. Trên điện thoại, bạn mở menu bằng nút ba gạch ở góc trên.', 'Use the **VI** and **EN** buttons at the bottom of the left menu. On a phone, open the menu with the button at the top.'),
    ask: { vi: 'Đổi sang tiếng Anh thế nào?', en: 'How do I switch language?' } },
  { id: 'howto_music', kw: ['nhac:3', 'tat nhac:3', 'tat tieng:3', 'mute:3', 'bat nhac:3', 'khong nghe:2', 'am luong:3', 'volume:3', 'nhac gi:2'],
    answer: a => a.tx('Nhạc nền phát rất nhỏ và tự đổi theo từng mục, mỗi mẫu bao có giai điệu riêng. Web không có nút tắt nhạc, bạn có thể giảm âm lượng thiết bị. Khi bạn chuyển sang thẻ khác của trình duyệt, nhạc sẽ tự ngưng.', 'Background music plays very softly and changes with each section, and every design has its own tune. There is no mute button, so use your device volume. Music pauses when you switch browser tabs.'),
    ask: { vi: 'Tắt nhạc nền thế nào?', en: 'How do I turn off the music?' } },
  { id: 'howto_mobile', kw: ['dienthoai:3', 'vuot:3', 'swipe:3', 'doi mau tren dienthoai:3', 'xem tren dienthoai:3', 'on my dienthoai:3'],
    answer: a => a.tx('Trên điện thoại: kéo chậm để xoay bao, **vuốt nhanh sang trái hoặc phải** để đổi mẫu, hoặc bấm hai nút mũi tên hai bên khung. Trong Bộ sưu tập, bạn vuốt ngang để lướt qua các thẻ mẫu.', 'On a phone: drag slowly to rotate, **flick left or right** to change design, or tap the arrows on either side. In the Collection, swipe sideways through the cards.'),
    ask: { vi: 'Dùng trên điện thoại thế nào?', en: 'How does it work on a phone?' } },
  { id: 'howto_share', kw: ['chia se:3', 'share:3', 'gui link:3', 'link web:3', 'duong link:2', 'dia chi web:3', 'website la gi:2', 'url:2'],
    answer: a => a.tx('Bạn chép địa chỉ **https://event.thanhdoan.pro.vn** rồi gửi qua Zalo, Messenger hay email. Link sẽ hiện kèm ảnh ba mẫu bao lì xì. Muốn chia sẻ đúng một mẫu, bạn mở mẫu đó rồi chép địa chỉ trên thanh trình duyệt, ví dụ event.thanhdoan.pro.vn/#lx27-03.', 'Copy **https://event.thanhdoan.pro.vn** and send it via Zalo, Messenger or email; it shows a preview image. To share one design, open it and copy the address, for example event.thanhdoan.pro.vn/#lx27-03.'),
    ask: { vi: 'Chia sẻ web cho người khác', en: 'Share the site' } },
  { id: 'troubleshoot', kw: ['khong xoay duoc:3', 'khong hien+3d:3', 'khong hien hinh:3', 'bi loi:3', 'khong hien 3d:3', '3d khong hien:3', 'khong xoay duoc:3', 'cham qua:2', 'nong may:2', 'hinh mo:2', 'bi mo:2', 'loading:2', 'dang tai:2'],
    answer: a => ({ text: a.tx(`Bạn thử lần lượt nhé:\n1. Tải lại trang (kéo xuống trên điện thoại hoặc nhấn F5)\n2. Dùng Chrome, Edge hoặc Safari bản mới\n3. Tắt chế độ tiết kiệm pin, vì chế độ này có thể chặn đồ họa 3D\n4. Mạng chậm thì đợi vài giây để hình bao tải xong\nVẫn chưa được thì bạn cho mình biết máy và trình duyệt đang dùng, mình chuyển tới admin kiểm tra.`, `Please try:\n1. Reload the page\n2. Use an up to date Chrome, Edge or Safari\n3. Turn off battery saver, which can block 3D graphics\n4. On a slow connection, wait a few seconds for images to load\nStill stuck? Tell me your device and browser and I will pass it to the admin.`), escalate: true }),
    ask: { vi: 'Web bị lỗi, 3D không hiện', en: 'The 3D view is not working' } },
  { id: 'privacy', kw: ['luu+thong tin:3', 'thong tin+ca nhan:3', 'bao mat:3', 'du lieu ca nhan:3', 'thong tin ca nhan:3', 'luu gi cua toi:3', 'co luu ten:3', 'an danh:3', 'privacy:3', 'personal data:3', 'my data:3', 'ai xem duoc:2'],
    answer: a => a.tx('Web không yêu cầu đăng nhập. Khi chấm sao, web chỉ lưu số sao kèm một mã ngẫu nhiên của trình duyệt, không gắn với tên bạn. Khi góp ý, trợ lý chỉ xin **tên**, và bạn có thể không để tên. Góp ý được gửi tới Truyền thông THTTEX để chỉnh mẫu, không dùng cho việc khác.', 'No login is needed. Ratings store only the stars with a random browser code, not your name. When you leave feedback I only ask for your **name**, which is optional. Feedback goes to the Communications team for design changes only.'),
    ask: { vi: 'Web có lưu thông tin cá nhân không?', en: 'Do you store my data?' } },
  { id: 'howto_feedback', kw: ['gop y mau:3', 'muon sua mau:3', 'chinh mau:3', 'doi mau sac:2', 'de nghi sua:3', 'feedback:3', 'y kien:2', 'gop y:2', 'suggest a change:3', 'sua chu:2', 'doi logo:2'],
    answer: a => ({ text: a.tx('Bạn chấm sao cho mẫu muốn góp ý, khung chat sẽ hỏi bạn muốn chỉnh gì: màu sắc, họa tiết, chữ và logo, bố cục, nhũ và gia công. Bạn cũng có thể nhắn góp ý ngay tại đây, mình sẽ chuyển tới người phụ trách thiết kế.', 'Rate the design you want to comment on and the chat will ask what to change: colours, motifs, text and logo, layout or foil. You can also type your feedback here and I will pass it to the designer.'), escalate: true }),
    ask: { vi: 'Góp ý chỉnh sửa mẫu', en: 'Suggest changes to a design' } },

  /* ---------- In ấn ---------- */
  { id: 'print_file', weight: 1.15, kw: ['filein filein:2', 'xin+vector:3', 'xin+cmyk:3', 'filein:3', 'nhan filein:3', 'xin filein:3', 'tai filein:3', 'download:3', 'tai ve:2', 'get filein:3', 'ai:1', 'pdf:2', 'psd:2'],
    answer: a => ({ text: a.tx(`Hình trên web chỉ là bản mô phỏng để duyệt. Để nhận **file in CMYK và vector gốc**, bạn gửi mã mẫu (ví dụ LX27 03) cho anh Thanh Đoàn qua Zalo **0986 164 209** hoặc email **thanh.dt@thttextile.com.vn**.`, `Images on the site are previews only. For the **CMYK print file and original vectors**, send the design code (for example LX27 03) to Thanh Đoàn on Zalo **0986 164 209** or **thanh.dt@thttextile.com.vn**.`), links: ['zalo', 'mail'] }),
    ask: { vi: 'Làm sao nhận file in?', en: 'How do I get print files?' } },
  { id: 'print_color', kw: ['khac man hinh:3', 'mau+filein+khac:3', 'mau+in ra+khac:3', 'lech mau:3', 'mau khac man hinh:3', 'in ra khac mau:3', 'mau bi lech:3', 'lech mau:3', 'sai mau:3', 'color difference:3', 'mau that:2', 'man hinh khac:2'],
    answer: a => a.tx('Màn hình hiển thị màu theo hệ RGB, còn máy in dùng hệ CMYK, nên màu in ra luôn khác màn hình một chút. Mỗi màn hình cũng có độ sáng khác nhau. Khi in, nhà in cần dùng thông số CMYK trong file gốc và nên in thử một bản trước khi in số lượng lớn.', 'Screens show RGB while printers use CMYK, so printed colour always differs slightly, and every screen is calibrated differently. Printers should use the CMYK values in the original file and run a proof first.'),
    ask: { vi: 'Vì sao màu in khác màn hình?', en: 'Why do printed colours differ?' } },
  { id: 'print_terms', weight: 1.3, kw: ['epkim+la gi:3', 'dap noi+la gi:3', 'epkim la gi:3', 'dap noi la gi:3', 'dap chim la gi:3', 'be cat:3', 'phu mo:3', 'can mang:3', 'uv:2', 'what is epkim:3', 'what is emboss:3', 'die cut:3'],
    answer: a => a.tx(`Vài thuật ngữ in bao lì xì:\n• **Ép kim (nhũ vàng, bạc):** dùng nhiệt ép lớp kim loại mỏng lên giấy, tạo ánh kim bắt sáng\n• **Dập nổi:** ép giấy nhô lên tạo khối, sờ thấy được\n• **Dập chìm:** ép giấy lõm xuống\n• **Phủ mờ (matte):** lớp phủ làm giấy mịn, giảm bóng\n• **Bế:** cắt giấy theo khuôn, ví dụ vát góc hay nắp vòm`, `A few print terms:\n• **Foil stamping:** heat presses a thin metallic layer onto paper for shine\n• **Embossing:** raises the paper into relief\n• **Debossing:** presses it down\n• **Matte coating:** a smooth, low gloss finish\n• **Die cutting:** cutting to shape, such as rounded flaps or cut corners`),
    ask: { vi: 'Ép kim, dập nổi là gì?', en: 'What is foil stamping?' } },
  { id: 'print_specs', kw: ['gia in:3', 'gia filein:3', 'bao nhieu tien:3', 'kich thuoc:3', 'kich co:3', 'size:3', 'bao nhieu cm:3', 'dai rong:3', 'gia in:3', 'chi phi in:3', 'bao nhieu tien:3', 'gia bao nhieu:3', 'price:3', 'cost:3', 'loai giay:3', 'dinh luong:3', 'nha in:3', 'khi nao in:3', 'bao gio co:3', 'khi nao phat:3', 'phat lixi:3', 'nhan lixi o dau:3', 'bao gio phat:3', 'so luong in:3', 'when will:2', 'how much:2'],
    answer: a => ({ text: a.tx('Câu này cần thông tin chính thức từ Truyền thông THTTEX: kích thước, loại giấy, giá in, số lượng và thời gian phát bao lì xì hiện chưa công bố trên web. Mình chuyển câu hỏi tới anh Thanh Đoàn để bạn nhận câu trả lời chính xác nhất nhé.', 'This needs an official answer from the Communications team: size, paper, print price, quantities and distribution dates are not published on the site yet. Let me pass your question to Thanh Đoàn so you get an accurate answer.'), escalate: true }),
    ask: { vi: 'Kích thước, giá in, ngày phát bao', en: 'Size, price and distribution date' } },

  /* ---------- Tết và lịch ---------- */
  { id: 'countdown', kw: ['demnguoc:3', 'con may ngay tet:3', 'bao gio tet:3', 'sap tet chua:3', 'tet con bao lau:3', 'days until tet:3', 'when is tet:2', 'bao lau nua tet:3', 'con bao lau tet:3', 'may ngay nua tet:3'],
    answer: a => { const d = daysTo(a.SITE); return d > 0 ? a.tx(`Còn **${d} ngày** nữa là đến Giao thừa, 0 giờ ngày 06/02/2027, mở màn năm **Đinh Mùi**. Đồng hồ đếm ngược ở trang chủ chạy tới từng giây đấy!`, `**${d} days** to go until midnight on 6 February 2027, the start of the **Year of the Goat**. The homepage countdown runs to the second!`) : a.tx('Tết Đinh Mùi đã đến rồi! Chúc bạn năm mới an khang, vạn sự như ý.', 'The Year of the Goat has begun! Happy Tết!'); },
    ask: { vi: 'Còn bao nhiêu ngày đến Tết?', en: 'How many days until Tết?' } },
  { id: 'tet_date', kw: ['tet+thu may:3', 'tet+roi vao:3', 'tet+ngay may:3', 'tet ngay nao:3', 'tet nam nay:3', 'tet 2027:3', 'mungmot ngay nao:3', 'giaothua ngay nao:3', 'tet duong lich:3', 'when is tet:3', 'tet am lich:2', 'tet nguyen dan:3'],
    answer: a => a.tx('Tết Đinh Mùi 2027: **Giao thừa** là đêm 05/02/2027 (29 tháng Chạp, năm này không có ngày 30), **mùng Một** là thứ Bảy, 06/02/2027.', 'Tết 2027: **New Year Eve** is the night of 5 February 2027 (there is no 30th of the last lunar month this year), and **New Year Day** is Saturday, 6 February 2027.'),
    ask: { vi: 'Tết 2027 vào ngày nào?', en: 'When is Tết 2027?' } },
  { id: 'year_animal', kw: ['tuoi gi:3', '2027+tuoi:3', '2027+con gi:3', 'nam con gi:3', 'dinh mui la gi:3', 'dinh mui:2', 'nam mui:3', 'con de:3', 'con cuu:3', 'year of the:3', 'zodiac:3', 'tuoi mui:3', 'hoang dao:2', 'can chi:3'],
    answer: a => a.tx('Năm 2027 là năm **Đinh Mùi**. Theo can chi Việt Nam, Mùi là **con Dê**, tượng trưng cho sự hiền hòa, đủ đầy và sum vầy. Thiên can Đinh thuộc hành Hỏa, nên năm Đinh Mùi thường được gắn với sự ấm áp và nhiệt huyết.', 'Lunar 2027 is **Đinh Mùi**, the **Year of the Goat** in the Vietnamese zodiac, a sign of gentleness, plenty and family togetherness. The heavenly stem Đinh belongs to Fire, so the year is linked with warmth and enthusiasm.'),
    ask: { vi: 'Năm 2027 là năm con gì?', en: 'Which zodiac year is 2027?' } },
  { id: 'timeline', kw: ['cac moc:3', 'lich tet:3', 'moc tet:3', 'ngay le tet:3', 'key dates:3', 'tet calendar:3', 'lich am:2'],
    answer: a => a.tx('Các mốc Tết Đinh Mùi:\n• **30/01/2027:** Ông Công ông Táo (23 tháng Chạp)\n• **05/02/2027:** Tất niên và đêm Giao thừa (29 tháng Chạp)\n• **06/02/2027:** Mùng Một Tết, thứ Bảy\n• **20/02/2027:** Rằm tháng Giêng, Tết Nguyên Tiêu\nLịch nghỉ Tết của công ty sẽ do bộ phận nhân sự thông báo.', 'Key dates:\n• **30 Jan 2027:** Kitchen Gods Day\n• **5 Feb 2027:** Year end gathering and New Year Eve\n• **6 Feb 2027:** New Year Day, Saturday\n• **20 Feb 2027:** First Full Moon\nThe company Tết holiday schedule will be announced by HR.'),
    ask: { vi: 'Các mốc Tết năm nay', en: 'Key Tết dates' } },
  { id: 'ongtao', kw: ['ongtao:3'], answer: a => a.tx('Ông Công ông Táo năm nay là ngày **30/01/2027** (23 tháng Chạp). Theo tục lệ, các gia đình dọn dẹp bếp, làm mâm cúng và thả cá chép để tiễn Táo quân về trời báo cáo việc nhà trong năm.', 'Kitchen Gods Day is **30 January 2027** (23rd of the last lunar month). Families clean the kitchen, make offerings and release carp to send the Kitchen Gods to heaven with their yearly report.'), ask: { vi: 'Ông Công ông Táo ngày nào?', en: 'When is Kitchen Gods Day?' } },
  { id: 'giaothua', kw: ['giaothua:3', 'cung giaothua:3'], answer: a => a.tx('Giao thừa năm nay là đêm **05/02/2027**, thời khắc chuyển sang mùng Một lúc 0 giờ ngày 06/02/2027. Nhiều nhà làm lễ cúng giao thừa ngoài trời và trong nhà để tiễn năm cũ, đón năm mới.', 'New Year Eve is the night of **5 February 2027**, turning to New Year Day at midnight on 6 February. Many families make offerings outdoors and at home to see off the old year.'), ask: { vi: 'Giao thừa là khi nào?', en: 'When is New Year Eve?' } },
  { id: 'mungmot', kw: ['mungmot:3', 'mung 2:2', 'mung 3:2', 'mung hai:2', 'mung ba:2'], answer: a => a.tx('Mùng Một Tết Đinh Mùi là **thứ Bảy, 06/02/2027**. Mùng Hai là 07/02 và mùng Ba là 08/02/2027.', 'New Year Day is **Saturday, 6 February 2027**; the 2nd and 3rd days fall on 7 and 8 February.'), ask: { vi: 'Mùng Một Tết là ngày nào?', en: 'When is New Year Day?' } },
  { id: 'ramgieng', kw: ['ramgieng:3'], answer: a => a.tx('Rằm tháng Giêng (Tết Nguyên Tiêu) năm nay là **20/02/2027**. Đây là ngày rằm lớn đầu năm, nhiều người đi lễ chùa cầu bình an.', 'The First Full Moon (Nguyên Tiêu) falls on **20 February 2027**, a day many people visit pagodas to pray for peace.'), ask: { vi: 'Rằm tháng Giêng ngày nào?', en: 'When is the First Full Moon?' } },
  { id: 'company_events', kw: ['tatnien:3', 'tannien:3', 'tiec cong ty:3', 'tatnien congty:3', 'tatnien o dau:3', 'tatnien khi nao:3', 'lich su kien congty:3', 'su kien sap toi:3', 'upcoming events:3'],
    answer: a => ({ text: a.tx(`Theo lịch chung, tất niên rơi vào khoảng **05/02/2027**. Ngày giờ và địa điểm tất niên, tân niên của THTTEX sẽ cập nhật trong mục ${link('Lịch sự kiện', 'lich-su-kien')} khi chính thức. Bạn cần sớm hơn thì mình chuyển câu hỏi tới anh Thanh Đoàn nhé.`, `The year end gathering falls around **5 February 2027** in the general calendar. Official THTTEX times and venues will appear in the ${link('Event calendar', 'lich-su-kien')}. Need it sooner? I can pass your question to Thanh Đoàn.`), escalate: true }),
    ask: { vi: 'Tất niên, tân niên công ty khi nào?', en: 'When is the company party?' } },
  { id: 'holiday', kw: ['nghi tet:3', 'lich nghi:3', 'nghi may ngay:3', 'thuong tet:3', 'luong thang 13:3', 'di lam lai:3', 'ngay di lam:3', 'holiday:3', 'days off:3', 'bonus:3'],
    answer: a => ({ text: a.tx('Lịch nghỉ Tết, ngày đi làm lại và chế độ thưởng do bộ phận nhân sự công bố, mình không có thông tin chính thức. Bạn hỏi trực tiếp phòng nhân sự nhé. Nếu muốn, mình vẫn có thể chuyển câu hỏi tới Truyền thông THTTEX.', 'Holiday dates, return to work and bonuses are announced by HR, so I do not have official details. Please check with HR, or I can pass your question to the Communications team.'), escalate: true }),
    ask: { vi: 'Lịch nghỉ Tết và thưởng Tết', en: 'Tết holidays and bonus' } },
  { id: 'lixi_meaning', kw: ['lixi+ynghia:3', 'lixi+nguon goc:3', 'lixi+vi sao:3', 'mung tuoi+ynghia:3', 'y nghia lixi:3', 'vi sao lixi:3', 'tai sao lixi:3', 'nguon goc lixi:3', 'lixi la gi:3', 'mung tuoi la gi:3', 'why lixi:3', 'what is lixi:3', 'origin of lixi:3'],
    answer: a => a.tx('**Lì xì** (mừng tuổi) là món quà nhỏ đầu năm, gửi kèm lời chúc may mắn, sức khỏe và bình an. Giá trị không nằm ở số tiền mà ở lời chúc. Bao màu đỏ tượng trưng cho may mắn, xua điều xấu, khởi đầu năm mới hanh thông.', '**Lì xì** (lucky money) is a small New Year gift carrying wishes for luck, health and peace. The value lies in the wish, not the amount. Red stands for good fortune and a smooth start to the year.'),
    ask: { vi: 'Lì xì có ý nghĩa gì?', en: 'What does lucky money mean?' } },
  { id: 'lixi_etiquette', kw: ['cach lixi:3', 'lixi the nao:3', 'phong tuc lixi:3', 'nen bo bao nhieu:3', 'lixi bao nhieu:3', 'tien moi:3', 'so tien:2', 'kieng lixi:3', 'customs:2', 'etiquette:3', 'how much to give:3'],
    answer: a => a.tx(`Vài nét đẹp khi lì xì:\n• Dùng **tiền mới, phẳng**, gấp gọn trong bao\n• Trao bằng **hai tay** kèm một câu chúc
• Người nhận cũng nhận bằng hai tay và nói lời cảm ơn, chúc lại\n• Nhiều nơi thích số tiền chẵn hoặc có số 8, số 9 vì mang ý phát đạt, trường cửu\n• Không cần nhiều, điều quý nhất là lời chúc`, `A few customs:\n• Use **new, crisp notes** folded neatly in the envelope\n• Give with **both hands** and a wish\n• Receive with both hands and wish them well in return\n• Many people favour even amounts or 8 and 9 for prosperity and longevity\n• It need not be large; the wish matters most`),
    ask: { vi: 'Lì xì thế nào cho đúng phong tục?', en: 'Lucky money etiquette' } },
  { id: 'custom_xongdat', kw: ['xong dat:3', 'xong nha:3', 'first footing:3', 'first visitor:3'], answer: a => a.tx('**Xông đất** là người đầu tiên bước vào nhà sau Giao thừa. Nhiều gia đình mời người hợp tuổi, vui vẻ, đang làm ăn thuận lợi để mong cả năm suôn sẻ.', '**First footing** is the first visitor after midnight. Many families invite someone cheerful and successful to bring a smooth year.'), ask: { vi: 'Xông đất là gì?', en: 'What is first footing?' } },
  { id: 'custom_hailoc', kw: ['hai loc dau nam:3', 'hai loc tet:3', 'phong tuc hai loc:3', 'le chua dau nam:3', 'di chua:3'], answer: a => a.tx('**Hái lộc** đầu năm là bẻ một nhành cây nhỏ đang đâm chồi ở chùa hay đình sau Giao thừa, mang về nhà lấy may. Ngày nay nhiều nơi thay bằng xin lộc là bao lì xì hay một nhành hoa nhỏ để giữ cây.', '**Picking luck** means taking a small budding twig from a pagoda after midnight for good fortune. Today many places give out small red envelopes or flowers instead to protect the trees.'), ask: { vi: 'Hái lộc đầu năm là gì?', en: 'What is picking luck?' } },
  { id: 'custom_flowers', kw: ['hoa mai+hoa dao:4', 'hoa mai+ynghia:4', 'hoa dao+ynghia+tet:3', 'cay mai:3', 'hoa mai:3', 'hoa dao tet:3', 'cay quat:3', 'mai va dao:3', 'apricot blossom:3', 'kumquat:3'], answer: a => a.tx('Miền Nam chuộng **hoa mai vàng**, tượng trưng phú quý. Miền Bắc chuộng **hoa đào hồng**, tượng trưng sức sống và xua điều xấu. **Cây quất** sai quả mang ý con cháu đông vui, sung túc. Nhiều mẫu bao lì xì THTTEX có mai và đào vì vậy.', 'The south favours **yellow apricot blossom** for prosperity; the north prefers **pink peach blossom** for vitality and protection. A fruitful **kumquat tree** means abundance. That is why many THTTEX envelopes feature both blossoms.'), ask: { vi: 'Ý nghĩa hoa mai, hoa đào ngày Tết', en: 'Meaning of Tết flowers' } },
  { id: 'custom_food', kw: ['banh chung:3', 'banh tet:3', 'mam ngu qua:3', 'mon an tet:3', 'mut tet:3', 'tet food:3', 'cau dua du xoai:3'], answer: a => a.tx('Món Tết quen thuộc: **bánh chưng** vuông (miền Bắc) và **bánh tét** tròn (miền Nam), thịt kho trứng, dưa hành, giò chả, mứt. **Mâm ngũ quả** gồm năm loại quả, ở miền Nam hay chọn mãng cầu, dừa, đu đủ, xoài, sung với ý "cầu vừa đủ xài".', 'Classic Tết food: square **bánh chưng** (north) and round **bánh tét** (south), braised pork with eggs, pickled onions, pork rolls and candied fruit. The **five fruit tray** often holds custard apple, coconut, papaya, mango and fig, a pun for "praying for just enough".'), ask: { vi: 'Món ăn ngày Tết', en: 'Tết food' } },
  { id: 'custom_greet_order', kw: ['mung 1 tet cha:3', 'tet cha:3', 'tet thay:3', 'chuc tet ai truoc:3', 'di chuc tet:3', 'thu tu chuc tet:3'], answer: a => a.tx('Câu quen thuộc: **"Mùng Một tết cha, mùng Hai tết mẹ, mùng Ba tết thầy"**. Ngày đầu năm thăm họ nội, ngày thứ hai thăm họ ngoại, ngày thứ ba thăm thầy cô. Nay nhiều nhà linh hoạt hơn nhưng ý nghĩa nhớ ơn vẫn giữ nguyên.', 'A saying goes: **day one for father, day two for mother, day three for teachers**, visiting the paternal family, the maternal family, then teachers. Many families are more flexible today, but the gratitude remains.'), ask: { vi: 'Đi chúc Tết theo thứ tự nào?', en: 'Who to visit first at Tết?' } },
  { id: 'custom_taboo', kw: ['kieng ky:3', 'kieng gi:3', 'dieu kieng:3', 'khong nen lam gi:3', 'taboo:3', 'avoid during tet:3', 'quet nha:2'], answer: a => a.tx('Vài điều nhiều người kiêng ngày đầu năm: quét nhà đổ rác mùng Một (sợ quét lộc đi), cãi vã, làm vỡ đồ, cho lửa và nước, mặc toàn đồ đen trắng, vay mượn tiền. Đây là phong tục dân gian, mỗi nhà giữ một ít tùy quan niệm.', 'Some avoid on New Year Day: sweeping and taking out rubbish (sweeping luck away), arguing, breaking things, giving away fire or water, wearing all black or white, and borrowing money. These are folk customs; each family keeps what it likes.'), ask: { vi: 'Ngày Tết kiêng gì?', en: 'Tết taboos' } },
  { id: 'red_meaning', kw: ['vi sao+mau do:4', 'tai sao+mau do:4', 'mau do+tet:3', 'mau do+ynghia:3', 'vi sao mau do:3', 'tai sao mau do:3', 'y nghia mau do:3', 'mau do tet:3', 'why red:3', 'meaning of red:3', 'mau vang tet:2'], answer: a => a.tx('Ngày Tết, **màu đỏ** tượng trưng may mắn, hạnh phúc và xua điều xui. **Màu vàng** gắn với phú quý, thịnh vượng. Vì vậy phần lớn bao lì xì là đỏ và vàng. Bộ THTTEX năm nay có thêm sắc xanh ngọc, xanh đêm và xanh trời để hợp với tinh thần phát triển xanh.', 'At Tết, **red** means luck and happiness and wards off misfortune; **gold** means wealth. This year THTTEX also adds jade, midnight and sky blue to reflect its green growth spirit.'), ask: { vi: 'Vì sao Tết chuộng màu đỏ?', en: 'Why red at Tết?' } },

  /* ---------- Lời chúc ---------- */
  { id: 'wish', weight: 1.1, needAudience: 1, kw: ['chuc:2.5', 'loichuc cho nguoi nay:4', 'a wish for them:4', 'loichuc:3', 'chuc gi:3', 'cau chuc hay:3', 'chuc sao:2', 'loichuc khac:3', 'another wish:3', 'give me a wish:3', 'viet loichuc:3', 'loichuc cho:3', 'chuc:1', 'another one:2', 'cau khac:2'], boostAfter: ['wish'],
    answer: a => { const k = a.E.audience && WISH[a.E.audience] ? a.E.audience : (/khac|another|nua|nguoi nay|them|for them/.test(a.E.t) && a.ctx.wishAud) || null;
      let list; if (k) { list = WISH[k][a.L]; a.ctx.wishAud = k; } else { list = a.T[a.L].wishes; a.ctx.wishAud = null; }
      let i; do { i = Math.floor(Math.random() * list.length); } while (list.length > 1 && i === a.ctx.wishIdx); a.ctx.wishIdx = i;
      return { text: `“${list[i]}”`, chips: a.L === 'en' ? ['Another wish', 'For clients', 'For my manager', 'For family'] : ['Lời chúc khác', 'Chúc khách hàng', 'Chúc sếp', 'Chúc gia đình'] }; },
    ask: { vi: 'Cho mình một lời chúc', en: 'Give me a wish' } },

  /* ---------- Mini game và các mục ---------- */
  { id: 'game_list', kw: ['minigame:3', 'co nhung minigame nao:3', 'danh sach minigame:3', 'choi gi:3', 'what minigame:3', 'tro vui:2'],
    answer: a => { const g = a.T[a.L].game.groups; return { text: a.tx('Mini game dự kiến ra mắt theo từng dịp:\n', 'Mini games planned for each occasion:\n') + g.map(G => `**${G.t}:** ${G.items.map(x => x[0]).join(', ')}`).join('\n') + '\n' + link(a.tx('Mở Mini game sự kiện', 'Open event mini games'), 'mini-game') }; },
    ask: { vi: 'Có những mini game nào?', en: 'What mini games are there?' } },
  { id: 'game_when', kw: ['bao gio+minigame:3', 'khi nao+minigame:3', 'khi nao choi:3', 'bao gio choi:3', 'choi duoc chua:3', 'minigame khi nao:3', 'bao gio ra mat:3', 'khi nao mo:3', 'when can i play:3', 'when will it launch:3', 'sap ra mat:2', 'coming soon:2'],
    answer: a => ({ text: a.tx('Các mini game và mục đang **sắp ra mắt** sẽ lần lượt mở theo từng dịp: Tết, tất niên và tân niên, khai xuân và các ngày lễ trong năm. Ngày mở chính thức sẽ báo trên web. Bạn muốn biết sớm hơn thì mình chuyển câu hỏi tới admin nhé.', 'Games and sections marked **coming soon** open with each occasion: Tết, year end and New Year gatherings, the first day back and holidays. Launch dates will be posted on the site. Want to know sooner? I can ask the admin.'), escalate: true }),
    ask: { vi: 'Khi nào mini game ra mắt?', en: 'When do the games launch?' } },
  ...GAMES.map(([id, kw, gi, ii]) => ({ id, kw: kw.map(k => k.includes(':') ? k : k + ':3'),
    answer: a => { const it = a.T[a.L].game.groups[gi].items[ii]; return { text: a.tx(`**${it[0]}** (nhóm ${a.T.vi.game.groups[gi].t}): ${it[1]}\nTrò chơi này đang sắp ra mắt.\n${link('Xem mini game', 'mini-game')}`, `**${it[0]}** (${a.T.en.game.groups[gi].t}): ${it[1]}\nThis game is coming soon.\n${link('See mini games', 'mini-game')}`) }; } })),
  { id: 'sec_calendar', kw: ['lich su kien:3', 'event calendar:3', 'muc lich:3'], answer: a => ({ text: a.tx(`${link('Lịch sự kiện', 'lich-su-kien')} sẽ gom mọi buổi gặp mặt nội bộ trên một dòng thời gian: thời gian, địa điểm, người phụ trách, và lưu vào lịch điện thoại bằng một lần bấm. Mục này đang sắp ra mắt.`, `The ${link('Event calendar', 'lich-su-kien')} will list every internal gathering with time, venue and contact, plus one tap saving to your phone. Coming soon.`) }), ask: { vi: 'Mục Lịch sự kiện có gì?', en: 'What is the Event calendar?' } },
  { id: 'sec_ecard', kw: ['thiep:3', 'thiep tet:3', 'thiep chuc tet:3', 'ecard:3', 'e card:3', 'thiep dien tu:3', 'gui thiep:3'], answer: a => ({ text: a.tx(`${link('Thiệp chúc Tết', 'thiep-chuc-tet')} sẽ cho bạn chọn một mẫu lì xì, viết vài dòng cảm ơn đồng nghiệp rồi gửi đường link để người nhận tự mở thiệp. Mục này đang sắp ra mắt. Trong lúc chờ, mình có thể gợi ý lời chúc cho bạn.`, `${link('New Year eCards', 'thiep-chuc-tet')} will let you pick an envelope, write a few lines and send a link so your colleague opens the card. Coming soon. Meanwhile, I can suggest a wish.`), chips: a.L === 'en' ? ['Give me a wish'] : ['Gợi ý lời chúc cho đồng nghiệp'] }), ask: { vi: 'Gửi thiệp chúc Tết thế nào?', en: 'How do I send an eCard?' } },
  { id: 'sec_gallery', kw: ['gui anh:3', 'anh+nam ngoai:3', 'anh+o dau:2', 'thu vien:3', 'anh su kien:3', 'hinh su kien:3', 'video su kien:3', 'gallery:3', 'photos:3', 'khoanh khac:3', 'anh tatnien:3'], answer: a => ({ text: a.tx(`${link('Thư viện khoảnh khắc', 'thu-vien')} sẽ lưu ảnh và video các sự kiện THTTEX theo năm và theo dịp. Mục này đang sắp ra mắt. Bạn có ảnh muốn góp thì gửi anh Thanh Đoàn nhé.`, `The ${link('Moments gallery', 'thu-vien')} will hold THTTEX event photos and videos by year and occasion. Coming soon. Have photos to share? Send them to Thanh Đoàn.`), links: ['zalo'] }), ask: { vi: 'Ảnh sự kiện xem ở đâu?', en: 'Where are event photos?' } },
  { id: 'sec_design', kw: ['thiet ke theo nhu cau:3', 'dat thiet ke:3', 'nho thiet ke:3', 'can thiet ke:3', 'yeu cau thiet ke:3', 'thiet ke backdrop:3', 'backdrop:3', 'standee:3', 'thiep moi:3', 'banner:3', 'design request:3', 'lam video:2'], answer: a => ({ text: a.tx(`Truyền thông THTTEX nhận thiết kế cho sự kiện của các phòng ban: backdrop, standee, thiệp mời, bao lì xì, banner, slide, video mở màn. Biểu mẫu đặt yêu cầu ở mục ${link('Thiết kế theo nhu cầu', 'thiet-ke')} đang sắp ra mắt. Trong lúc chờ, bạn nhắn anh Thanh Đoàn kèm nội dung, số lượng và thời hạn nhé.`, `The Communications team designs for department events: backdrops, standees, invitations, envelopes, banners, slides and opening videos. The request form under ${link('Design on request', 'thiet-ke')} is coming soon. Meanwhile, message Thanh Đoàn with the brief, quantity and deadline.`), links: ['zalo', 'mail'] }), ask: { vi: 'Nhờ Truyền thông THTTEX thiết kế', en: 'Request a design' } },
  { id: 'contact', kw: ['lienhe:3', 'lienhe admin:3', 'admin:2', 'gap ai:2', 'hoi ai:2', 'who to contact:3', 'reach you:2'], answer: a => ({ text: a.tx('Bạn liên hệ anh **Thanh Đoàn**, Truyền thông THTTEX:\n• Zalo và điện thoại: **0986 164 209**\n• Email: **thanh.dt@thttextile.com.vn**', 'Contact **Thanh Đoàn**, THTTEX Communications:\n• Zalo and phone: **0986 164 209**\n• Email: **thanh.dt@thttextile.com.vn**'), links: ['zalo', 'mail', 'call'] }), ask: { vi: 'Liên hệ admin', en: 'Contact the admin' } },
  { id: 'send_admin', kw: ['gui+admin:3', 'chuyen+admin:3', 'cau hoi+admin:3', 'hoi+admin:2', 'gui cho admin:3', 'chuyen cho admin:3', 'chuyen cau hoi:3', 'hoi admin:3', 'nho admin tra loi:3', 'send to admin:3', 'ask the admin:3', 'forward my question:3'], answer: a => ({ text: a.tx('Được chứ. Bạn gõ câu hỏi hoặc nội dung muốn gửi, mình sẽ chuyển tới anh Thanh Đoàn.', 'Sure. Type your question or message and I will pass it to Thanh Đoàn.'), escalate: 'compose' }), ask: { vi: 'Gửi câu hỏi cho admin', en: 'Send a question to the admin' } },
  { id: 'about_site', kw: ['ai lam+web:3', 'ai lam ra:3', 'trang web nay:3', 'web nay la gi:3', 'website nay:3', 'trang nay de lam gi:3', 'ai lam web:3', 'ai thiet ke web:3', 'what is this site:3', 'who made:3', 'muc dich:2'], answer: a => a.tx('Đây là website sự kiện nội bộ của **Truyền thông THTTEX** cho mùa Tết Đinh Mùi 2027, do anh Thanh Đoàn thiết kế và phát triển. Hiện bạn có thể xem và chấm điểm 13 mẫu bao lì xì. Mini game, lịch sự kiện, thiệp Tết và thư viện ảnh sẽ lần lượt ra mắt.', 'This is the internal events site of **THTTEX Communications** for Tết 2027, designed and built by Thanh Đoàn. Right now you can explore and rate 13 envelope designs; mini games, the calendar, eCards and a gallery will follow.'), ask: { vi: 'Website này để làm gì?', en: 'What is this site for?' } },
  { id: 'company', kw: ['congty:3', 'be ready be green:3', 'slogan:3', 'khau hieu:3', 'thttex la gi:3'], answer: a => ({ text: a.tx('**THTTEX** (Trần Hiệp Thành) hoạt động trong ngành dệt may, với khẩu hiệu **"Be Ready Be Green"** in trên logo. Tinh thần phát triển xanh xuất hiện trong nhiều mẫu bao năm nay, ví dụ LX27 08 Sợi Xanh Vươn Xa và LX27 10 Chân Trời Tươi Mới. Thông tin chi tiết về công ty, bạn hỏi Truyền thông THTTEX nhé.', '**THTTEX** (Trần Hiệp Thành) works in textiles, with the slogan **"Be Ready Be Green"** on its logo. That green spirit runs through several envelopes this year, such as LX27 08 Weave of Tomorrow and LX27 10 Fresh Horizon. For company details, ask the Communications team.'), escalate: true }), ask: { vi: 'THTTEX là công ty gì?', en: 'What is THTTEX?' } },

  /* ---------- Giới hạn cuối ---------- */
  { id: 'fallback', kw: [], answer: a => ({ text: a.tx('Câu này mình chưa có câu trả lời chắc chắn. Để bạn nhận được câu trả lời chính xác và hài lòng nhất, mình gửi nội dung này tới anh Thanh Đoàn (Truyền thông THTTEX) nhé? Hoặc bạn liên hệ trực tiếp qua Zalo **0986 164 209** hay email **thanh.dt@thttextile.com.vn**.', 'I do not have a reliable answer for that yet. To get you the most accurate answer, shall I send this to Thanh Đoàn in Communications? Or contact him directly on Zalo **0986 164 209** or at **thanh.dt@thttextile.com.vn**.'), escalate: 'offer' }) }
];
