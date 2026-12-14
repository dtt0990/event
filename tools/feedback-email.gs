/* Kho dữ liệu chung cho website Truyền thông THTTEX | Sự kiện.
   Một web app làm hai việc:
   1. Chấm sao: lưu điểm của mọi người vào trang tính "Chấm sao". Web đọc lại để ai cũng thấy cùng một bảng điểm.
      Mỗi người chỉ có một điểm cho mỗi mẫu; chấm lại thì điểm cũ được thay.
   2. Góp ý: gửi email về địa chỉ bên dưới và ghi thêm vào trang tính "Góp ý".

   Cách dùng:
   1. Tạo một Google Sheet mới, đặt tên tùy ý. Vào Tiện ích mở rộng > Apps Script, xóa mã mẫu, dán toàn bộ đoạn này, bấm Lưu.
   2. Bấm Triển khai > Tùy chọn triển khai mới > chọn loại Ứng dụng web.
      Thực thi dưới dạng: Tôi. Người có quyền truy cập: Bất kỳ ai.
   3. Cấp quyền khi Google hỏi, rồi chép địa chỉ ứng dụng web (kết thúc bằng /exec)
      dán vào FEEDBACK.endpoint trong assets/js/config.js.
   Khi sửa mã này về sau: Triển khai > Quản lý bản triển khai > Chỉnh sửa > Phiên bản mới, để giữ nguyên địa chỉ. */

const TO = 'thanh.dt@thttextile.com.vn';
const SH_RATE = 'Chấm sao';
const SH_FB = 'Góp ý';

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); }
  return sh;
}
const json_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const time_ = t => Utilities.formatDate(new Date(t || Date.now()), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm');

function doGet(e) {
  if ((e.parameter.action || '') !== 'ratings') return json_({ ok: true });
  const cache = CacheService.getScriptCache(), hit = cache.get('ratings');
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  const sh = sheet_(SH_RATE, ['Mã mẫu', 'Người chấm', 'Số sao', 'Thời gian']);
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues() : [];
  const out = JSON.stringify(rows.filter(r => r[0]).map(r => ({ design: r[0], viewer: r[1], stars: +r[2] })));
  cache.put('ratings', out, 10);
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const f = JSON.parse(e.postData.contents || '{}');
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    if (f.type === 'rating') return rate_(f);
    return feedback_(f);
  } finally { lock.releaseLock(); }
}

function rate_(f) {
  const stars = Math.round(+f.stars);
  if (!/^lx27-\d\d$/.test(f.design || '') || !(stars >= 1 && stars <= 5) || !f.viewer) return json_({ ok: false });
  const sh = sheet_(SH_RATE, ['Mã mẫu', 'Người chấm', 'Số sao', 'Thời gian']);
  const n = sh.getLastRow() - 1, vals = n > 0 ? sh.getRange(2, 1, n, 2).getValues() : [];
  const i = vals.findIndex(r => r[0] === f.design && r[1] === f.viewer);
  if (i >= 0) sh.getRange(i + 2, 3, 1, 2).setValues([[stars, time_(f.at)]]);
  else sh.appendRow([f.design, String(f.viewer).slice(0, 32), stars, time_(f.at)]);
  CacheService.getScriptCache().remove('ratings');
  return json_({ ok: true });
}

function feedback_(f) {
  const time = time_(f.at), reqs = (f.requests || []).map(String);
  const body =
    'Thời gian: ' + time + '\n' +
    'Người góp ý: ' + (f.name || 'Không để tên') + '\n' +
    'Mẫu: ' + (f.code || '') + ' ' + (f.designName || '') + '\n' +
    'Số sao: ' + (f.stars || '') + '\n\n' +
    'Nội dung góp ý:\n• ' + (reqs.join('\n• ') || 'Không có');
  MailApp.sendEmail(TO, 'Góp ý mẫu ' + (f.code || '') + ' | ' + (f.name || 'Khách'), body);
  sheet_(SH_FB, ['Thời gian', 'Tên', 'Mã mẫu', 'Tên mẫu', 'Số sao', 'Nội dung góp ý'])
    .appendRow([time, f.name || '', f.code || '', f.designName || '', f.stars || '', reqs.join(' | ')]);
  return json_({ ok: true });
}

/* Chạy hàm này một lần để tạo sẵn hai trang tính và cấp quyền */
function caiDat() {
  sheet_(SH_RATE, ['Mã mẫu', 'Người chấm', 'Số sao', 'Thời gian']);
  sheet_(SH_FB, ['Thời gian', 'Tên', 'Mã mẫu', 'Tên mẫu', 'Số sao', 'Nội dung góp ý']);
  MailApp.getRemainingDailyQuota();
}
