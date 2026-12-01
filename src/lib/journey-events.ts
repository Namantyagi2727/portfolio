import type { JourneyStopId } from "@/lib/data";

export type JourneyRequest = { fly?: JourneyStopId; ask?: string; replay?: boolean };

export const JOURNEY_REQUEST_EVENT = "journey:request";
const STORAGE_KEY = "journey-request";

// Stored as well as dispatched so a request made from a case-study page
// survives the navigation back to the hero.
export function requestJourney(request: JourneyRequest) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(request));
  window.dispatchEvent(new Event(JOURNEY_REQUEST_EVENT));
}

export function consumeJourneyRequest(): JourneyRequest | null {
  const stored = sessionStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  sessionStorage.removeItem(STORAGE_KEY);
  return JSON.parse(stored) as JourneyRequest;
}
