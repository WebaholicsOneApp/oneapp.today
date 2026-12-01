"use client";

import { LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { trackEvent } from '~/lib/analytics';
import { captureLeadAttribution } from '~/lib/attribution';
import type { Door } from '../data';
import { Eyebrow } from '../ui';
import { type LeadInput, submitLead } from './submitLead';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type Option = { value: string; label: string };

const options = (values: string[]): Option[] => values.map((value) => ({ value, label: value }));

const DEMO_TYPES = options(['Online seller', 'Service business', 'Agency']);
const DEMO_SHOW = options(['Google Ads', 'Search', 'Both', 'Agency accounts']);
// The canvas option text, with a plain business type for the message to the CRM.
const KEEP_LIST_TYPES: Option[] = [
  { value: 'Online seller', label: 'I sell online' },
  { value: 'Service business', label: 'I run a service business' },
  { value: 'Agency', label: 'I run an agency' },
  { value: 'Something else', label: 'Something else' },
];

const h2Class = 'text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.06em]';

// The site's globals.css forces white text on autofilled fields (built for dark forms); these light fields undo that.
const fieldClass =
  'min-h-12 w-full min-w-0 rounded-xl border border-[#cfc9d6] bg-white text-base text-[#17131d] focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-[#8b26ca]! autofill:border-[#cfc9d6]! autofill:text-[#17131d]! autofill:shadow-[inset_0_0_0_1000px_#fff]! autofill:[-webkit-text-fill-color:#17131d]!';

/** Status, form_start and the submit call shared by both forms. */
function useLeadForm(formName: 'keep_list' | 'keep_list_demo') {
  const [status, setStatus] = useState<Status>('idle');
  const started = useRef(false);

  // Store this visit's attribution early, as the site's demo form does.
  useEffect(() => {
    captureLeadAttribution();
  }, []);

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    trackEvent('form_start', { form_name: formName });
  };

  const send = async (lead: LeadInput, onSent: () => void) => {
    setStatus('submitting');
    try {
      await submitLead(lead);
      setStatus('success');
      onSent();
    } catch {
      setStatus('error');
      trackEvent('form_error', { form_name: formName, error_type: 'submission_failed' });
    }
  };

  return { status, markStarted, send };
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}

type TextFieldProps = {
  id: string;
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  maxLength: number;
  type?: 'text' | 'email';
};

function TextField({ id, label, onChange, type = 'text', ...input }: TextFieldProps) {
  return (
    <Field id={id} label={label}>
      <input id={id} type={type} required {...input} onChange={(event) => onChange(event.target.value)} className={`${fieldClass} px-3.5`} />
    </Field>
  );
}

type SelectFieldProps = { id: string; label: string; name: string; value: string; onChange: (value: string) => void; choices: Option[] };

