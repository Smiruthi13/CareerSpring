/**
 * CareerSpring - Free Career Assessment -> Google Sheets
 *
 * Create this script from inside your Google Sheet (Extensions > Apps Script),
 * then deploy it as a Web app (Execute as: Me, Who has access: Anyone).
 */

var SHEET_NAME = 'Responses';
var HEADERS = ['Timestamp', 'Name', 'Email', 'Phone'];

function doGet(e) {
  return handleSubmission(e);
}

function doPost(e) {
  return handleSubmission(e);
}

/** Reads name, email and phone from the query parameters and appends one row. */
function handleSubmission(e) {
  var lock = LockService.getScriptLock();
  var locked = false;

  try {
    var params = (e && e.parameter) || {};
    var name = String(params.name || '').trim();
    var email = String(params.email || '').trim();
    var phone = String(params.phone || '').trim();

    if (!name || !email || !phone) {
      return jsonResponse({ success: false, message: 'Name, email and phone are required.' });
    }

    // Stops two simultaneous submissions from writing over each other.
    lock.waitLock(10000);
    locked = true;

    var sheet = getResponsesSheet();
    sheet.appendRow([new Date(), asText(name), asText(email), asText(phone)]);
    SpreadsheetApp.flush();

    return jsonResponse({ success: true, message: 'Submission saved.' });
  } catch (error) {
    console.error(error);
    return jsonResponse({ success: false, message: 'Could not save the submission.' });
  } finally {
    if (locked) {
      lock.releaseLock();
    }
  }
}

/** Returns the "Responses" tab, creating it and its bold headers if needed. */
function getResponsesSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

/**
 * The leading apostrophe makes Sheets store the value as plain text (it is not
 * shown in the cell). This keeps "+91..." and leading zeros in phone numbers,
 * and stops input such as "=IMPORTXML(...)" from running as a formula.
 */
function asText(value) {
  return "'" + value;
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
