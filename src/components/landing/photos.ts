/** Event photography in /public/events, shared by both landing pages. */
export const PHOTOS = {
  night: "/events/night-market.webp",
  rooftop: "/events/rooftop-cinema.webp",
  clay: "/events/ceramics-club.webp",
  street: "/events/street-sessions.webp",
  sketch: "/events/sketch-walk.webp",
} as const

export type PhotoKey = keyof typeof PHOTOS

/** The 640px copy of a photo, for small cards. */
export function smallPhoto(key: PhotoKey): string {
  return PHOTOS[key].replace(/\.webp$/, "-640.webp")
}