function SelectField({ id, label, name, value, onChange, choices }: SelectFieldProps) {
  return (
    <Field id={id} label={label}>
      <select id={id} name={name} value={value} onChange={(event) => onChange(event.target.value)} className={`${fieldClass} px-3`}>
        {choices.map((choice) => (
          <option key={choice.value} value={choice.value}>
            {choice.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

/** Two fields side by side when there is room, as in the canvas. */
function Pair({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">{children}</div>;
}

/** Bots fill this; people never see it. Copied from src/components/DemoRequestForm.tsx. */
function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <input
      type="text"
      name="companyUrl"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="absolute -left-[10000px] h-px w-px overflow-hidden"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
    />
  );
}

function SubmitButton({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#17131d] px-6 text-[17px] font-semibold text-white hover:bg-[#2e2936] focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-[#8b26ca]! disabled:cursor-wait disabled:opacity-70"
    >
      {busy ? (
        <>
          <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin" />
          Sending request
        </>
      ) : (
        children
      )}
    </button>
  );
}

function ErrorLine() {
  return (
    <p className="text-sm leading-[1.5] text-[#b3261e]">
      We could not send your request. Please try again or email{' '}
      <a href="mailto:info@oneapp.today" className="font-semibold underline focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-[#8b26ca]!">
        info@oneapp.today
      </a>
      .
    </p>
  );
}

function PrivacyNote({ children }: { children: ReactNode }) {
  return (
    <p className="text-[13px] leading-[1.5] text-[#4d4856]">
      {children}{' '}
      <Link href="/privacy" className="text-[#4d4856] underline focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-[#8b26ca]!">
        Privacy
      </Link>
    </p>
  );
}

function Sent({ className, title, children }: { className: string; title: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-3 rounded-[28px] p-9 text-[#17131d] ${className}`}>
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0b6b55" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.2 4.2L19 7" />
      </svg>
      <p className="text-[26px] leading-[normal] font-semibold tracking-[-0.03em]">{title}</p>
      <p className="text-base leading-[1.6] text-[#4d4856]">{children}</p>
    </div>
  );
}

const emptyDemo = { firstName: '', lastName: '', email: '', company: '', businessType: 'Online seller', show: 'Google Ads', companyUrl: '' };

export function DemoSection() {
  const [form, setForm] = useState(emptyDemo);
  const { status, markStarted, send } = useLeadForm('keep_list_demo');
  const set = (field: keyof typeof emptyDemo) => (value: string) => setForm((current) => ({ ...current, [field]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { firstName, lastName, email, company, companyUrl, businessType, show } = form;
    const message = ['Demo request (oneapp.today/keep-list)', `Business type: ${businessType}`, `Show: ${show}`].join('\n');
    void send({ firstName, lastName, email, company, companyUrl, message }, () => {
      trackEvent(show === 'Agency accounts' ? 'agency_inquiry' : 'demo_request', { form_name: 'keep_list_demo' });
      trackEvent('generate_lead', { form_name: 'keep_list_demo', form_destination: 'oneapp_crm' });
    });
  };

  return (
    <section id="demo" className="scroll-mt-24 bg-[#f3f1f5] text-[#17131d]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-12 px-6 py-24">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-[22px]">
          <h2 className={h2Class}>See the AI at work.</h2>
          <p className="max-w-[30em] text-[19px] leading-[1.6] text-[#4d4856]">A 15-minute demo in a sample workspace, with illustrative data.</p>
        </div>
        <div aria-live="polite" className="min-w-0 flex-[1_1_440px]">
          {status === 'success' ? (
            <Sent className="border border-[#e2dee7] bg-white" title="Thanks.">
              We’ll reply within one business day to set a time.
            </Sent>
          ) : (
            // POST, so a submit before the script loads never puts the visitor's details in the URL.
            <form method="post" onSubmit={submit} onFocus={markStarted} className="flex flex-col gap-4 rounded-[28px] border border-[#e2dee7] bg-white p-[30px] text-[#17131d]">
              <Honeypot value={form.companyUrl} onChange={set('companyUrl')} />
              <Pair>
                <TextField id="demo-first-name" label="First name" name="firstName" autoComplete="given-name" maxLength={80} value={form.firstName} onChange={set('firstName')} />
                <TextField id="demo-last-name" label="Last name" name="lastName" autoComplete="family-name" maxLength={80} value={form.lastName} onChange={set('lastName')} />
              </Pair>
              <Pair>
                <TextField id="demo-email" label="Work email" type="email" name="email" autoComplete="email" maxLength={254} value={form.email} onChange={set('email')} />
                <TextField id="demo-company" label="Business name" name="company" autoComplete="organization" maxLength={160} value={form.company} onChange={set('company')} />
              </Pair>
              <Pair>
                <SelectField id="demo-type" label="Your business" name="businessType" value={form.businessType} onChange={set('businessType')} choices={DEMO_TYPES} />
                <SelectField id="demo-show" label="What should we show you?" name="show" value={form.show} onChange={set('show')} choices={DEMO_SHOW} />
              </Pair>
              <SubmitButton busy={status === 'submitting'}>Request a demo</SubmitButton>
              {status === 'error' && <ErrorLine />}
              <PrivacyNote>We use your details to set up your demo and follow up about it.</PrivacyNote>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const doorType = (door: Door) => (door === 'service' ? 'Service business' : 'Online seller');

export function KeepListSection({ door, prefill }: { door: Door; prefill: string }) {
  const [form, setForm] = useState(() => ({ firstName: '', lastName: '', email: '', company: '', apps: prefill, companyUrl: '' }));
  const [typeChoice, setTypeChoice] = useState<string | null>(null);
  const [lastPrefill, setLastPrefill] = useState(prefill);
  const { status, markStarted, send } = useLeadForm('keep_list');
  const set = (field: keyof typeof form) => (value: string) => setForm((current) => ({ ...current, [field]: value }));
  // Follows the page's door until the visitor picks a type.
  const businessType = typeChoice ?? doorType(door);

  // Calculator hand-off: fill the list when it is empty, or still holds the last hand-off untouched.
  if (prefill !== lastPrefill) {
    setLastPrefill(prefill);
    if (prefill && (!form.apps.trim() || form.apps === lastPrefill)) setForm({ ...form, apps: prefill });
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { firstName, lastName, email, company, companyUrl, apps } = form;
    const message = ['Keep List request (oneapp.today/keep-list)', `Business type: ${businessType}`, 'Apps and monthly costs:', apps.trim()].join('\n');
    void send({ firstName, lastName, email, company, companyUrl, message }, () => {
      trackEvent('keep_list_request', { door });
      trackEvent('generate_lead', { form_name: 'keep_list', form_destination: 'oneapp_crm' });
    });
  };

  return (
    <section
      id="keep-list"
      className="scroll-mt-24 bg-[#0b0a10] bg-[radial-gradient(50%_60%_at_85%_40%,rgba(139,38,202,0.28),rgba(139,38,202,0)_70%),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:100%_100%,64px_64px,64px_64px] text-white"
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-12 px-6 py-30">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-[22px]">
          <Eyebrow>YOUR KEEP LIST</Eyebrow>
          <h2 className="text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] font-semibold tracking-[-0.06em]">Send us the apps you pay for. We’ll sort them.</h2>
          <p className="max-w-[32em] text-[19px] leading-[1.6] text-[#c4c1cc]">
            List each app and what it costs a month. Names and amounts only: no statements, logins or card numbers. Your Keep List sorts each one into Covered, Works with or Keep, shows the working, and says plainly where OneApp would cost you more.
          </p>
          <p className="text-base leading-[1.6] text-[#a9a6b2]">We reply within one business day. No demo needed first.</p>
        </div>
        <div aria-live="polite" className="min-w-0 flex-[1_1_440px]">
          {status === 'success' ? (
            <Sent className="bg-[#f7f5f9]" title="Got it. Your Keep List is on its way.">
              We’ll reply within one business day. If anything on your list is unclear, we’ll ask before we guess.
            </Sent>
          ) : (
            // POST, so a submit before the script loads never puts the visitor's details in the URL.
            <form method="post" onSubmit={submit} onFocus={markStarted} className="flex flex-col gap-4 rounded-[28px] bg-[#f7f5f9] p-[30px] text-[#17131d]">
              <Honeypot value={form.companyUrl} onChange={set('companyUrl')} />
              <Pair>
                <TextField id="kl-first-name" label="First name" name="firstName" autoComplete="given-name" maxLength={80} value={form.firstName} onChange={set('firstName')} />
                <TextField id="kl-last-name" label="Last name" name="lastName" autoComplete="family-name" maxLength={80} value={form.lastName} onChange={set('lastName')} />
              </Pair>
              <Pair>
                <TextField id="kl-email" label="Work email" type="email" name="email" autoComplete="email" maxLength={254} value={form.email} onChange={set('email')} />
                <TextField id="kl-company" label="Business name" name="company" autoComplete="organization" maxLength={160} value={form.company} onChange={set('company')} />
              </Pair>
              <SelectField id="kl-type" label="Your business" name="businessType" value={businessType} onChange={setTypeChoice} choices={KEEP_LIST_TYPES} />
              <Field id="kl-apps" label="The apps you pay for, and what each costs a month">
                <textarea
                  id="kl-apps"
                  name="apps"
                  rows={5}
                  required
                  maxLength={2800}
                  aria-describedby="kl-apps-help"
                  placeholder="For example: repricer, $99. CRM for 3 people, $147."
                  value={form.apps}
                  onChange={(event) => set('apps')(event.target.value)}
                  className={`${fieldClass} resize-y px-3.5 py-3 leading-[1.5]`}
                />
                <span id="kl-apps-help" className="text-[13px] leading-[1.45] text-[#4d4856]">
                  Names and amounts only. Please don’t paste statements, logins or card numbers.
                </span>
              </Field>
              <SubmitButton busy={status === 'submitting'}>Get my Keep List</SubmitButton>
              {status === 'error' && <ErrorLine />}
              <PrivacyNote>Your details go straight to the OneApp team. We use them to prepare your Keep List and follow up about it.</PrivacyNote>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
