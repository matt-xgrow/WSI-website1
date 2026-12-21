"use client";

import { useRef } from "react";
import { trackFormStart, trackFormStep } from "@/lib/analytics";

/**
 * Fires GA4 form_start once per form session, and form_step on later
 * multi-step transitions. Uses the existing gtag-only event path.
 */
export function useLeadFormTracking(formName: string) {
  const started = useRef(false);
  const lastStep = useRef<number | null>(null);

  const markStart = () => {
    if (started.current) return;
    started.current = true;
    trackFormStart({ form_name: formName });
  };

  const markStep = (stepNumber: number, stepName: string) => {
    markStart();
    if (lastStep.current === stepNumber) return;
    lastStep.current = stepNumber;
    trackFormStep({
      form_name: formName,
      step_number: stepNumber,
      step_name: stepName,
    });
  };

  const reset = () => {
    started.current = false;
    lastStep.current = null;
  };

  return { markStart, markStep, reset };
}
