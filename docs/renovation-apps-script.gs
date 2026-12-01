/**
 * 建築設計裝修工場 — 詢價表單後端（Google Apps Script）
 *
 * 部署步驟：
 * 1. 建立一個 Google 試算表，選單「擴充功能 → Apps Script」。
 * 2. 把本檔內容貼上，修改 NOTIFY_EMAIL（可留空不寄信）。
 * 3. 「部署 → 新增部署作業 → 類型：網頁應用程式」
 *    執行身分：我；存取權：任何人。
 * 4. 複製產生的網址（https://script.google.com/macros/s/.../exec），
 *    填入 renovation/assets/config.js 的 FORM_ENDPOINT。
 *
 * 每種需求類型會自動建立一個工作表；另有「全部詢價」總表，
 * 包含「負責人」「狀態」「備註」欄位，可直接當作詢價管理看板使用。
 */

const NOTIFY_EMAIL = ''; // 例如 'sales@example.com'；留空則不寄通知信

const TYPE_LABELS = {
  renovate: '我要裝修',
  design: '我要設計',
  worker: '找師傅',
  material: '買建材',
  b2b: 'B2B 合作',
  join: '師傅入駐',
};

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const type = TYPE_LABELS[data.type] ? data.type : 'renovate';
    const label = TYPE_LABELS[type];

    // 總表
    const all = getSheet_(ss, '全部詢價', ['收件時間', '案件編號', '類型', '姓名', '電話', 'Email', 'LINE', '地區', '摘要', '負責人', '狀態', '備註']);
    all.appendRow([
      new Date(), data.id || '', label, data.name || '', "'" + (data.phone || ''), data.email || '',
      data.line || '', data.city || '', summarize_(data), '', '新進件', '',
    ]);

    // 分類表：保留全部欄位
    const fields = data.fields || {};
    const keys = Object.keys(fields);
    const sheet = getSheet_(ss, label, ['收件時間', '案件編號', '姓名', '電話', 'Email', 'LINE', '地區'].concat(keys));
    const header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    keys.forEach(k => { if (header.indexOf(k) === -1) { header.push(k); sheet.getRange(1, header.length).setValue(k); } });
    const row = header.map(h => ({
      '收件時間': new Date(), '案件編號': data.id, '姓名': data.name, '電話': "'" + (data.phone || ''),
      'Email': data.email, 'LINE': data.line, '地區': data.city,
    }[h] ?? fields[h] ?? ''));
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, `【新詢價】${label}｜${data.name}｜${data.id}`, summarize_(data, true));
    }
    return json_({ ok: true, id: data.id });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function getSheet_(ss, name, header) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(header);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, header.length).setFontWeight('bold');
  }
  return sh;
}

function summarize_(d, full) {
  const f = d.fields || {};
  const lines = Object.keys(f).filter(k => f[k] !== '' && f[k] != null).map(k => `${k}：${f[k]}`);
  if (full) lines.unshift(`姓名：${d.name}`, `電話：${d.phone}`, `Email：${d.email || ''}`, `LINE：${d.line || ''}`, `地區：${d.city || ''}`, '');
  return lines.join('\n').slice(0, full ? 5000 : 500);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
