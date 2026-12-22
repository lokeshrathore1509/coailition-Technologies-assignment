const MONTH_INDEX_MAP = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/**
 * Formats a date string ("MM/DD/YYYY" or "YYYY-MM-DD") to "Month D, YYYY"
 * without timezone drift (e.g., "08/23/1996" -> "August 23, 1996").
 */
export function formatDateOfBirth(dateStr) {
  if (!dateStr) return 'N/A';

  let year;
  let month;
  let day;

  if (dateStr.includes('/')) {
    const parts = dateStr.split('/');
    if (parts.length === 3) {
      [month, day, year] = parts.map(Number);
    }
  } else if (dateStr.includes('-')) {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      [year, month, day] = parts.map(Number);
    }
  }

  if (!year || !month || !day) {
    return dateStr;
  }

  const localDate = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(localDate);
}

/**
 * Converts month name and year into "Mon, YYYY" (e.g., "October", 2023 -> "Oct, 2023").
 */
export function formatShortMonthYear(monthName, year) {
  if (!monthName || !year) return '';
  const idx = MONTH_INDEX_MAP[String(monthName).trim().toLowerCase()];
  const shortMonth = idx !== undefined ? SHORT_MONTHS[idx] : String(monthName).slice(0, 3);
  return `${shortMonth}, ${year}`;
}

/**
 * Sorts diagnosis history newest-first, takes the requested window,
 * and returns entries ordered chronologically (oldest -> newest) for charting.
 */
export function getChronologicalHistory(diagnosisHistory = [], monthsCount = 6) {
  if (!Array.isArray(diagnosisHistory) || diagnosisHistory.length === 0) {
    return [];
  }

  const sortedNewestFirst = [...diagnosisHistory].sort((a, b) => {
    const yearDiff = Number(b.year) - Number(a.year);
    if (yearDiff !== 0) return yearDiff;
    const monthA = MONTH_INDEX_MAP[String(a.month).trim().toLowerCase()] ?? 0;
    const monthB = MONTH_INDEX_MAP[String(b.month).trim().toLowerCase()] ?? 0;
    return monthB - monthA;
  });

  const windowSlice =
    monthsCount === 'all'
      ? sortedNewestFirst
      : sortedNewestFirst.slice(0, Number(monthsCount) || 6);

  return windowSlice.reverse();
}
