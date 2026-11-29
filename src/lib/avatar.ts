/**
 * Name circles for people whose camera is off: the first character of the
 * name on a coloured circle, one colour per person.
 */

// Ten colours that read well with white text and sit well on the warm,
// light page background.
export const AVATAR_COLORS = [
  "#C8432B", // terracotta (same as --accent)
  "#C27C0E", // amber
  "#6F8A1E", // olive
  "#23945E", // emerald
  "#1F8A9A", // teal
  "#1F6FC4", // blue
  "#5B5BD6", // indigo
  "#8E4FC4", // purple
  "#B0408A", // magenta
  "#8A5A3C", // walnut
];

/** First character of the name, e.g. 王老師 -> 王, emily -> E. */
export function initialOf(name: string): string {
  const first = Array.from(name.trim())[0] ?? "?";
  return first.toUpperCase();
}

function hash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = (h * 31 + text.charCodeAt(i)) >>> 0;
  }
  return h;
}

export interface AvatarPerson {
  identity: string;
  /** When the person joined the room (ms). Earlier people choose first. */
  joinedAt: number;
}

/**
 * Gives each person in the room a colour.
 *
 * Everyone in the room sees the same set of people, and this function only
 * depends on that set, so all browsers show the same colour for the same
 * person. Each person starts from a colour picked by their identity; if an
 * earlier person already has it, they take the next free one, so up to ten
 * people never share a colour.
 */
export function assignAvatarColors(people: AvatarPerson[]): Map<string, string> {
  const sorted = [...people].sort(
    (a, b) => a.joinedAt - b.joinedAt || a.identity.localeCompare(b.identity),
  );
  const used = new Set<number>();
  const result = new Map<string, string>();
  for (const p of sorted) {
    let i = hash(p.identity) % AVATAR_COLORS.length;
    for (let step = 0; step < AVATAR_COLORS.length && used.has(i); step++) {
      i = (i + 1) % AVATAR_COLORS.length;
    }
    used.add(i);
    if (used.size >= AVATAR_COLORS.length) used.clear();
    result.set(p.identity, AVATAR_COLORS[i]);
  }
  return result;
}
