import type { Metadata } from 'next';
import { Archivo, Lato, Source_Code_Pro } from 'next/font/google';
import './globals.css';
import { TalentFlowProvider } from '@/lib/talentflow-context';
import AppShell from '@/components/AppShell';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-archivo',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TalentFlow — Recruitment Command Centre',
  description:
    'AI-powered Recruitment Command Centre for intelligent workflows, candidate intelligence, bounded AI agent operations, human approval gates, and audit recovery.',
  openGraph: {
    title: 'TalentFlow — Recruitment Command Centre',
    description:
      'AI-powered Recruitment Command Centre for intelligent workflows, candidate intelligence, bounded AI agent operations, human approval gates, and audit recovery.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TalentFlow — Recruitment Command Centre',
    description:
      'AI-powered Recruitment Command Centre for intelligent workflows, candidate intelligence, bounded AI agent operations, human approval gates, and audit recovery.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${lato.variable} ${sourceCodePro.variable}`}
    >
      <body suppressHydrationWarning className="bg-surface text-on-surface font-body antialiased">
        <TalentFlowProvider>
          <AppShell>{children}</AppShell>
        </TalentFlowProvider>
      </body>
    </html>
  );
}
