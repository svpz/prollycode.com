"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "./shared/copy-button";
import { ToolShell, ToolPanel } from "./shared/tool-shell";
import { cn } from "@/lib/utils";

function base64UrlDecode(segment: string) {
  const padded = segment.replace(/-/g, "+").replace(/_/g, "/").padEnd(segment.length + ((4 - (segment.length % 4)) % 4), "=");
  return decodeURIComponent(escape(atob(padded)));
}

interface DecodedJwt {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  expiry: { expired: boolean; date: Date } | null;
}

function decodeJwt(token: string): DecodedJwt {
  const parts = token.trim().split(".");
  if (parts.length !== 3) throw new Error("A JWT must have three parts separated by dots");
  const header = JSON.parse(base64UrlDecode(parts[0]));
  const payload = JSON.parse(base64UrlDecode(parts[1]));
  const exp = typeof payload.exp === "number" ? payload.exp : null;
  const expiry = exp
    ? { expired: exp * 1000 < Date.now(), date: new Date(exp * 1000) }
    : null;
  return { header, payload, signature: parts[2], expiry };
}

export function JwtDecoder() {
  const [input, setInput] = useState("");

  const { decoded, error } = useMemo(() => {
    if (!input.trim()) return { decoded: null as DecodedJwt | null, error: null as string | null };
    try {
      return { decoded: decodeJwt(input), error: null as string | null };
    } catch (err) {
      return { decoded: null as DecodedJwt | null, error: err instanceof Error ? err.message : "Invalid JWT" };
    }
  }, [input]);

  return (
    <ToolShell>
      <ToolPanel label="JWT">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste a JWT (header.payload.signature)..."
          spellCheck={false}
          className="h-28 w-full resize-none rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
        />
      </ToolPanel>

      {error && (
        <p className="mt-3 rounded-lg border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/30 p-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      {decoded && (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                Header
              </span>
              <CopyButton value={JSON.stringify(decoded.header, null, 2)} />
            </div>
            <pre className="mt-2 overflow-auto rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono">
              {JSON.stringify(decoded.header, null, 2)}
            </pre>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                Payload
              </span>
              <CopyButton value={JSON.stringify(decoded.payload, null, 2)} />
            </div>
            <pre className="mt-2 overflow-auto rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 text-sm font-mono">
              {JSON.stringify(decoded.payload, null, 2)}
            </pre>
          </div>
          {decoded.expiry && (
            <div
              className={cn(
                "md:col-span-2 rounded-lg border p-3 text-sm",
                decoded.expiry.expired
                  ? "border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400"
                  : "border-green-300 dark:border-green-900 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400"
              )}
            >
              {decoded.expiry.expired ? "Expired" : "Valid until"} {decoded.expiry.date.toLocaleString()}
            </div>
          )}
          <p className="md:col-span-2 text-xs text-neutral-500 dark:text-neutral-400">
            Note: this only decodes the token — it does not verify the signature, since that requires the
            issuer&apos;s secret or public key.
          </p>
        </div>
      )}
    </ToolShell>
  );
}
