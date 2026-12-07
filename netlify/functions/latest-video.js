// Returns the newest video on the Know God Better Ministries YouTube channel.
// Uses YouTube's free public feed — no API key, nothing secret.
// Every time a new video posts (6am, noon, 6pm, midnight), the Prayer Flare
// thank-you screen shows it automatically. Cached 15 minutes.

const CHANNEL_ID = 'UCoa6ywyhbNRVJCr1V66pPRA';
const FEED = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + CHANNEL_ID;

exports.handler = async function () {
  try {
    const res = await fetch(FEED);
    if (!res.ok) throw new Error('feed ' + res.status);
    const xml = await res.text();
    const match = xml.match(/<yt:videoId>([A-Za-z0-9_-]{11})<\/yt:videoId>/);
    if (!match) throw new Error('no video in feed');
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=900'
      },
      body: JSON.stringify({ videoId: match[1] })
    };
  } catch (err) {
    // Page falls back to the welcome video
    return { statusCode: 502, body: JSON.stringify({ videoId: null }) };
  }
};
