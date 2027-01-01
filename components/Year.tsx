"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};
const year = () => new Date().getFullYear();
/* The year in the built page (next.config.ts). Hydration starts from it, or React rejects the text in every later year. */
const built = () => Number(process.env.BUILD_YEAR);

/* The year of the visit. The page is built once, so the year of the build is only what it starts with. */
export function Year() {
  return useSyncExternalStore(never, year, built);
}
