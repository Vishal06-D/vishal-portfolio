import { ArrowUp } from 'lucide-react';
import { navItems, profile } from '../data/portfolio';
import DownloadCv from './DownloadCv';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-charcoal">
      <div className="wrap py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="text-xl font-extrabold">{profile.name}</p>
            <p className="mt-1 max-w-md text-sm text-muted">Software Engineer | Java | Python | Software Testing | AI/LLM</p>
            <SocialLinks className="mt-5" />
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-muted">
                {navItems.map((item) => (
                  <li key={item}>
                    <a
                      className="link-underline transition-colors duration-200 hover:text-lavender focus-visible:text-lavender"
                      href={`#${item.toLowerCase()}`}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-wrap items-center gap-3 self-start md:self-end">
              <DownloadCv className="btn btn-outline" />
              <a
                href="#home"
                aria-label="Back to top"
                title="Back to top"
                className="icon-box group hover:-translate-y-0.5 hover:border-lavender hover:bg-lavender/20 hover:text-pale hover:shadow-[0_10px_24px_-10px_rgb(185_154_255/0.65)] active:translate-y-0 active:scale-95"
              >
                <ArrowUp className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-sm text-muted">© 2026 {profile.name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
