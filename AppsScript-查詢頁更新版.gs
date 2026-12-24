/**
 * 溪海國小智慧巡堂 — Apps Script 完整更新版（選用）
 * ============================================================
 * 背景：巡堂表單（index.html）與查詢頁（inquiry.html）共用「同一支」Apps Script、
 *      同一條 /exec 端點：表單用 doPost 寫入，查詢頁用 doGet 讀取。
 *      本檔是這支程式的完整取代版，doPost 與 doGet 都包含，可整份貼上取代。
 *
 * 用途：讓查詢結果多帶「節次、班級、具體建議」三個欄位。
 *      新版 inquiry.html 已預留：回傳有這三欄就自動顯示，沒有就維持原樣。
 *      不換這支程式，新版頁面照常運作；本更新純屬選用。
 *
 * 安裝方式（重要：網址不能變）
 * 1. 打開巡堂系統的那個 Apps Script 專案。
 * 2. 先把舊程式碼整份複製到別處備份。
 * 3. 把本檔內容整份貼上、取代舊程式碼；依下方 CONFIG 改成您的試算表設定。
 * 4. 部署 → 管理部署作業 → 選現有的部署 → 編輯（鉛筆圖示）→ 版本選「新版本」→ 部署。
 *    這樣 /exec 網址不變，兩個頁面都不用再改。
 *
 * 若您的試算表欄位順序與 COLUMN_KEYS 不同，請只改 COLUMN_KEYS 這一行，
 * 依您試算表「實際的欄位由左到右順序」填入對應的鍵名；沒有的欄位填 ''。
 * （doPost 寫入與 doGet 讀取共用同一份對照，不會寫錯欄。）
 */

// ===== CONFIG：請依您的試算表調整 =====
const SPREADSHEET_ID = '';            // 留空 = 使用與本專案綁定的試算表；若專案未綁定試算表，請填入試算表 ID
const SHEET_NAME = '工作表1';          // 巡堂紀錄所在的工作表名稱
// 試算表欄位由左到右的鍵名對照（第 1 欄通常是時間戳）
const COLUMN_KEYS = ['timestamp', 'observer', 'date_observe', 'period', 'teacher_name',
                     'grade_class', 'subject', 'interaction_score', 'engagement_score',
                     'teaching_highlights', 'suggestions'];
const HEADER_ROW = 1;                  // 表頭在第幾列（資料從下一列開始）
// =======================================

function getSheet_() {
  const ss = SPREADSHEET_ID ? SpreadsheetApp.openById(SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME);
}

/** 表單送出：把一筆巡堂紀錄附加到試算表最後一列 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const row = COLUMN_KEYS.map(key => {
      if (key === 'timestamp') return new Date();
      if (!key) return '';
      return data[key] !== undefined ? data[key] : '';
    });
    getSheet_().appendRow(row);
    return json_({ status: 'success' });
  } catch (err) {
    return json_({ status: 'error', message: String(err) });
  }
}

/** 查詢頁讀取：action=search 回傳 JSON；action=export 下載 CSV */
function doGet(e) {
  const action = (e.parameter.action || 'search').toString();
  const teacher = (e.parameter.teacher || '').toString().trim();

  if (action === 'export') return exportCsv_(teacher);

  const rows = readRows_();
  const data = teacher ? rows.filter(r => String(r.teacher_name || '').includes(teacher)) : rows;
  return json_({ status: 'success', data: data });
}

function exportCsv_(teacher) {
  const rows = readRows_();
  const data = teacher ? rows.filter(r => String(r.teacher_name || '').includes(teacher)) : rows;
  const keys = ['date_observe', 'period', 'grade_class', 'teacher_name', 'subject',
                'interaction_score', 'engagement_score', 'teaching_highlights', 'suggestions', 'observer'];
  const head = ['日期', '節次', '班級', '教師', '科目', '互動', '專注', '亮點', '具體建議', '巡堂人員'];
  const esc = v => '"' + String(v === undefined || v === null ? '' : v).replace(/"/g, '""') + '"';
  const lines = [head.map(esc).join(',')];
  data.forEach(r => lines.push(keys.map(k => esc(r[k])).join(',')));
  const csv = '\ufeff' + lines.join('\r\n'); // 加 BOM，Excel 開啟不亂碼
  return ContentService.createTextOutput(csv)
    .setMimeType(ContentService.MimeType.CSV)
    .downloadAsFile('巡堂紀錄.csv');
}

function readRows_() {
  const sheet = getSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow <= HEADER_ROW) return [];
  const width = COLUMN_KEYS.length;
  const values = sheet.getRange(HEADER_ROW + 1, 1, lastRow - HEADER_ROW, width).getValues();
  return values
    .filter(row => row.some(c => c !== '' && c !== null))
    .map(row => {
      const obj = {};
      COLUMN_KEYS.forEach((key, i) => { if (key) obj[key] = row[i] instanceof Date ? row[i].toISOString() : row[i]; });
      return obj;
    });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
