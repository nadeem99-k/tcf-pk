import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: {
    template: '%s | TCF Deutsche Campus',
    default: 'TCF Deutsche Campus Razidero',
  },
  description: 'Quality education for underprivileged children in Razidero, Pakistan',
  keywords: ['education', 'school', 'TCF', 'Pakistan', 'Razidero', 'Deutsche Campus'],
  metadataBase: new URL('https://tcf-deutsche-campus.vercel.app'),
  icons: {
    icon: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
    shortcut: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
    apple: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
    other: {
      rel: 'apple-touch-icon-precomposed',
      url: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'TCF Deutsche Campus',
    images: [{
      url: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
      width: 800,
      height: 600,
      alt: 'TCF Logo'
    }],
  },
}; 