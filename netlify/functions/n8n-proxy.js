"use strict";

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store, max-age=0",
  "Content-Security-Policy": "default-src 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer"
};

function reply(statusCode, body, extraHeaders = {}) {
  return {
    statusCode,
    headers: { ...JSON_HEADERS, ...extraHeaders },
    body: JSON.stringify(body)
  };
}

function normalizeBaseUrl(value) {
  const raw = String(value || "").trim().replace(/\/+$/, "");
  if (!raw) return "";
  let parsed;
  try {
    parsed = new URL(raw);
  } catch (error) {
    throw new Error("N8N_BASE_URL must be a valid absolute URL.");
  }
  if (!["https:", "http:"].includes(parsed.protocol)) {
    throw new Error("N8N_BASE_URL must use HTTPS or HTTP.");
  }
  return parsed.toString().replace(/\/+$/, "");
}

function normalizeApiPath(value) {
  const path = String(value || "/api/v1").trim();
  if (path.includes("..") || /[?#]/.test(path)) throw new Error("N8N_API_BASE_PATH is invalid.");
  return path.startsWith("/") ? path.replace(/\/+$/, "") : `/${path.replace(/\/+$/, "")}`;
}

async function readUpstream(response) {
  const text = await response.text();
  const limited = text.slice(0, 20000);
  try {
    return limited ? JSON.parse(limited) : null;
  } catch (error) {
    return limited;
  }
}

exports.handler = async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: { ...JSON_HEADERS, Allow: "POST, OPTIONS" }, body: "" };
  }
  if (event.httpMethod !== "POST") return reply(405, { ok: false, error: "Method not allowed." }, { Allow: "POST, OPTIONS" });
  if ((event.body || "").length > 20000) return reply(413, { ok: false, error: "Request body is too large." });

  let baseUrl;
  let apiBasePath;
  try {
    baseUrl = normalizeBaseUrl(process.env.N8N_BASE_URL);
    apiBasePath = normalizeApiPath(process.env.N8N_API_BASE_PATH);
  } catch (error) {
    return reply(500, { ok: false, error: error.message });
  }

  const apiKey = String(process.env.N8N_API_KEY || "").trim();
  if (!baseUrl) return reply(500, { ok: false, error: "N8N_BASE_URL is not configured in Netlify environment variables." });

  let input;
  try {
    input = JSON.parse(event.body || "{}");
  } catch (error) {
    return reply(400, { ok: false, error: "Request body must be valid JSON." });
  }

  const action = String(input.action || "");
  const timeoutMs = Math.min(Math.max(Number(input.timeoutMs) || 10000, 1000), 30000);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    if (action === "health") {
      const response = await fetch(`${baseUrl}/healthz`, {
        signal: controller.signal,
        redirect: "follow",
        headers: { Accept: "text/plain, application/json" }
      });
      const data = await readUpstream(response);
      return reply(response.ok ? 200 : response.status, { ok: response.ok, status: response.status, data });
    }

    if (action === "api") {
      if (!apiKey) return reply(500, { ok: false, error: "N8N_API_KEY is not configured in Netlify environment variables." });
      const response = await fetch(`${baseUrl}${apiBasePath}/workflows?limit=1`, {
        signal: controller.signal,
        redirect: "follow",
        headers: {
          Accept: "application/json",
          "X-N8N-API-KEY": apiKey
        }
      });
      const data = await readUpstream(response);
      return reply(response.ok ? 200 : response.status, { ok: response.ok, status: response.status, data });
    }

    return reply(400, { ok: false, error: "Unsupported action. Use health or api." });
  } catch (error) {
    const message = error && error.name === "AbortError"
      ? "The n8n request timed out."
      : "Unable to reach the configured n8n instance.";
    return reply(502, { ok: false, error: message });
  } finally {
    clearTimeout(timeout);
  }
};
