import './globals.css';

export const metadata = {
  title: 'Interactive Webpage',
  description: 'Poster Navigation + Interactive Experiments',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="relative min-h-screen text-neutral-100 antialiased overflow-hidden">
        <div className="bg-future absolute inset-0 -z-10" />
        <div className="bg-grid absolute inset-0 -z-10" />
        {children}
      </body>
    </html>
  );
}
