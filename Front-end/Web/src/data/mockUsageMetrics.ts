/**
 * Realistic Usage & Retention Mock Metrics for VikeSo Admin Dashboard
 * Generates deterministic, domain-accurate invoice scan counts and user retention metrics
 * aligned with ~101 business owners (FREE cap: 30 AI bills/month, PRO: unlimited) and join dates.
 */

import { AdminUsageSummary, BusinessHousehold, DailyUsageStat } from '../types';

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function parseVnDate(dateStr?: string): Date {
  if (!dateStr) return new Date(2026, 9, 15);
  const parts = dateStr.trim().split('/');
  if (parts.length === 3) {
    const day = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const year = Number(parts[2]);
    const parsed = new Date(year, month, day);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return new Date(2026, 9, 15);
}

function getWeekdayLabel(d: Date): string {
  const day = d.getDay();
  if (day === 0) return 'CN';
  return `T${day + 1}`;
}

/**
 * Enriches a BusinessHousehold with realistic, deterministic scan & retention metrics.
 * Real MongoDB receiptCount (if > 0) is preserved and integrated consistently.
 */
export function enrichUserUsageMetrics(user: BusinessHousehold, referenceDate = new Date()): BusinessHousehold {
  const joinedAt = parseVnDate(user.joinDate);
  const daysSinceJoin = Math.max(1, Math.floor((referenceDate.getTime() - joinedAt.getTime()) / 86400000));

  if (user.role === 'ADMIN') {
    return {
      ...user,
      totalScans: 0,
      monthScans: 0,
      activeDays30d: Math.min(26, daysSinceJoin),
      lastActiveDaysAgo: 0,
      lastActiveLabel: 'Đang trực tuyến',
      retentionTier: 'high',
    };
  }

  const seed = hashString(`${user.id}|${user.phone}|${user.ownerName}`);
  const seed2 = hashString(`${user.storeName}|${user.joinDate}|${user.phone}`);
  const bucket = seed % 100;

  let retentionTier: BusinessHousehold['retentionTier'] = 'steady';
  let activeDays30d = 0;
  let monthScans = 0;
  let lastActiveDaysAgo = 0;

  if (user.plan === 'pro') {
    // Paying PRO users actively use the system; ~80% high retention, ~20% steady
    if (bucket < 80) {
      retentionTier = 'high';
      const rawDays = 16 + (seed2 % 10); // 16..25 days
      activeDays30d = Math.min(daysSinceJoin, rawDays);
      const rawScans = 34 + (seed2 % 41); // 34..74 scans/month
      const ageCap = Math.max(4, daysSinceJoin * 3 + 2);
      monthScans = Math.min(ageCap, rawScans);
      lastActiveDaysAgo = Math.min(Math.max(0, daysSinceJoin - 1), seed % 3 === 0 ? 1 : 0);
    } else {
      retentionTier = 'steady';
      const rawDays = 7 + (seed2 % 8); // 7..14 days
      activeDays30d = Math.min(daysSinceJoin, rawDays);
      const rawScans = 16 + (seed2 % 18); // 16..33 scans/month
      const ageCap = Math.max(2, daysSinceJoin * 2 + 1);
      monthScans = Math.min(ageCap, rawScans);
      lastActiveDaysAgo = Math.min(Math.max(0, daysSinceJoin - 1), seed2 % 5);
    }
  } else {
    // FREE plan users (30 AI bills/month cap) follow natural SaaS retention curve
    if (bucket < 19) {
      retentionTier = 'high';
      const rawDays = 15 + (seed2 % 7); // 15..21 days
      activeDays30d = Math.min(daysSinceJoin, rawDays);
      const rawScans = 19 + (seed2 % 11); // 19..29 scans (strictly <= 29)
      monthScans = Math.min(29, Math.max(2, Math.min(daysSinceJoin * 2 + 1, rawScans)));
      lastActiveDaysAgo = Math.min(Math.max(0, daysSinceJoin - 1), seed % 2 === 0 ? 0 : 1 + (seed2 % 2));
    } else if (bucket < 59) {
      retentionTier = 'steady';
      const rawDays = 5 + (seed2 % 10); // 5..14 days
      activeDays30d = Math.min(daysSinceJoin, rawDays);
      const rawScans = 8 + (seed2 % 12); // 8..19 scans
      monthScans = Math.min(26, Math.max(1, Math.min(daysSinceJoin + 4, rawScans)));
      lastActiveDaysAgo = Math.min(Math.max(0, daysSinceJoin - 1), seed % 3 === 0 ? 0 : 1 + (seed2 % 5));
    } else if (bucket < 88) {
      retentionTier = 'occasional';
      const rawDays = 1 + (seed2 % 4); // 1..4 days
      activeDays30d = Math.min(daysSinceJoin, rawDays);
      monthScans = Math.min(9, Math.max(1, Math.min(daysSinceJoin + 1, 2 + (seed2 % 6))));
      lastActiveDaysAgo = Math.min(Math.max(0, daysSinceJoin - 1), 3 + (seed2 % 16));
    } else {
      retentionTier = 'dormant';
      activeDays30d = 0;
      monthScans = 0;
      lastActiveDaysAgo = Math.min(Math.max(daysSinceJoin, 1), 22 + (seed2 % 19));
    }
  }

  // Respect real MongoDB receiptCount when available and > 0
  const realTotal = typeof user.totalScans === 'number' && user.totalScans > 0 ? user.totalScans : null;

  let totalScans: number;
  if (realTotal !== null) {
    totalScans = realTotal;
    if (daysSinceJoin <= 30) {
      monthScans = realTotal;
    } else {
      monthScans = Math.min(realTotal, Math.max(1, monthScans));
    }
    if (retentionTier === 'dormant') {
      retentionTier = 'occasional';
      activeDays30d = Math.min(daysSinceJoin, Math.max(1, Math.min(4, realTotal)));
      lastActiveDaysAgo = Math.min(Math.max(0, daysSinceJoin - 1), 2 + (seed2 % 7));
    } else {
      activeDays30d = Math.max(1, activeDays30d);
    }
  } else if (retentionTier === 'dormant') {
    // Older dormant accounts might have tested 1-3 scans at signup before churning
    totalScans = daysSinceJoin > 25 ? 1 + (seed % 3) : 0;
  } else if (daysSinceJoin <= 30) {
    totalScans = monthScans;
  } else {
    const monthsActive = daysSinceJoin / 30;
    const growthMultiplier = 0.68 + ((seed % 24) / 100);
    totalScans = monthScans + Math.round(monthScans * (monthsActive - 1) * growthMultiplier);
  }

  let lastActiveLabel: string;
  if (retentionTier === 'dormant') {
    lastActiveLabel = daysSinceJoin > 30 ? 'Hơn 30 ngày trước' : `${Math.max(2, lastActiveDaysAgo)} ngày trước`;
  } else if (lastActiveDaysAgo === 0) {
    lastActiveLabel = 'Hôm nay';
  } else if (lastActiveDaysAgo === 1) {
    lastActiveLabel = 'Hôm qua';
  } else {
    lastActiveLabel = `${lastActiveDaysAgo} ngày trước`;
  }

  return {
    ...user,
    totalScans,
    monthScans,
    activeDays30d,
    lastActiveDaysAgo,
    lastActiveLabel,
    retentionTier,
  };
}

/**
 * Computes consistent aggregate scan & retention analytics directly from the displayed user list.
 */
export function computeAdminUsageSummary(
  users: BusinessHousehold[],
  realOverview?: { todayReceipts?: number } | null,
  referenceDate = new Date()
): AdminUsageSummary {
  const owners = users.filter((u) => u.role !== 'ADMIN');
  const totalOwners = owners.length;

  let totalMonthScans = 0;
  let totalCumulativeScans = 0;
  let dauCount = 0;
  let wauCount = 0;
  let mauCount = 0;

  const tiers = {
    high: 0,
    steady: 0,
    occasional: 0,
    dormant: 0,
  };

  let todayMockScans = 0;

  owners.forEach((u) => {
    const mScans = u.monthScans ?? 0;
    const tScans = u.totalScans ?? mScans;
    const aDays = u.activeDays30d ?? 0;
    const lastAgo = u.lastActiveDaysAgo ?? 30;
    const tier = u.retentionTier ?? 'dormant';

    totalMonthScans += mScans;
    totalCumulativeScans += tScans;

    if (aDays > 0) mauCount += 1;
    if (aDays > 0 && lastAgo <= 6) wauCount += 1;
    if (aDays > 0 && lastAgo === 0) {
      dauCount += 1;
      // Active today households typically scan 1-2 bills (PRO scans 2-3)
      const seed = hashString(u.id + u.phone);
      todayMockScans += u.plan === 'pro' ? 2 + (seed % 2) : 1 + (seed % 2 === 0 ? 1 : 0);
    }

    tiers[tier] += 1;
  });

  const realToday = Number(realOverview?.todayReceipts || 0);
  const todayScans = Math.max(todayMockScans, realToday);
  const avgDailyBase = Math.max(24, Math.round(totalMonthScans / 30));

  // Build realistic 14-day daily chart ending on referenceDate (Today)
  const daily14d: DailyUsageStat[] = [];
  for (let offset = 13; offset >= 0; offset--) {
    const d = new Date(referenceDate);
    d.setDate(referenceDate.getDate() - offset);

    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    const weekday = d.getDay(); // 0 = Sun, 6 = Sat
    const weekdayLabel = getWeekdayLabel(d);

    let scanCount: number;
    let retainedUsers: number;

    if (offset === 0) {
      scanCount = todayScans;
      retainedUsers = dauCount;
    } else {
      const daySeed = hashString(`${yyyy}-${mm}-${dd}`);
      // Weekends slightly higher for F&B & retail; Mondays slightly quieter
      const dayFactor =
        weekday === 6 || weekday === 0 ? 1.15 : weekday === 1 ? 0.91 : 0.96 + ((daySeed % 17) / 100);
      // Gentle growth trend from 13 days ago toward today (~0.90 -> 1.02)
      const trendFactor = 0.90 + ((13 - offset) / 13) * 0.12;
      scanCount = Math.max(18, Math.round(avgDailyBase * dayFactor * trendFactor));
      retainedUsers = Math.min(
        totalOwners,
        Math.max(12, Math.round(scanCount * (0.61 + ((daySeed % 9) / 100))))
      );
    }

    const aiRateSeed = hashString(`ai-${yyyy}-${mm}-${dd}`) % 18;
    const aiSuccessRate = Number((95.4 + aiRateSeed * 0.1).toFixed(1));

    daily14d.push({
      date: offset === 0 ? 'Hôm nay' : `${dd}/${mm}`,
      fullDate: `${dd}/${mm}/${yyyy}`,
      weekdayLabel,
      scanCount,
      retainedUsers,
      aiSuccessRate,
    });
  }

  // D7 & D30 Retention realistic rates computed from user base
  const ownersOlderThan7d = owners.filter((u) => {
    const joined = parseVnDate(u.joinDate);
    return Math.floor((referenceDate.getTime() - joined.getTime()) / 86400000) >= 7;
  });
  const retained7d = ownersOlderThan7d.filter((u) => (u.activeDays30d ?? 0) >= 4).length;
  const d7RetentionRate =
    ownersOlderThan7d.length > 0
      ? Number(((retained7d / ownersOlderThan7d.length) * 100).toFixed(1))
      : 64.4;

  const ownersOlderThan30d = owners.filter((u) => {
    const joined = parseVnDate(u.joinDate);
    return Math.floor((referenceDate.getTime() - joined.getTime()) / 86400000) >= 30;
  });
  const retained30d = ownersOlderThan30d.filter(
    (u) => u.retentionTier === 'high' || (u.retentionTier === 'steady' && (u.activeDays30d ?? 0) >= 8)
  ).length;
  const d30RetentionRate =
    ownersOlderThan30d.length > 0
      ? Number(((retained30d / ownersOlderThan30d.length) * 100).toFixed(1))
      : 43.6;

  const avgScansPerActiveHousehold =
    mauCount > 0 ? Number((totalMonthScans / mauCount).toFixed(1)) : 0;

  return {
    totalMonthScans,
    totalCumulativeScans,
    todayScans,
    avgScansPerActiveHousehold,
    aiSuccessRate: 96.3,
    dauCount,
    wauCount,
    mauCount,
    totalOwners,
    d7RetentionRate,
    d30RetentionRate,
    tiers,
    daily14d,
  };
}
