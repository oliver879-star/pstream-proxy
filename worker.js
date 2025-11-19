export default {
  async fetch(request) {
    const url = new URL(request.url);

    // Example: forward requests to P-Stream backend
    const target = "https://pstream.mov"; // replace with actual backend if needed
    const destination = target + url.pathname + url.search;

    // Copy headers except blacklisted ones
    const newHeaders = new Headers(request.headers);
    newHeaders.set("User-Agent", "Mozilla/5.0 (Cloudflare Worker Proxy)");

    const response = await fetch(destination, {
      method: request.method,
      headers: newHeaders,
      body: request.method !== "GET" && request.method !== "HEAD" ? request.body : undefined,
    });

    // Add CORS headers
    const outputHeaders = new Headers(response.headers);
    outputHeaders.set("Access-Control-Allow-Origin", "*");
    outputHeaders.set("Access-Control-Expose-Headers", "*");

    return new Response(await response.body, {
      status: response.status,
      headers: outputHeaders,
    });
  },
};
Initial proxy worker script
