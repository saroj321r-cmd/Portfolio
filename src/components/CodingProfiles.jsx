import { useEffect, useState, useCallback } from 'react';
import { motion, animate, useReducedMotion } from 'framer-motion';
import {
  ExternalLink,
  RefreshCw,
  Star,
  Trophy,
  Globe,
  Flag,
  CheckCircle2,
  AlertCircle,
  Clock,
  Award,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { CODING_PROFILES_META } from '../data/portfolioData';

const REFRESH_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

function AnimatedNumber({ value }) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (typeof value !== 'number' || Number.isNaN(value)) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value, prefersReducedMotion]);

  if (typeof value !== 'number' || Number.isNaN(value)) {
    return <span>—</span>;
  }

  return <span>{display.toLocaleString()}</span>;
}

function CodeChefLogo() {
  return (
    <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
      <path
        d="M18 4C12.5 4 8.5 7.5 8.5 12.2c0 1.4.4 2.7 1.1 3.8v6.2c0 1.2.9 2.2 2.1 2.4 2 .4 4.1.6 6.3.6s4.3-.2 6.3-.6c1.2-.2 2.1-1.2 2.1-2.4V16c.7-1.1 1.1-2.4 1.1-3.8C27.5 7.5 23.5 4 18 4Z"
        stroke="#C6A15B"
        strokeWidth="1.6"
      />
      <path
        d="M11.5 27.5c2 .6 4.2.9 6.5.9s4.5-.3 6.5-.9M14 14.5h.01M22 14.5h.01M15.2 19.2c1.8 1.2 3.8 1.2 5.6 0"
        stroke="#DFC083"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LeetCodeLogo() {
  return (
    <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
      <path
        d="M21.8 7.2 11.4 17.6a2.4 2.4 0 0 0 0 3.4l5.8 5.8a2.4 2.4 0 0 0 3.4 0l4.6-4.6"
        stroke="#C6A15B"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.8 13.2 21.8 7.2M17.5 19.3h9.5"
        stroke="#DFC083"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StatTile({ icon: Icon, label, value, highlight = false }) {
  return (
    <div className="rounded-xl border border-[#C6A15B]/15 bg-[#080808]/70 p-3.5 transition-colors hover:border-[#C6A15B]/35">
      <div className="mb-1 flex items-center gap-1.5 text-[11px] font-mono tracking-wider text-[#B8B0A4] uppercase">
        {Icon && <Icon size={12} className="text-[#C6A15B]" />}
        <span>{label}</span>
      </div>
      <div
        className={`font-display text-2xl font-semibold ${
          highlight ? 'text-[#DFC083]' : 'text-[#F3EFE8]'
        }`}
      >
        {typeof value === 'number' ? <AnimatedNumber value={value} /> : value ?? '—'}
      </div>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#C6A15B]/20 bg-gradient-to-b from-[#17090E]/90 to-[#090808] p-7">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 rounded-xl bg-[#3B0A18]/60" />
          <div className="space-y-2">
            <div className="h-5 w-28 rounded bg-[#3B0A18]/60" />
            <div className="h-3 w-20 rounded bg-[#3B0A18]/40" />
          </div>
        </div>
        <div className="h-7 w-16 rounded-full bg-[#3B0A18]/50" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-20 rounded-xl bg-[#3B0A18]/30" />
        ))}
      </div>
    </div>
  );
}

function UnavailableFallback({ name, username, profileUrl, reason }) {
  return (
    <div className="flex flex-1 flex-col justify-between rounded-xl border border-dashed border-[#C6A15B]/30 bg-[#080808]/60 p-5">
      <div className="flex items-start gap-3">
        <AlertCircle size={18} className="mt-0.5 shrink-0 text-[#C6A15B]" />
        <div>
          <p className="text-sm font-medium text-[#F3EFE8]">
            Live {name} statistics are temporarily unavailable.
          </p>
          <p className="mt-1 text-xs text-[#B8B0A4]">
            {reason || 'Visit the official profile directly to view current ratings and submissions.'}
          </p>
        </div>
      </div>
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-[#C6A15B]/50 bg-[#3B0A18]/50 px-4 py-2 text-xs font-medium text-[#F3EFE8] transition-colors hover:border-[#C6A15B]"
      >
        <span>Open @{username} on {name}</span>
        <ExternalLink size={13} className="text-[#C6A15B]" />
      </a>
    </div>
  );
}

export default function CodingProfiles() {
  const prefersReducedMotion = useReducedMotion();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  const loadProfiles = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading((prev) => (data ? prev : true));
    }
    setFetchError(null);

    try {
      const url = forceRefresh
        ? '/api/coding-profiles?refresh=true'
        : '/api/coding-profiles';
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = await res.json();
      setData(json);
    } catch (err) {
      setFetchError(err.message || 'Unable to load coding profiles');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [data]);

  useEffect(() => {
    loadProfiles(false);
    const intervalId = setInterval(() => loadProfiles(false), REFRESH_INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, []);

  const codechef = data?.codechef;
  const leetcode = data?.leetcode;

  const formattedUpdated = data?.updatedAt
    ? new Date(data.updatedAt).toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  const totalSolvedLC = leetcode?.totalSolved || 0;
  const easyPct = totalSolvedLC ? Math.round(((leetcode?.easySolved || 0) / totalSolvedLC) * 100) : 0;
  const medPct = totalSolvedLC ? Math.round(((leetcode?.mediumSolved || 0) / totalSolvedLC) * 100) : 0;
  const hardPct = totalSolvedLC ? Math.round(((leetcode?.hardSolved || 0) / totalSolvedLC) * 100) : 0;

  return (
    <section id="coding-profiles" className="relative py-24 md:py-32">
      <div className="gold-divider mb-20" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="05 · Coding Profiles"
            title="Competitive programming & problem solving."
            subtitle="Live statistics fetched directly from my public CodeChef and LeetCode profiles."
          />

          <div className="mb-12 flex flex-wrap items-center gap-3 md:mb-16">
            {formattedUpdated && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/20 bg-[#12070B]/80 px-3.5 py-1.5 font-mono text-[11px] text-[#B8B0A4]">
                <Clock size={12} className="text-[#C6A15B]" />
                <span>Updated {formattedUpdated}</span>
              </span>
            )}
            <button
              type="button"
              onClick={() => loadProfiles(true)}
              disabled={refreshing}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6A15B]/35 bg-[#3B0A18]/40 px-4 py-1.5 font-mono text-[11px] text-[#F3EFE8] transition-colors hover:border-[#C6A15B] disabled:opacity-60"
            >
              <RefreshCw
                size={12}
                className={`text-[#C6A15B] ${refreshing ? 'animate-spin' : ''}`}
              />
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {loading && !data ? (
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* CodeChef Card */}
            <motion.article
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="group flex flex-col justify-between rounded-2xl border border-[#64152B]/55 bg-gradient-to-br from-[#3B0A18]/45 via-[#12090D] to-[#080808] p-7 transition-all duration-300 hover:border-[#C6A15B]/55 hover:shadow-[0_22px_58px_rgba(100,21,43,0.55),0_0_24px_rgba(198,161,91,0.1)]"
            >
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A15B]/35 bg-[#3B0A18]/55">
                      <CodeChefLogo />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#F3EFE8]">
                        {CODING_PROFILES_META.codechef.name}
                      </h3>
                      <p className="font-mono text-xs text-[#C6A15B]">
                        @{CODING_PROFILES_META.codechef.username}
                      </p>
                    </div>
                  </div>

                  {codechef?.available && codechef.stars !== null && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#C6A15B]/45 bg-[#3B0A18]/65 px-3.5 py-1 font-mono text-xs font-medium text-[#DFC083]">
                      <Star size={12} className="fill-[#C6A15B] text-[#C6A15B]" />
                      <span>{codechef.stars}★ Rated</span>
                    </span>
                  )}
                </div>

                {fetchError || !codechef?.available ? (
                  <UnavailableFallback
                    name="CodeChef"
                    username={CODING_PROFILES_META.codechef.username}
                    profileUrl={CODING_PROFILES_META.codechef.profileUrl}
                    reason={codechef?.error || fetchError}
                  />
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <StatTile
                      icon={Trophy}
                      label="Current Rating"
                      value={codechef.currentRating}
                      highlight
                    />
                    <StatTile
                      icon={Award}
                      label="Highest Rating"
                      value={codechef.highestRating}
                    />
                    <StatTile
                      icon={CheckCircle2}
                      label="Problems Solved"
                      value={codechef.problemsSolved}
                    />
                    <StatTile
                      icon={Globe}
                      label="Global Rank"
                      value={codechef.globalRank}
                    />
                    <StatTile
                      icon={Flag}
                      label="Country Rank"
                      value={codechef.countryRank}
                    />
                    <StatTile
                      icon={Star}
                      label="Contests"
                      value={codechef.contestsParticipated}
                    />
                  </div>
                )}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#C6A15B]/15 pt-5">
                <span className="font-mono text-[11px] text-[#B8B0A4]">
                  Competitive Programming
                </span>
                <a
                  href={CODING_PROFILES_META.codechef.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/50 bg-gradient-to-r from-[#3B0A18] to-[#64152B] px-5 py-2 text-xs font-semibold text-[#F3EFE8] transition-all hover:shadow-[0_0_20px_rgba(198,161,91,0.3)]"
                >
                  <span>View Profile</span>
                  <ExternalLink size={13} className="text-[#DFC083]" />
                </a>
              </div>
            </motion.article>

            {/* LeetCode Card */}
            <motion.article
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="group flex flex-col justify-between rounded-2xl border border-[#64152B]/55 bg-gradient-to-br from-[#3B0A18]/45 via-[#12090D] to-[#080808] p-7 transition-all duration-300 hover:border-[#C6A15B]/55 hover:shadow-[0_22px_58px_rgba(100,21,43,0.55),0_0_24px_rgba(198,161,91,0.1)]"
            >
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A15B]/35 bg-[#3B0A18]/55">
                      <LeetCodeLogo />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#F3EFE8]">
                        {CODING_PROFILES_META.leetcode.name}
                      </h3>
                      <p className="font-mono text-xs text-[#C6A15B]">
                        @{CODING_PROFILES_META.leetcode.username}
                      </p>
                    </div>
                  </div>

                  {leetcode?.available && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/35 bg-[#3B0A18]/55 px-3.5 py-1 font-mono text-xs text-[#DFC083]">
                      <CheckCircle2 size={12} className="text-[#C6A15B]" />
                      <span>{leetcode.totalSolved ?? 0} Solved</span>
                    </span>
                  )}
                </div>

                {fetchError || !leetcode?.available ? (
                  <UnavailableFallback
                    name="LeetCode"
                    username={CODING_PROFILES_META.leetcode.username}
                    profileUrl={CODING_PROFILES_META.leetcode.profileUrl}
                    reason={leetcode?.error || fetchError}
                  />
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      <StatTile
                        icon={CheckCircle2}
                        label="Total Solved"
                        value={leetcode.totalSolved}
                        highlight
                      />
                      <StatTile
                        icon={Trophy}
                        label="Contest Rating"
                        value={leetcode.contestRating ?? 'Unrated'}
                      />
                      <StatTile
                        icon={Globe}
                        label="Global Ranking"
                        value={leetcode.globalRanking}
                      />
                    </div>

                    {/* Easy / Medium / Hard breakdown */}
                    <div className="rounded-xl border border-[#C6A15B]/15 bg-[#080808]/70 p-4">
                      <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-[#B8B0A4] uppercase">
                        <span>Difficulty Breakdown</span>
                        {leetcode.contestsAttended !== null && (
                          <span className="text-[#C6A15B]">
                            Contests: {leetcode.contestsAttended}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="text-[#B8B0A4]">Easy</span>
                            <span className="font-mono font-semibold text-[#F3EFE8]">
                              {leetcode.easySolved ?? 0}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#241017]">
                            <div
                              className="h-full rounded-full bg-[#C6A15B]"
                              style={{ width: `${easyPct}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="text-[#B8B0A4]">Medium</span>
                            <span className="font-mono font-semibold text-[#F3EFE8]">
                              {leetcode.mediumSolved ?? 0}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#241017]">
                            <div
                              className="h-full rounded-full bg-[#DFC083]"
                              style={{ width: `${medPct}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="text-[#B8B0A4]">Hard</span>
                            <span className="font-mono font-semibold text-[#F3EFE8]">
                              {leetcode.hardSolved ?? 0}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#241017]">
                            <div
                              className="h-full rounded-full bg-[#9E2A48]"
                              style={{ width: `${hardPct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#C6A15B]/15 pt-5">
                <span className="font-mono text-[11px] text-[#B8B0A4]">
                  Algorithms &amp; Data Structures
                </span>
                <a
                  href={CODING_PROFILES_META.leetcode.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/50 bg-gradient-to-r from-[#3B0A18] to-[#64152B] px-5 py-2 text-xs font-semibold text-[#F3EFE8] transition-all hover:shadow-[0_0_20px_rgba(198,161,91,0.3)]"
                >
                  <span>View Profile</span>
                  <ExternalLink size={13} className="text-[#DFC083]" />
                </a>
              </div>
            </motion.article>
          </div>
        )}
      </div>
    </section>
  );
}
