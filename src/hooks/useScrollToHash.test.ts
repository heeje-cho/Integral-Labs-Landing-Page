import { describe, expect, it } from "vitest";

import { scrollToHash } from "./useScrollToHash";

describe("scrollToHash", () => {
  it("scrolls to the mounted section referenced by the hash", () => {
    let didScroll = false;
    const root = {
      getElementById: (id: string) =>
        id === "problem"
          ? { scrollIntoView: () => void (didScroll = true) }
          : null,
    };

    expect(scrollToHash("#problem", root)).toBe(true);
    expect(didScroll).toBe(true);
  });
});
