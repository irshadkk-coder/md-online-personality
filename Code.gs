/**
 * Razorpay Payments -> Google Sheets Sync (No backend, no webhook)
 *
 * Reads RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET from Script Properties.
 * Only touches the "Payments" tab. No doGet/doPost web app endpoints.
 */

// --- Configuration ---
const SHEET_NAME = 'Payments';
const EXPECTED_AMOUNT_PAISE = 88500; // Rs 885 in paise. Set to null to disable amount filtering.
const BATCH_LABEL = 'Batch 1';
const LOOKBACK_HOURS = 48;

const HEADERS = [
  'Registration Date',
  'Name',
  'Email',
  'WhatsApp',
  'Class/Batch',
  'Amount (INR)',
  'Payment Status',
  'Razorpay Payment ID',
  'Razorpay Order ID',
  'Raw Notes (JSON)',
];

const PAYMENT_ID_COL = 8; // 1-based index of "Razorpay Payment ID"

/**
 * Main sync function. Fetches captured Razorpay payments from the last LOOKBACK_HOURS
 * and appends any new payments to the "Payments" tab.
 */
function syncRazorpayPayments() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    Logger.log('Could not acquire lock; another sync run is already in progress.');
    return;
  }

  try {
    const sheet = getPaymentsSheet_();
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    }

    const existingIds = getExistingPaymentIds_(sheet);
    const payments = fetchRecentPayments_();

    const rowsToAdd = [];
    for (let i = 0; i < payments.length; i++) {
      const p = payments[i];
      if (p.status !== 'captured') continue;
      if (EXPECTED_AMOUNT_PAISE && p.amount !== EXPECTED_AMOUNT_PAISE) continue;
      if (!p.id || existingIds.has(String(p.id))) continue;

      existingIds.add(String(p.id));
      rowsToAdd.push(formatPaymentRow_(p));
    }

    if (rowsToAdd.length > 0) {
      const startRow = sheet.getLastRow() + 1;
      sheet.getRange(startRow, 1, rowsToAdd.length, HEADERS.length).setValues(rowsToAdd);
    }

    Logger.log('Sync complete. Added ' + rowsToAdd.length + ' new payment(s).');
  } catch (err) {
    Logger.log('Error in syncRazorpayPayments: ' + (err && err.message ? err.message : String(err)));
  } finally {
    lock.releaseLock();
  }
}

/**
 * Helper 1: Verifies that Script Properties keys work with Razorpay.
 * Logs only "OK" and the HTTP status code (never logs keys).
 */
function testConnection() {
  try {
    const res = callRazorpayApi_('/v1/payments?count=1');
    const code = res.getResponseCode();
    if (code >= 200 && code < 300) {
      Logger.log('OK (HTTP ' + code + ')');
    } else {
      Logger.log('Connection failed (HTTP ' + code + '). Check your Razorpay keys in Script Properties.');
    }
  } catch (err) {
    Logger.log('Error in testConnection: ' + (err && err.message ? err.message : String(err)));
  }
}

/**
 * Helper 2: Logs the notes object of the latest captured payment
 * so you can inspect the exact custom field names from your Payment Page.
 */
function logSampleNotes() {
  try {
    const res = callRazorpayApi_('/v1/payments?count=20');
    const code = res.getResponseCode();
    if (code < 200 || code >= 300) {
      Logger.log('Failed to fetch payments (HTTP ' + code + ').');
      return;
    }

    const data = JSON.parse(res.getContentText());
    const items = data.items || [];
    const captured = items.find(function (p) {
      return p.status === 'captured';
    });

    if (!captured) {
      Logger.log('No captured payments found in the latest 20 payments.');
      return;
    }

    Logger.log('Latest captured payment ID: ' + captured.id);
    Logger.log('Notes: ' + JSON.stringify(captured.notes || {}));
  } catch (err) {
    Logger.log('Error in logSampleNotes: ' + (err && err.message ? err.message : String(err)));
  }
}

