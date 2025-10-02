import { ClerkProvider } from '@/components/clerk-provider'
import { Header } from '@/components/header'
import { ThemeProvider } from '@/components/theme-provider'
import type { Metadata } from 'next'
import { Bricolage_Grotesque, Noto_Sans, Geist_Mono } from 'next/font/google'
import './globals.css'

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bricolage-grotesque',
  weight: ['400', '500', '600', '700'],
})

const notoSans = Noto_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-noto-sans',
  weight: ['400', '500', '600', '700'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'FounderScope - AI Market Intelligence',
  description: 'AI-powered market intelligence platform for startup founders and entrepreneurs',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="h-full" suppressHydrationWarning>
        <body className={`${bricolageGrotesque.variable} ${notoSans.variable} ${geistMono.variable} flex min-h-full flex-col antialiased`}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <Header />
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}
