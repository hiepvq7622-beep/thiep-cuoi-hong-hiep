/**
 * Module tạo file .ics (Apple Calendar / Outlook / Android) và link Google Calendar
 */
window.WeddingCalendar = (function () {
  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function toICSDate(dateISO, timeHHMM) {
    const [y, m, d] = dateISO.split("-");
    const [hh, mm] = timeHHMM.split(":");
    return `${y}${m}${d}T${pad(hh)}${pad(mm)}00`;
  }

  function escapeICS(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;")
      .replace(/\n/g, "\\n");
  }

  function buildICSContent(events, coupleNames) {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ThiepCuoiOnline//VI",
      "CALSCALE:GREGORIAN",
    ];

    events.forEach((ev) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${ev.id}-${ev.dateISO}@thiepcuoi`,
        `DTSTART;TZID=Asia/Ho_Chi_Minh:${toICSDate(ev.dateISO, ev.startTime)}`,
        `DTEND;TZID=Asia/Ho_Chi_Minh:${toICSDate(ev.dateISO, ev.endTime)}`,
        `SUMMARY:${escapeICS(`${ev.title} — ${coupleNames}`)}`,
        `LOCATION:${escapeICS(`${ev.venue}, ${ev.address}`)}`,
        `DESCRIPTION:${escapeICS(`Trân trọng kính mời bạn tham dự ${ev.title} của ${coupleNames}.`)}`,
        "END:VEVENT"
      );
    });

    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  }

  function downloadICS(filename, events, coupleNames) {
    const content = buildICSContent(events, coupleNames);
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function buildGoogleCalendarUrl(ev, coupleNames) {
    const dates = `${toICSDate(ev.dateISO, ev.startTime)}/${toICSDate(ev.dateISO, ev.endTime)}`;
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `${ev.title} — ${coupleNames}`,
      dates,
      ctz: "Asia/Ho_Chi_Minh",
      location: `${ev.venue}, ${ev.address}`,
      details: `Trân trọng kính mời bạn tham dự ${ev.title} của ${coupleNames}.`,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function openModal(ev, allEvents, coupleNames) {
    const modal = document.getElementById("modal-calendar");
    const title = document.getElementById("cal-modal-title");
    const box = document.getElementById("cal-options");

    title.textContent = `Thêm "${ev.title}" vào lịch`;
    box.innerHTML = "";

    const btnPhone = document.createElement("button");
    btnPhone.type = "button";
    btnPhone.className = "cal-option";
    btnPhone.innerHTML = `<span>Lịch trên điện thoại (iPhone / Android .ics)</span><span>↓</span>`;
    btnPhone.addEventListener("click", () => {
      downloadICS(`${ev.id}.ics`, [ev], coupleNames);
      window.showToast?.("Đã tải file lịch .ics");
      modal.classList.remove("is-open");
    });

    const linkGoogle = document.createElement("a");
    linkGoogle.className = "cal-option";
    linkGoogle.href = buildGoogleCalendarUrl(ev, coupleNames);
    linkGoogle.target = "_blank";
    linkGoogle.rel = "noopener";
    linkGoogle.innerHTML = `<span>Mở Google Calendar</span><span>↗</span>`;

    const btnAll = document.createElement("button");
    btnAll.type = "button";
    btnAll.className = "cal-option";
    btnAll.innerHTML = `<span>Tải trọn bộ lịch cả ngày cưới (${allEvents.length} sự kiện)</span><span>↓</span>`;
    btnAll.addEventListener("click", () => {
      downloadICS("ngay-cuoi.ics", allEvents, coupleNames);
      window.showToast?.("Đã tải trọn bộ lịch ngày cưới");
      modal.classList.remove("is-open");
    });

    box.append(btnPhone, linkGoogle, btnAll);
    modal.classList.add("is-open");
  }

  return { openModal, downloadICS, buildGoogleCalendarUrl };
})();