/**
 * Helper 3: Creates a time-driven trigger to run syncRazorpayPayments every 10 minutes.
 * Deletes any existing triggers for syncRazorpayPayments first to avoid duplicates.
 */
function setupTrigger() {
  const triggers = ScriptApp.getProjectTriggers();
  for (let i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'syncRazorpayPayments') {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }

  ScriptApp.newTrigger('syncRazorpayPayments')
    .timeBased()
    .everyMinutes(10)
    .create();

  Logger.log('Trigger created: syncRazorpayPayments will run every 10 minutes.');
}

// --- Internal helpers ---

function getPaymentsSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    throw new Error('Tab "' + SHEET_NAME + '" not found. Please rename or create a tab named "' + SHEET_NAME + '".');
  }
  return sheet;
}

function getExistingPaymentIds_(sheet) {
  const ids = new Set();
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return ids;

  const values = sheet.getRange(2, PAYMENT_ID_COL, lastRow - 1, 1).getValues();
  for (let i = 0; i < values.length; i++) {
    const val = String(values[i][0] || '').trim();
    if (val) ids.add(val);
  }
  return ids;
}

function fetchRecentPayments_() {
  const toSec = Math.floor(Date.now() / 1000);
  const fromSec = toSec - LOOKBACK_HOURS * 3600;
  const count = 100;
  let skip = 0;
  const all = [];

  while (true) {
    const path =
      '/v1/payments?from=' + fromSec +
      '&to=' + toSec +
      '&count=' + count +
      '&skip=' + skip;

    const res = callRazorpayApi_(path);
    const code = res.getResponseCode();
    if (code < 200 || code >= 300) {
      throw new Error('Razorpay API returned HTTP ' + code);
    }

    const data = JSON.parse(res.getContentText());
    const items = data.items || [];
    for (let i = 0; i < items.length; i++) {
      all.push(items[i]);
    }

    if (items.length < count) break;
    skip += count;
  }

  return all;
}

function callRazorpayApi_(path) {
  const props = PropertiesService.getScriptProperties();
  const keyId = props.getProperty('RAZORPAY_KEY_ID');
  const keySecret = props.getProperty('RAZORPAY_KEY_SECRET');

  if (!keyId || !keySecret) {
    throw new Error('Missing RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET in Script Properties.');
  }

  const auth = Utilities.base64Encode(keyId + ':' + keySecret);
  return UrlFetchApp.fetch('https://api.razorpay.com' + path, {
    method: 'get',
    headers: {
      Authorization: 'Basic ' + auth,
    },
    muteHttpExceptions: true,
  });
}

function formatPaymentRow_(p) {
  const notes = p.notes && typeof p.notes === 'object' ? p.notes : {};
  const createdMs = (p.created_at || Math.floor(Date.now() / 1000)) * 1000;
  const istDate = Utilities.formatDate(new Date(createdMs), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');

  const name = findNoteValue_(notes, ['name']) || p.email || '';
  const email = p.email || findNoteValue_(notes, ['email']) || '';
  const whatsapp = findNoteValue_(notes, ['whatsapp', 'phone', 'mobile']) || p.contact || '';
  const amountInr = typeof p.amount === 'number' ? p.amount / 100 : '';

  return [
    istDate,
    name,
    email,
    whatsapp,
    BATCH_LABEL,
    amountInr,
    p.status || '',
    p.id || '',
    p.order_id || '',
    JSON.stringify(notes),
  ];
}

function findNoteValue_(notes, keywords) {
  if (!notes || typeof notes !== 'object') return '';
  const keys = Object.keys(notes);
  for (let i = 0; i < keys.length; i++) {
    const keyLower = keys[i].toLowerCase();
    for (let j = 0; j < keywords.length; j++) {
      if (keyLower.indexOf(keywords[j]) !== -1) {
        const val = notes[keys[i]];
        if (val !== null && val !== undefined && String(val).trim() !== '') {
          return String(val).trim();
        }
      }
    }
  }
  return '';
}
