/**
 * GOOGLE APPS SCRIPT — BACKEND 0Đ CHO THIỆP CƯỚI ONLINE
 * ------------------------------------------------------------------
 * 1. Mở Google Sheet, chọn Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Dán toàn bộ nội dung file này và nhấn Lưu.
 * 3. Triển khai dưới dạng Web app, thực thi với tư cách Tôi (Me),
 *    cấp quyền truy cập cho Bất kỳ ai (Anyone). Với Web app đã có,
 *    chỉnh sửa bản triển khai và chọn phiên bản mới.
 * 4. Dán URL /exec vào meta.appsScriptUrl trong config.js.
 * 5. Script tự thêm tiêu đề ID ở cột G của RSVP và cột F của Guestbook
 *    khi ghi lần đầu. Giữ thứ tự các cột hiện có. Các dòng cũ vẫn đọc được
 *    và giữ trống ID, nên không thể cập nhật theo ID với RSVP đã ghi trước đây.
 */

const RSVP_HEADERS = ["Thời gian", "Tên khách", "Trạng thái", "Số người", "Khách bên", "Ghi chú", "ID"];
const WISH_HEADERS = ["Thời gian", "Tên khách", "Mối quan hệ", "Lời chúc", "Kèm quà mừng", "ID"];

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
  } else {
    const idHeader = sheet.getRange(1, headers.length);
    const existing = idHeader.getValue();
    if (existing === "") idHeader.setValue("ID").setFontWeight("bold");
    else if (existing !== "ID") throw new Error("Cột ID đang được dùng cho dữ liệu khác.");
  }
  return sheet;
}

function doGet(e) {
  try {
    const action = e?.parameter?.action || "wishes";
    if (action !== "wishes") return jsonResponse({ ok: false, error: "Hành động không hợp lệ." });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Guestbook");
    const lastRow = sheet ? sheet.getLastRow() : 0;
    const count = Math.min(100, lastRow - 1);
    const rows = count > 0 ? sheet.getRange(lastRow - count + 1, 1, count, WISH_HEADERS.length).getValues() : [];
    const wishes = rows.reverse().filter((row) => row[1] && row[3]).map((row) => {
      const [createdAt, name, relation, message, hasGift, id] = row;
      return {
        createdAt: String(createdAt || ""),
        name: String(name),
        relation: String(relation || "Khách mời"),
        message: String(message),
        hasGift: hasGift === true || String(hasGift).toLowerCase() === "có",
        id: String(id || ""),
      };
    });

    return jsonResponse({ ok: true, wishes });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, error: "Không đọc được sổ lưu bút. Vui lòng thử lại." });
  }
}

function validatedText(value, label, limit, required = true) {
  if (typeof value !== "string") throw new Error(`${label} phải là văn bản.`);
  const trimmed = value.trim();
  if (required && !trimmed) throw new Error(`Vui lòng nhập ${label}.`);
  if (trimmed.length > limit) throw new Error(`${label} tối đa ${limit} ký tự.`);
  return trimmed;
}

function parseSubmission(e) {
  let data;
  try {
    data = JSON.parse(e?.postData?.contents);
  } catch {
    throw new Error("Dữ liệu gửi lên không phải JSON hợp lệ.");
  }

  if (data?.type !== "rsvp" && data?.type !== "wish") throw new Error("Loại dữ liệu không hợp lệ.");
  if (typeof data.id !== "string" || !/^[a-zA-Z0-9-]{1,80}$/.test(data.id)) {
    throw new Error("ID gửi không hợp lệ.");
  }

  const entry = { type: data.type, id: data.id, name: validatedText(data.name, "Tên khách", 60) };
  if (data.type === "rsvp") {
    if (!["Chắc chắn đến", "Dự tiệc online", "Rất tiếc, không đến được"].includes(data.status) ||
        !["Nhà gái", "Nhà trai"].includes(data.side)) {
      throw new Error("Trạng thái tham dự hoặc bên khách không hợp lệ.");
    }
    if (!Number.isInteger(data.guests) || data.guests < 1 || data.guests > 10) {
      throw new Error("Số người phải là số nguyên từ 1 đến 10.");
    }
    const note = validatedText(data.note, "Ghi chú", 300, false);
    return { ...entry, status: data.status, guests: data.guests, side: data.side, note };
  }

  if (typeof data.hasGift !== "boolean") throw new Error("Trạng thái quà mừng không hợp lệ.");
  const relation = validatedText(data.relation, "Mối quan hệ", 60, false) || "Khách mời";
  const message = validatedText(data.message, "Lời chúc", 500);
  return { ...entry, relation, message, hasGift: data.hasGift };
}

function sheetText(value) {
  return /^[=+\-@']/.test(value) ? "'" + value : value;
}

function doPost(e) {
  let entry;
  try {
    entry = parseSubmission(e);
  } catch (error) {
    return jsonResponse({ ok: false, error: error.message });
  }

  try {
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) {
      return jsonResponse({ ok: false, error: "Máy chủ đang bận. Vui lòng thử lại." });
    }
    try {
      const isRsvp = entry.type === "rsvp";
      const headers = isRsvp ? RSVP_HEADERS : WISH_HEADERS;
      const sheet = getOrCreateSheet(isRsvp ? "RSVP" : "Guestbook", headers);
      const lastRow = sheet.getLastRow();
      const existing = lastRow > 1
        ? sheet.getRange(2, headers.length, lastRow - 1, 1).createTextFinder(entry.id).matchEntireCell(true).matchCase(true).findNext()
        : null;

      if (!isRsvp && existing) return jsonResponse({ ok: true, id: entry.id });

      const now = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "yyyy-MM-dd HH:mm:ss");
      const row = isRsvp
        ? [now, sheetText(entry.name), entry.status, entry.guests, entry.side, sheetText(entry.note), entry.id]
        : [now, sheetText(entry.name), sheetText(entry.relation), sheetText(entry.message), entry.hasGift ? "Có" : "", entry.id];

      if (!existing && lastRow === sheet.getMaxRows()) sheet.insertRowsAfter(lastRow, 1);
      const target = sheet.getRange(existing ? existing.getRow() : lastRow + 1, 1, 1, headers.length);
      target.setNumberFormats([headers.map((_, index) => isRsvp && index === 3 ? "0" : "@")]);
      target.setValues([row]);
      SpreadsheetApp.flush();
      return jsonResponse({ ok: true, id: entry.id });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, error: "Không ghi được vào Google Sheets. Vui lòng thử lại." });
  }
}
