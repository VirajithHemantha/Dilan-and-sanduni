/**
 * Dilan & Sanduni – RSVP and Wishes receiver
 *
 * Sheet: https://docs.google.com/spreadsheets/d/1q9YHm5w9njU3uxXRD40QY5ySa0X8voWVZyUq0TLMy30
 *
 * The "RSVP", "Wishes" and "Summary" tabs (with headers) are created automatically,
 * either by running setup() once or on the first submission.
 *
 * Setup (once):
 *  1. Open the sheet → Extensions → Apps Script.
 *  2. Replace everything in Code.gs with this file and click Save.
 *  3. Choose the "setup" function in the toolbar and click Run. Authorise when asked.
 *     The three tabs appear in the sheet with their headers.
 *  4. Deploy → New deployment → type "Web app".
 *       Execute as:      Me
 *       Who has access:  Anyone
 *  5. Copy the Web app URL (ends in /exec) and set it as VITE_GOOGLE_SCRIPT_URL
 *     in the website's .env and in Vercel → Settings → Environment Variables, then redeploy the site.
 *
 * After editing this script later, use Deploy → Manage deployments → Edit → Version: New version,
 * so the same /exec URL keeps working.
 */

const SPREADSHEET_ID = '1q9YHm5w9njU3uxXRD40QY5ySa0X8voWVZyUq0TLMy30';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Guest Name', 'Invited As', 'Prefix', 'Response', 'Attending Count', 'Submitted At (ISO)'],
    row: function (p) {
      const attending = p.status === 'accept';
      return [
        new Date(),
        sanitize(p.name),
        sanitize(p.invitedAs),
        sanitize(p.prefix),
        attending ? 'Attending' : 'Not attending',
        attending ? Math.max(1, toCount(p.attendingCount)) : 0,
        sanitize(p.submittedAt),
      ];
    },
  },
  wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Guest Name', 'Invited As', 'Wish', 'Submitted At (ISO)'],
    row: function (p) {
      return [new Date(), sanitize(p.name), sanitize(p.invitedAs), sanitize(p.message, 1000), sanitize(p.submittedAt)];
    },
  },
};

const SUMMARY_SHEET = 'Summary';
const HEADER_BG = '#F6E4E1';
const HEADER_FG = '#8A6230';

/** Run once from the editor to create every tab with its headers. */
function setup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (key) { getOrCreateSheet(ss, SHEETS[key]); });
  ensureSummarySheet(ss);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000); // two guests submitting at once must not write to the same row
  try {
    const key = String((e && e.parameter && e.parameter.sheet) || '').toLowerCase();
    const def = SHEETS[key];
    if (!def) {
      return jsonResponse({ ok: false, error: 'Invalid sheet name. Use rsvp or wishes.' });
    }

    const payload = JSON.parse((e && e.parameter && e.parameter.payload) || '{}');
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    getOrCreateSheet(ss, def).appendRow(def.row(payload));
    ensureSummarySheet(ss);

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error && error.message ? error.message : error) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: 'dilan-sanduni-wedding', timestamp: new Date().toISOString() });
}

/** Creates the tab if missing and writes styled headers if it is empty. */
function getOrCreateSheet(ss, def) {
  const sheet = ss.getSheetByName(def.name) || ss.insertSheet(def.name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(def.headers);
    sheet.getRange(1, 1, 1, def.headers.length)
      .setFontWeight('bold')
      .setBackground(HEADER_BG)
      .setFontColor(HEADER_FG);
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm');
    sheet.setColumnWidths(1, def.headers.length, 170);
    if (def.name === SHEETS.wishes.name) {
      sheet.setColumnWidth(4, 420);
      sheet.getRange('D:D').setWrap(true);
    }
  }
  return sheet;
}

/** Totals that update automatically as replies come in. */
function ensureSummarySheet(ss) {
  if (ss.getSheetByName(SUMMARY_SHEET)) return;
  const s = ss.insertSheet(SUMMARY_SHEET);
  const r = "'" + SHEETS.rsvp.name + "'";
  const w = "'" + SHEETS.wishes.name + "'";
  const rows = [
    ['Summary', ''],
    ['Total RSVP responses', '=COUNTA(' + r + '!E2:E)'],
    ['Attending (responses)', '=COUNTIF(' + r + '!E2:E,"Attending")'],
    ['Not attending (responses)', '=COUNTIF(' + r + '!E2:E,"Not attending")'],
    ['Total guests attending', '=SUM(' + r + '!F2:F)'],
    ['Wishes received', '=COUNTA(' + w + '!D2:D)'],
  ];
  s.getRange(1, 1, rows.length, 2).setValues(rows);
  s.getRange('A1:B1').setFontWeight('bold').setBackground(HEADER_BG).setFontColor(HEADER_FG);
  s.getRange('A2:A' + rows.length).setFontWeight('bold');
  s.setColumnWidth(1, 240);
  s.setColumnWidth(2, 120);
}

function toCount(value) {
  const n = parseInt(value, 10);
  return isNaN(n) || n < 0 ? 0 : Math.min(n, 50);
}

function sanitize(value, maxLen) {
  if (value === null || value === undefined) return '';
  // Stop text starting with = + - @ being run as a spreadsheet formula
  return String(value).trim().replace(/^[=+\-@]/, "'$&").slice(0, maxLen || 200);
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
