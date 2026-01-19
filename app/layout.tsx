import '@/packages/nova-ui/styles/globals.css';
import { ThemeProvider } from '../packages/nova-ui';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      >
        <ThemeProvider >

        {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
