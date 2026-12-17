import { getCodingProfilesData } from '../server/codingProfilesService.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const forceRefresh = req.query?.refresh === 'true';
    const data = await getCodingProfilesData(forceRefresh);
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({
      error: err.message || 'Failed to fetch coding profiles',
    });
  }
}
