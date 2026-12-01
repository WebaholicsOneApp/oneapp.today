import type { Metadata } from 'next';
import { KeepListPageContent } from './KeepListClient';

const title = 'Cancel what we cover. Keep what we don’t. | OneApp';
const description =
  'OneApp does the core job of several apps you pay for and connects to the ones you keep. To grow sales, it reports on your search, Google Ads, leads and revenue, and its AI keeps proposing fixes you approve.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  // Drop the root layout's keywords and ai-content-declaration tags: both say "AI workforce", which this campaign retires.
  keywords: null,
  other: { 'ai-content-declaration': '' },
  alternates: { canonical: '/keep-list' },
  // noindex until the campaign launches.
  robots: { index: false, follow: false },
  openGraph: { title, description, url: '/keep-list', type: 'website' },
  twitter: { card: 'summary', title, description },
};

export default function KeepListPage() {
  return <KeepListPageContent />;
}
