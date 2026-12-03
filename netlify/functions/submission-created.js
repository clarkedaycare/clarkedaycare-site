// Runs automatically on every Netlify form submission and hands it to the
// Google Apps Script (hello@clarkedaycare.com) that sends the branded emails.
exports.handler = async (event) => {
  const url = process.env.CONFIRM_EMAIL_URL;
  if (!url) return { statusCode: 200, body: 'not configured' };
  try {
    const { payload } = JSON.parse(event.body || '{}');
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {}),
      redirect: 'follow'
    });
    console.log('apps script:', res.status, (await res.text()).slice(0, 80));
  } catch (err) {
    console.error('forward failed', err);
  }
  return { statusCode: 200, body: 'ok' };
};
