import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import DownloadCountdown from '../../../components/DownloadCountdown'

export const metadata: Metadata = {
  title: 'Preparing your download — EhViewer',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

// Only plain release filenames from public/downloads — blocks path traversal / open redirects.
const FILE_RE = /^EhViewer-[\w.-]+\.(apk|txt|zip|tar\.gz)$/

export default async function DownloadStartPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { file } = await searchParams
  if (typeof file !== 'string' || !FILE_RE.test(file) || file.includes('..')) notFound()

  return (
    <main className="overflow-x-hidden bg-white">
      <Navbar />
      <DownloadCountdown file={file} />
      <Footer />
    </main>
  )
}
