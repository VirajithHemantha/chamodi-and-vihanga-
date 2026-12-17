export type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

// Apps Script web app for the Chamodi & Vihanga sheet (google-apps-script/code.gs).
// Sheet: https://docs.google.com/spreadsheets/d/1nFxaxhqNnDkLjx5DwwTGjDiVDrl4lqsahU0DR4hnU0o
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwM-_DdjPfzjP7arwAo7-8u6OcjMHJrWmFe1eRisA80LTG0yoDrMw9ueDt8HPKMIHk0/exec';

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing GOOGLE_SCRIPT_URL');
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
