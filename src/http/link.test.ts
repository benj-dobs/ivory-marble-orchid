import { describe, it, expect } from "vitest";
import { parseLinkHeader } from "./link";

describe("parseLinkHeader", () => {
  it("parses a single link header entry", () => {
    const header = '<https://api.example.com/page/2>; rel="next"';
    const result = parseLinkHeader(header);
    expect(result).toEqual([
      { url: "https://api.example.com/page/2", params: { rel: "next" } },
    ]);
  });

  it("parses multiple link header entries", () => {
    const header =
      '<https://api.example.com/page/2>; rel="next", <https://api.example.com/page/1>; rel="prev"';
    const result = parseLinkHeader(header);
    expect(result).toEqual([
      { url: "https://api.example.com/page/2", params: { rel: "next" } },
      { url: "https://api.example.com/page/1", params: { rel: "prev" } },
    ]);
  });

  it("returns an empty array for an empty header", () => {
    const header = "";
    const result = parseLinkHeader(header);
    expect(result).toEqual([]);
  });
});
