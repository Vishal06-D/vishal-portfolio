import { Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function SocialLinks({ className = '' }: { className?: string }) {
  const style =
    'icon-box transition duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-lavender hover:bg-lavender/20 hover:text-pale hover:shadow-[0_10px_24px_-10px_rgb(185_154_255/0.65)] active:translate-y-0 active:scale-95';
  return (
    <div className={`flex gap-3 ${className}`}>
      <a className={style} href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)"><LinkedinIcon /></a>
      <a className={style} href={`mailto:${profile.email}`} aria-label="Send an email"><Mail className="size-5" aria-hidden="true" /></a>
      <a className={style} href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)"><GithubIcon /></a>
    </div>
  );
}
