import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import advancedFormat from 'dayjs/plugin/advancedFormat';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(advancedFormat);

export function toUTC(dateStr, timeStr, tz) {
  return dayjs.tz(`${dateStr} ${timeStr}`, tz).utc().toISOString();
}

export function formatDate(utcString, tz) {
  return dayjs.utc(utcString).tz(tz).format('MMM D, YYYY');
}

export function formatTime(utcString, tz) {
  return dayjs.utc(utcString).tz(tz).format('hh:mm A');
}

export function formatTimestamp(utcString, tz) {
  return dayjs.utc(utcString).tz(tz).format('MMM D, YYYY [at] hh:mm A');
}

export function toLocalDateStr(utcString, tz) {
  return dayjs.utc(utcString).tz(tz).format('YYYY-MM-DD');
}

export function toLocalTimeStr(utcString, tz) {
  return dayjs.utc(utcString).tz(tz).format('HH:mm');
}

export function formatPickerDate(dateStr) {
  if (!dateStr) return '';
  return dayjs(dateStr).format('MMMM Do, YYYY');
}

export { dayjs };
