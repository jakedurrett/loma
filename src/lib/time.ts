/** Shifts a 12-hour clock time like "10:30" or "1:00" back by whole hours, keeping school-day AM/PM sense (1–6 read as PM). */
export function shift(time: string, hours: number): string {
	if (!hours) return time;
	return time.replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h, m) => {
		let hour = Number(h);
		if (hour < 7) hour += 12;
		hour = (((hour - hours) % 24) + 24) % 24;
		const display = hour % 12 || 12;
		return `${display}:${m}`;
	});
}
