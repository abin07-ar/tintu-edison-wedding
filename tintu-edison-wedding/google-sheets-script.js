/**
 * ============================================================================
 * GOOGLE APPS SCRIPT: TINTU & EDISON WEDDING RSVP AUTOMATION
 * ============================================================================
 * 
 * HOW TO SETUP:
 * 1. Open Google Sheets (https://sheets.new)
 * 2. Rename sheet to "RSVP Responses"
 * 3. Add column headers in Row 1:
 *    [A] Pass ID | [B] Guest Name | [C] Phone | [D] Ceremony | [E] Guests | [F] Diet | [G] Message | [H] Timestamp
 * 4. Go to Extensions > Apps Script
 * 5. Replace all code with this script
 * 6. Click Deploy > New Deployment
 * 7. Select type: "Web App"
 * 8. Execute as: "Me" | Who has access: "Anyone"
 * 9. Copy the generated Web App URL
 * 10. Paste your Web App URL in index.html or set:
 *     window.GOOGLE_SHEETS_WEBHOOK_URL = "YOUR_WEB_APP_URL_HERE";
 * ============================================================================
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    // Append row
    sheet.appendRow([
      data.id || 'N/A',
      data.name || 'N/A',
      data.phone || 'N/A',
      data.ceremony || 'N/A',
      data.guests || '1',
      data.diet || 'Non-Veg',
      data.message || '',
      data.submittedAt || new Date().toISOString()
    ]);

    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'RSVP recorded successfully for ' + data.name
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Tintu & Edison Wedding RSVP Endpoint is Active.");
}
