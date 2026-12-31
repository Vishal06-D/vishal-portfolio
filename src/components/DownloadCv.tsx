import { Download } from 'lucide-react';
import { resumeFile } from '../data/portfolio';

export default function DownloadCv({ className = 'btn btn-outline' }: { className?: string }) {
  return (
    <a className={className} href={`${import.meta.env.BASE_URL}${resumeFile}`} download={resumeFile}>
      <Download className="size-4" aria-hidden="true" /> Download CV
    </a>
  );
}
