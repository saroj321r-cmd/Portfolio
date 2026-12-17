const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const FETCH_TIMEOUT_MS = 10000;

let cacheEntry = {
  data: null,
  expiresAt: 0,
};

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchCodeChefProfile(username = 'saroj306') {
  const profileUrl = `https://www.codechef.com/users/${encodeURIComponent(username)}`;
  try {
    const res = await fetchWithTimeout(profileUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml',
      },
    });

    if (!res.ok) {
      throw new Error(`CodeChef responded with HTTP ${res.status}`);
    }

    const html = await res.text();

    const ratingMatch = html.match(/<div class="rating-number">\s*(\d+)\s*<\/div>/i);
    const highestMatch = html.match(/Highest Rating\s*(\d+)/i);
    const starBlockMatch = html.match(/<div class="rating-star">([\s\S]*?)<\/div>/i);
    const ranksBlockMatch = html.match(/<div class="rating-ranks">([\s\S]*?)<\/div>/i);
    const solvedMatch = html.match(/Total Problems Solved:\s*(\d+)/i);
    const contestsMatch = html.match(/Contests\s*\((\d+)\)/i);

    const starCount = starBlockMatch
      ? (starBlockMatch[1].match(/&#9733;|★/g) || []).length
      : null;

    let globalRank = null;
    let countryRank = null;
    if (ranksBlockMatch) {
      const globalMatch = ranksBlockMatch[1].match(
        /<strong>\s*(\d+)\s*<\/strong>\s*<\/a>\s*Global Rank/i
      );
      const countryMatch = ranksBlockMatch[1].match(
        /<strong>\s*(\d+)\s*<\/strong>\s*<\/a>\s*Country Rank/i
      );
      globalRank = globalMatch ? Number(globalMatch[1]) : null;
      countryRank = countryMatch ? Number(countryMatch[1]) : null;
    }

    const currentRating = ratingMatch ? Number(ratingMatch[1]) : null;
    const highestRating = highestMatch ? Number(highestMatch[1]) : null;
    const problemsSolved = solvedMatch ? Number(solvedMatch[1]) : null;
    const contestsParticipated = contestsMatch ? Number(contestsMatch[1]) : null;

    if (currentRating === null && problemsSolved === null) {
      throw new Error('Could not parse CodeChef profile statistics');
    }

    return {
      available: true,
      username,
      profileUrl,
      currentRating,
      highestRating,
      stars: starCount,
      globalRank,
      countryRank,
      problemsSolved,
      contestsParticipated,
    };
  } catch (err) {
    return {
      available: false,
      username,
      profileUrl,
      error: err.message || 'Unable to fetch CodeChef profile',
    };
  }
}

export async function fetchLeetCodeProfile(username = 'saroj_36') {
  const profileUrl = `https://leetcode.com/u/${encodeURIComponent(username)}/`;
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
        }
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
        globalRanking
      }
    }
  `;

  try {
    const res = await fetchWithTimeout('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        Referer: 'https://leetcode.com',
      },
      body: JSON.stringify({ query, variables: { username } }),
    });

    if (!res.ok) {
      throw new Error(`LeetCode responded with HTTP ${res.status}`);
    }

    const json = await res.json();
    const matched = json?.data?.matchedUser;
    if (!matched) {
      throw new Error('LeetCode user not found');
    }

    const counts = { All: null, Easy: null, Medium: null, Hard: null };
    for (const item of matched.submitStatsGlobal?.acSubmissionNum || []) {
      if (item.difficulty in counts) {
        counts[item.difficulty] = item.count;
      }
    }

    const contest = json?.data?.userContestRanking;

    return {
      available: true,
      username,
      profileUrl,
      totalSolved: counts.All,
      easySolved: counts.Easy,
      mediumSolved: counts.Medium,
      hardSolved: counts.Hard,
      contestRating: contest?.rating ? Math.round(contest.rating) : null,
      globalRanking: contest?.globalRanking ?? matched.profile?.ranking ?? null,
      contestsAttended: contest?.attendedContestsCount ?? null,
    };
  } catch (err) {
    return {
      available: false,
      username,
      profileUrl,
      error: err.message || 'Unable to fetch LeetCode profile',
    };
  }
}

export async function getCodingProfilesData(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cacheEntry.data && now < cacheEntry.expiresAt) {
    return { ...cacheEntry.data, cached: true };
  }

  const [codechef, leetcode] = await Promise.all([
    fetchCodeChefProfile('saroj306'),
    fetchLeetCodeProfile('saroj_36'),
  ]);

  const payload = {
    codechef,
    leetcode,
    updatedAt: new Date().toISOString(),
    cached: false,
  };

  // Only cache if at least one platform succeeded
  if (codechef.available || leetcode.available) {
    cacheEntry = {
      data: payload,
      expiresAt: now + CACHE_TTL_MS,
    };
  }

  return payload;
}
