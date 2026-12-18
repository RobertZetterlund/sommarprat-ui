import { handleRequest } from "@vercel/react-router/entry.server";
import type { EntryContext } from "react-router";

export default function handleDocumentRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext
) {
  responseHeaders.set("X-Content-Type-Options", "nosniff");
  responseHeaders.set("Referrer-Policy", "strict-origin");
  responseHeaders.set(
    "Strict-Transport-Security",
    "max-age=31536000; includeSubDomains"
  );
  responseHeaders.set(
    "Content-Security-Policy",
    "img-src 'self' https://static-cdn.sr.se/ https://i.scdn.co/image/; font-src 'self'; object-src 'none';"
  );
  responseHeaders.set("X-Frame-Options", "SAMEORIGIN");

  return handleRequest(
    request,
    responseStatusCode,
    responseHeaders,
    routerContext
  );
}
