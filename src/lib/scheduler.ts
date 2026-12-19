export const QUOTE_SCHEDULER_URL = 'https://scheduler.zoom.us/medicare-professor';

export function openQuoteScheduler(): void {
  window.open(QUOTE_SCHEDULER_URL, '_blank', 'noopener,noreferrer');
}
