import { describe, expect, it } from "vitest";
import { decideClosureAction, isServiceClosed } from "../serviceClosure";

describe("isServiceClosed", () => {
  it("2026年12月6日 23:59:59（日本時間）までは公開中", () => {
    expect(isServiceClosed(new Date("2026-12-06T23:59:59+09:00"), undefined)).toBe(false);
  });
  it("2026年12月7日 0:00（日本時間）から閉鎖", () => {
    expect(isServiceClosed(new Date("2026-12-07T00:00:00+09:00"), undefined)).toBe(true);
  });
  it("SERVICE_CLOSED=1 なら日付に関係なく閉鎖", () => {
    expect(isServiceClosed(new Date("2026-01-01T00:00:00+09:00"), "1")).toBe(true);
    expect(isServiceClosed(new Date("2026-01-01T00:00:00+09:00"), "true")).toBe(true);
    expect(isServiceClosed(new Date("2027-01-01T00:00:00+09:00"), "0")).toBe(false);
  });
});

describe("decideClosureAction", () => {
  it("公開中は何もしない", () => {
    expect(decideClosureAction("/", false)).toEqual({ action: "next" });
    expect(decideClosureAction("/api/x", false)).toEqual({ action: "next" });
  });
  it("閉鎖後、API は 410", () => {
    expect(decideClosureAction("/api/analyze", true)).toEqual({ action: "gone" });
  });
  it("閉鎖後、法務ページと /closed は残す", () => {
    for (const p of ["/closed", "/legal", "/terms-of-use", "/privacy-policy", "/legal/"]) {
      expect(decideClosureAction(p, true)).toEqual({ action: "next" });
    }
  });
  it("閉鎖後、その他のページは /closed を表示", () => {
    for (const p of ["/", "/signals", "/legalx", "/apix"]) {
      expect(decideClosureAction(p, true)).toEqual({ action: "rewrite-closed" });
    }
  });
});
