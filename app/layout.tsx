import './globals.css';
import Header from '../components/Header';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <div style={{ padding: '20px' }}>{children}</div>
      </body>
    </html>
  );
}
