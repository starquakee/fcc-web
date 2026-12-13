import { useEffect, useState } from "react";

const COUNTER_NAMESPACE = "chenchen-feng-site";
const COUNTER_KEY = "visits";
const BASELINE_VISIT_OFFSET = 1000;
const SESSION_KEY = "fcc-web:visit-recorded";
const READ_RETRY_DELAY_MS = 600;

type CounterResponse = {
  value?: number;
  count?: number;
};

function isLocalHost(hostname: string) {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "0.0.0.0";
}

function readSessionFlag() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

function writeSessionFlag() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Ignore storage failures and keep the counter functional.
  }
}

async function requestCounter(endpoint: string, signal: AbortSignal) {
  const response = await fetch(endpoint, { signal });

  if (!response.ok) {
    throw new Error(`Counter request failed with status ${response.status}`);
  }

  const data = (await response.json()) as CounterResponse;
  const nextCount = typeof data.value === "number" ? data.value : data.count;

  if (typeof nextCount !== "number") {
    throw new Error("Counter response did not include a count value");
  }

  return nextCount;
}

async function readCounterWithRetry(endpoint: string, signal: AbortSignal) {
  try {
    return await requestCounter(endpoint, signal);
  } catch (error) {
    if (signal.aborted) {
      throw error;
    }

    await new Promise<void>((resolve) => window.setTimeout(resolve, READ_RETRY_DELAY_MS));
    return requestCounter(endpoint, signal);
  }
}

export function useVisitCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isLocalPreview, setIsLocalPreview] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const localPreview = isLocalHost(window.location.hostname);
    setIsLocalPreview(localPreview);

    if (localPreview) {
      return;
    }

    const shouldIncrement = readSessionFlag() !== "1";
    const readEndpoint = `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;
    const incrementEndpoint = `https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;
    const controller = new AbortController();

    async function loadCounter() {
      try {
        let nextCount: number;

        if (shouldIncrement) {
          try {
            nextCount = await requestCounter(incrementEndpoint, controller.signal);
            writeSessionFlag();
          } catch (error) {
            if (controller.signal.aborted) {
              return;
            }

            nextCount = await readCounterWithRetry(readEndpoint, controller.signal);
          }
        } else {
          nextCount = await readCounterWithRetry(readEndpoint, controller.signal);
        }

        setCount(nextCount + BASELINE_VISIT_OFFSET);
        setHasError(false);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setHasError(true);
      }
    }

    void loadCounter();

    return () => {
      controller.abort();
    };
  }, []);

  return { count, hasError, isLocalPreview };
}
