import Link from 'next/link'
import { Download, FileText, FileArchive, Code } from 'lucide-react'

function FileIcon({ file }: { file: string }) {
  if (file.endsWith('.txt')) return <FileText size={18} />
  if (file.endsWith('.zip') || file.endsWith('.tar.gz')) return <FileArchive size={18} />
  if (file.includes('source')) return <Code size={18} />
  return <Download size={18} />
}

export default function DownloadFileRow({ file, label }: { file: string; label?: string }) {
  return (
    <Link
      href={`/download/start?file=${encodeURIComponent(file)}`}
      rel="nofollow"
      prefetch={false}
      className="group w-full flex items-center gap-3 px-5 py-4 rounded-2xl bg-white border border-[#E8EAED]
                 hover:border-[#4586F3]/40 hover:bg-[#F8F9FA] hover:-translate-y-0.5
                 transition-all duration-300 text-left"
    >
      <span className="shrink-0 grid place-items-center w-9 h-9 rounded-xl bg-[#F1F3F4] text-[#4586F3] group-hover:bg-[#4586F3] group-hover:text-white transition-colors">
        <FileIcon file={file} />
      </span>
      <span className="font-mono text-[13px] sm:text-[14px] text-[#202124] break-all leading-tight">
        {label ?? file}
      </span>
      <Download
        size={16}
        className="ml-auto shrink-0 text-[#4586F3] opacity-0 group-hover:opacity-100 transition-opacity"
      />
    </Link>
  )
}
