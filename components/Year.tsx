"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};
const year = () => new Date().getFullYear();
/* What the built page says. Hydration has to start from the same number, or React fails on a text mismatch. */
const built = () => Number(process.env.BUILD_YEAR);

/* The year of the visit. The page is built once, so the year of the build is only what it starts with. */
export function Year() {
  return useSyncExternalStore(never, year, built);
}
