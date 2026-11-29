"use client";

import { useEffect, useState } from "react";

type SystemStatus = {
  application: string;
  status: string;
  runtime: string;
  bundler: string;
  companionUrl: string | null;
  generatedAt: string;
};

type AstroCoreStatusProps = {
  astroUrl: string;
};

type StatusState =
  | { kind: "checking" }
  | { kind: "connected"; data: SystemStatus }
  | { kind: "unavailable" };

export default function AstroCoreStatus({ astroUrl }: AstroCoreStatusProps) {
  const [state, setState] = useState<StatusState>({ kind: "checking" });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${astroUrl}/api/system.json`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Astro Core status request failed");
        return response.json() as Promise<SystemStatus>;
      })
      .then((data) => {
        setState({ kind: "connected", data });
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setState({ kind: "unavailable" });
        }
      });

    return () => controller.abort();
  }, [astroUrl]);

  const system = state.kind === "connected" ? state.data : null;
  const statusLabel =
    state.kind === "checking"
      ? "Checking"
      : state.kind === "connected"
        ? "Connected"
        : "Unavailable";

  return (
    <section aria-labelledby="system-heading" className="system-card">
      <div className="system-card-heading">
        <div>
          <p className="eyebrow">INTEGRATED SYSTEM</p>
          <h2 id="system-heading">Astro Core</h2>
        </div>
        <span
          aria-live="polite"
          className={`system-status ${system ? "is-online" : "is-unknown"}`}
        >
          <span aria-hidden="true" className="status-dot" />
          {statusLabel}
        </span>
      </div>
      {system ? (
        <div className="system-details">
          <p>
            <span>Application</span>
            <strong>{system.application}</strong>
          </p>
          <p>
            <span>Status</span>
            <strong>{system.status}</strong>
          </p>
          <p>
            <span>Runtime</span>
            <strong>{system.runtime}</strong>
          </p>
          <p>
            <span>Bundler</span>
            <strong>{system.bundler}</strong>
          </p>
          <p className="system-timestamp">
            <span>Last response</span>
            <strong>{system.generatedAt}</strong>
          </p>
        </div>
      ) : (
        <p className="system-fallback">
          {state.kind === "checking"
            ? "Checking Astro Core after the page has loaded."
            : "Astro Core status could not be loaded. The portfolio and project links above remain available."}
        </p>
      )}
      <a
        className="system-link"
        href={astroUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit main portfolio <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
