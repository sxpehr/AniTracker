const social = require('./social');
const engine = require('./statsEngine');

/* ---------------------------------------------------------------------------
 * "What AniTracker users did with this anime", for the line under a post's
 * cover:  👥 2 watching · 7 watched · ✍️ 1 review · ❤️ 5 likes · ⭐ 8.4 (3)
 *
 *  • watching / watched — people with recorded episodes of any season of the
 *    franchise; "watching" = they watched it in the last 3 weeks.
 *  • reviews / likes    — written reviews + their likes, plus likes on posts.
 *  • rating             — average of every AniTracker rating (reviews count).
 * Only counts are shown, never names. People with a private profile or
 * hidden stats are left out. Numbers are as of the moment of posting.
 * ------------------------------------------------------------------------- */

const ACTIVE_DAYS = 21;

function plural(n, one, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`;
}

/**
 * @param ids   every AniList media id of the franchise (all seasons)
 * @param rootId franchise root id (posts are keyed by it)
 * @returns string ('' when nobody has done anything with it yet)
 */
function lineFor({ core, soc, st, ids, rootId }) {
  const idSet = new Set([...ids].map(Number).filter(Boolean));
  if (!idSet.size) return '';

  // who's visible in counts
  const hidden = (anilistId) => {
    const owner = social.discordFor(core, Number(anilistId));
    const u = owner ? soc.users?.[owner] : null;
    return Boolean(u && (u.privacy?.profile === 'private' || u.privacy?.hide?.includes('stats')));
  };

  const cutoff = engine.addDays(new Date().toISOString().slice(0, 10), -ACTIVE_DAYS);
  let watching = 0;
  let watched = 0;
  for (const [anilistId, su] of Object.entries(st.users || {})) {
    let seen = false;
    for (const id of idSet) if (su.media?.[id]?.p) seen = true;
    if (!seen || hidden(anilistId)) continue;
    const active = Object.entries(su.days || {}).some(([day, d]) => day >= cutoff && [...idSet].some((id) => d?.[3]?.[id] > 0));
    if (active) watching++;
    else watched++;
  }

  // reviews, likes, ratings
  let reviews = 0;
  let likes = 0;
  const scores = new Map(); // userId -> score (a quick rating wins over a review's)
  for (const r of Object.values(soc.reviews || {})) {
    if (!idSet.has(Number(r.mediaId))) continue;
    reviews++;
    likes += r.likes?.length || 0;
    if (r.rating) scores.set(r.authorId, r.rating);
  }
  for (const [uid, byMedia] of Object.entries(soc.ratings || {})) {
    for (const id of idSet) if (byMedia?.[id]?.s) scores.set(uid, byMedia[id].s);
  }
  for (const g of Object.values(core.guilds || {})) {
    for (const post of Object.values(g.recentPosts || {})) {
      if (post?.rootId === rootId || idSet.has(Number(post?.mediaId))) likes += post.likes?.length || 0;
    }
  }

  const parts = [];
  if (watching) parts.push(`👥 ${watching} watching`);
  if (watched) parts.push(`${watched} watched`);
  if (reviews) parts.push(`✍️ ${plural(reviews, 'review')}`);
  if (likes) parts.push(`❤️ ${plural(likes, 'like')}`);
  if (scores.size) {
    const avg = [...scores.values()].reduce((a, b) => a + b, 0) / scores.size;
    parts.push(`⭐ ${avg.toFixed(1)} (${scores.size})`);
  }
  return parts.length ? `AniTracker · ${parts.join(' · ')}` : '';
}

module.exports = { lineFor };
