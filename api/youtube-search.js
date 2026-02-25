// api/youtube-search.js

export default async function handler(req, res) {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ error: 'Missing search query' });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'Server configuration error - missing API key' });
  }

  // Build a safe search query (we'll improve this later)
  const searchQuery = `${q.trim()} reaction OR "first time watching" OR blind`;

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const publishedAfter = thirtyDaysAgo.toISOString();

  const url = `https://www.googleapis.com/youtube/v3/search?` +
    `part=snippet&` +
    `type=video&` +
    `order=date&` +
    `publishedAfter=${publishedAfter}&` +
    `q=${encodeURIComponent(searchQuery)}&` +
    `maxResults=20&` +
    `key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.status(200).json(data);
  } catch (err) {
    console.error('Proxy fetch error:', err);
    res.status(500).json({ error: 'Failed to reach YouTube API' });
  }
}