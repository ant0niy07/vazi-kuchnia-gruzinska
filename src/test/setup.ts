import "@testing-library/jest-dom/vitest";
import React from "react";
import { vi } from "vitest";
vi.mock("motion/react", () => {
  const cache: Record<
    string,
    React.ComponentType<Record<string, unknown>>
  > = {};
  return {
    motion: new Proxy(
      {},
      {
        get: (_target, tag: string) =>
          cache[tag] ??
          (cache[tag] = React.forwardRef(
            ({ children, ...props }: Record<string, unknown>, ref) => {
              const clean = { ...props };
              for (const key of [
                "whileHover",
                "whileTap",
                "whileInView",
                "initial",
                "animate",
                "exit",
                "transition",
                "viewport",
              ])
                delete clean[key];
              return React.createElement(tag, { ...clean, ref }, children as React.ReactNode);
            },
          )),
      },
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useReducedMotion: () => true,
  };
});
class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
  root = null;
  rootMargin = "";
  thresholds = [];
}
Object.defineProperty(globalThis, "IntersectionObserver", {
  value: MockIntersectionObserver,
  writable: true,
});
Object.defineProperty(window, "matchMedia", {
  value: () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false;
    },
  }),
  writable: true,
});
