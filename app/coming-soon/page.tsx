import type { Metadata } from 'next';
import { CHANNEL, COASTS, EAST_SHORE } from './shores';
import './coming-soon.css';

const URL_ = 'https://theredseainstitute.org';
const TITLE = 'Red Sea Institute | Launching February 2027';
const DESCRIPTION =
  'Independent research and policy analysis on the geopolitical, strategic, security and economic dynamics of the Red Sea.';
// What Google shows. The share title and blurb above are for link previews.
const SEARCH_TITLE = 'Red Sea Institute | Independent Think Tank on the Red Sea';
const SEARCH_DESCRIPTION =
  'The Red Sea Institute is an independent think tank examining the geopolitical, strategic, security and economic dynamics of the Red Sea.';
const SHARE_IMAGE = {
  url: '/brand/share-launch-2.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Red Sea Institute. A new think tank for the Red Sea. Launching February 2027.',
};

export const metadata: Metadata = {
  metadataBase: new URL(URL_),
  title: { absolute: SEARCH_TITLE },
  description: SEARCH_DESCRIPTION,
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    siteName: 'Red Sea Institute',
    type: 'website',
    locale: 'en_US',
    images: [SHARE_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${URL_}/#organization`,
      name: 'Red Sea Institute',
      alternateName: 'The Red Sea Institute',
      url: `${URL_}/`,
      logo: `${URL_}/brand/logo.svg`,
      description: SEARCH_DESCRIPTION,
      knowsAbout: ['Red Sea', 'Horn of Africa', 'Middle East', 'Geopolitics', 'Maritime security', 'Geoeconomics', 'Climate'],
    },
    {
      '@type': 'WebSite',
      '@id': `${URL_}/#website`,
      name: 'Red Sea Institute',
      url: `${URL_}/`,
      publisher: { '@id': `${URL_}/#organization` },
    },
  ],
};

const AREAS = [
  'Geopolitical Competition and Regional Order',
  'Maritime Security',
  'Geoeconomics and Strategic Connectivity',
  'Climate, Resources and Strategic Resilience',
];

/** Holding page shown on theredseainstitute.org until launch. See middleware.ts. */
export default function ComingSoon() {
  return (
    <main className="cs">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
      <div className="cs-text">
        <img className="cs-logo" src="/brand/logo-reverse.svg" alt="Red Sea Institute" width={1328} height={540} />
        <div className="cs-main">
          <p className="cs-date">Launching February 2027</p>
          <h1>A new think tank for the Red Sea</h1>
          <div className="cs-about">
            <p>
              The Red Sea Institute examines the geopolitical, strategic, security and economic dynamics of the Red Sea
              through independent research, policy analysis and constructive engagement.
            </p>
            <p>
              We approach the Red Sea as a connected strategic space: one of the world’s most important trade routes,
              linking Africa and the Middle East and connecting the Indian Ocean to the Mediterranean. It is also an
              increasingly contested arena, where regional and global powers pursue their interests and compete for
              influence.
            </p>
            <p>
              Yet research and policy often treat Africa, the Middle East and maritime security as separate subjects.
              Our aim is to bridge these perspectives and inform the debates that will shape the Red Sea’s future, both
              regionally and internationally.
            </p>
          </div>
          <h2>Our focus areas</h2>
          <ul>
            {AREAS.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
        <p className="cs-foot">
          <a href="mailto:info@theredseainstitute.org">info@theredseainstitute.org</a>
          <span>© 2026 Red Sea Institute</span>
        </p>
      </div>
      <svg className="cs-map" viewBox="0 0 380 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><clipPath id="cs-sea"><path d={CHANNEL} /></clipPath></defs>
        <path d={EAST_SHORE} fill="#D45A1F" />
        <path d={CHANNEL} fill="#FFFFFF" />
        <g clipPath="url(#cs-sea)" fill="none" strokeLinejoin="round" strokeLinecap="square">
          <path d={COASTS} stroke="#F1F1EC" strokeWidth="22" />
          <path d={COASTS} stroke="#E8E8E3" strokeWidth="10" />
        </g>
      </svg>
    </main>
  );
}
