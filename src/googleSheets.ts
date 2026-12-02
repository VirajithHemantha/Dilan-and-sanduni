// Sends RSVPs and wishes to the Google Sheet through the Apps Script web app in google-apps-script/code.gs.
// After redeploying the script as a new deployment, replace this /exec URL.

export type SheetName = 'rsvp' | 'wishes';

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbz59hoNgv__LHFacUDL6SoQPh6NWWJGIxz4ZxiQVXZRjlzzsIf-QYfPfkkkEt6OIriS/exec';

export async function submitToGoogleSheet(sheet: SheetName, payload: Record<string, string | number>): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('VITE_GOOGLE_SCRIPT_URL is not set');
  }

  const body = new URLSearchParams();
  body.append('sheet', sheet);
  body.append('payload', JSON.stringify({ ...payload, submittedAt: new Date().toISOString() }));

  // Apps Script web apps don't send CORS headers. no-cors still delivers the request,
  // but the response is opaque, so a network error is the only failure we can detect.
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: body.toString(),
  });
}
