'use client'

import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

const TOTAL = 10

export default function DownloadCountdown({ file }: { file: string }) {
  const [seconds, setSeconds] = useState(TOTAL)
  const href = `/downloads/${file}`
  const progress = ((TOTAL - seconds) / TOTAL) * 100

  useEffect(() => {
    if (seconds <= 0) {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- static file in /public, not a route
      window.location.href = href
      return
    }
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [seconds, href])

  return (
    <section className="px-6 py-24 bg-[#F8F9FA]">
      <div className="max-w-xl mx-auto rounded-[36px] bg-white border border-[#E8EAED] p-10 md:p-14 text-center">
        <span className="relative mx-auto mb-8 flex items-center justify-center w-28 h-28">
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15" fill="none" stroke="#E8EAED" strokeWidth="2" />
            <circle
              cx="18" cy="18" r="15" fill="none"
              stroke="#4586F3" strokeWidth="2"
              strokeDasharray="94.25"
              strokeDashoffset={94.25 - (progress / 100) * 94.25}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.9s linear' }}
            />
          </svg>
          <span className="text-3xl font-bold text-[#4586F3] tabular-nums" aria-live="polite">
            {seconds > 0 ? seconds : <Download size={32} />}
          </span>
        </span>

        <h1 className="text-2xl md:text-3xl font-bold text-[#202124] tracking-tight mb-3">
          {seconds > 0 ? 'Your download will start shortly' : 'Your download has started'}
        </h1>
        <p className="font-mono text-[13px] sm:text-[14px] text-[#5F6368] break-all mb-10">{file}</p>

        <p className="text-[14px] text-[#5F6368] mb-4">Download didn&apos;t start?</p>
        {seconds > 0 ? (
          <span
            role="link"
            aria-disabled="true"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-[#E8EAED] text-[#80868B] font-semibold
                       cursor-not-allowed select-none"
          >
            <Download size={18} />
            Click here to download
          </span>
        ) : (
          <a
            href={href}
            download
            rel="nofollow"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-[#4586F3] text-white font-semibold
                       hover:bg-[#2F6FD6] transition-colors"
          >
            <Download size={18} />
            Click here to download
          </a>
        )}
      </div>
    </section>
  )
}
