/**
 * GOOGLE APPS SCRIPT — BACKEND 0Đ CHO THIỆP CƯỚI ONLINE
 * ------------------------------------------------------------------
 * Cách cài đặt (3 phút):
 * 1. Tạo 1 Google Sheet mới trên Google Drive.
 * 2. Vào menu: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa hết code mẫu, dán toàn bộ nội dung file này vào và nhấn Lưu (Ctrl+S).
 * 4. Nhấn Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment):
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi với tư cách: Tôi (Me)
 *    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 * 5. Copy URL Web App nhận được và dán vào `meta.appsScriptUrl` trong file `config.js`.
 */

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  return sheet;
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "wishes";

  if (action === "wishes") {
    const sheet = getOrCreateSheet("Guestbook", [
      "Thời gian",
      "Tên khách",
      "Mối quan hệ",
      "Lời chúc",
      "Kèm quà mừng",
    ]);
    const rows = sheet.getDataRange().getValues();
    const wishes = [];

    for (let i = rows.length - 1; i >= 1; i--) {
      const [createdAt, name, relation, message, hasGift] = rows[i];
      if (!name || !message) continue;
      wishes.push({
        createdAt: String(createdAt || ""),
        name: String(name),
        relation: String(relation || "Khách mời"),
        message: String(message),
        hasGift: hasGift === true || String(hasGift).toLowerCase() === "có",
      });
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true, wishes })).setMimeType(
      ContentService.MimeType.JSON
    );
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const data = JSON.parse(raw);
    const now = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "yyyy-MM-dd HH:mm:ss");

    if (data.type === "rsvp") {
      const sheet = getOrCreateSheet("RSVP", [
        "Thời gian",
        "Tên khách",
        "Trạng thái",
        "Số người",
        "Khách bên",
        "Ghi chú",
      ]);
      sheet.appendRow([
        now,
        data.name || "",
        data.status || "",
        Number(data.guests) || 1,
        data.side || "",
        data.note || "",
      ]);
    } else if (data.type === "wish") {
      const sheet = getOrCreateSheet("Guestbook", [
        "Thời gian",
        "Tên khách",
        "Mối quan hệ",
        "Lời chúc",
        "Kèm quà mừng",
      ]);
      sheet.appendRow([
        now,
        data.name || "",
        data.relation || "Khách mời",
        data.message || "",
        data.hasGift ? "Có" : "",
      ]);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
