import './globals.css';

export const metadata = {
  title: 'Qalamak AI — Arabic Marketing Content Generator',
  description: 'Generate Arabic marketing captions, ads, product descriptions, and emails using AI.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
