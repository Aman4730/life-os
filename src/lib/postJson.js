/**
 * POST JSON to a same-origin backend endpoint (early-access, newsletter,
 * contact). On a non-2xx response, surfaces the server's own `error` message
 * (e.g. the rate-limit text) instead of a generic failure, so the visitor
 * knows exactly what happened and what to do about it.
 */
export async function postJson(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    let message = "Something went wrong — please try again.";
    try {
      const data = await res.json();
      if (data?.error) message = data.error;
    } catch {
      /* non-JSON error body — keep the generic message */
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  return res.json();
}
