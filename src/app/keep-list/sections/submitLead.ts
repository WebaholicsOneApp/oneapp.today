import { captureLeadAttribution } from '~/lib/attribution';

/** What the Keep List page forms send. The route requires every field except the honeypot. */
export type LeadInput = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  message: string;
  /** Hidden honeypot. People never see it; the route quietly drops requests that fill it. */
  companyUrl: string;
};

/**
 * Posts a lead to the site's existing /api/demo-request route, in the same shape as
 * src/components/DemoRequestForm.tsx. Resolves when the route accepts it and throws otherwise.
 */
export async function submitLead(lead: LeadInput): Promise<void> {
  const attribution = captureLeadAttribution();

  const response = await fetch('/api/demo-request', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: lead.firstName,
      lastName: lead.lastName,
      email: lead.email,
      phone: '',
      company: lead.company,
      websiteUrl: '',
      message: lead.message,
      companyUrl: lead.companyUrl,
      attribution: {
        ...attribution,
        landing_page: attribution.landing_page || window.location.href,
        referrer: attribution.referrer || document.referrer || undefined,
      },
      clientSubmissionId: crypto.randomUUID(),
    }),
  });

  const result = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string };

  if (!response.ok || result.success !== true) {
    throw new Error(result.message || 'We could not send your request.');
  }
}
