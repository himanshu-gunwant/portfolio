const ENGINEER_PAYLOAD = {
  engineer: "Himanshu Gunwant",
  focus: ["Systems", "High-Throughput Backends", "Distributed Architectures"],
  core: ["Low latency", "Concurrency", "Reliable APIs"],
  status: "Shipping software that handles real load",
} as const;

export async function GET() {
  return new Response(`${JSON.stringify(ENGINEER_PAYLOAD, null, 2)}\n`, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
