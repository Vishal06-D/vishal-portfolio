import type { CSSProperties } from 'react';
import { Mail, MapPin, Phone, User } from 'lucide-react';
import { profile } from '../data/portfolio';
import { LinkedinIcon } from './BrandIcons';
import ContactForm from './ContactForm';
import Section from './Section';

const items = [
  { label: 'Name', value: profile.name, Icon: User },
  { label: 'Location', value: profile.location, Icon: MapPin },
  { label: 'Phone', value: profile.phone, Icon: Phone, href: `tel:${profile.phone.replace(/-/g, '')}` },
  { label: 'Email', value: <>{profile.email.split('@')[0]}<wbr />@{profile.email.split('@')[1]}</>, Icon: Mail, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: 'vishal-dhanasekaran-416a802a0', Icon: LinkedinIcon, href: profile.linkedin, external: true },
];

export default function Contact() {
  return (
    <Section id="contact" title="Let's Connect">
      <p className="reveal-item -mt-4 mb-10 max-w-2xl leading-relaxed text-muted" style={{ '--delay': '80ms' } as CSSProperties}>
        I'm open to connecting with professionals, exploring software engineering opportunities and discussing technology, automation and innovative projects.
      </p>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <ul className="space-y-4">
          {items.map(({ label, value, Icon, href, external }, idx) => (
            <li
              key={label}
              className="reveal-item"
              style={{ '--delay': `${110 + idx * 65}ms` } as CSSProperties}
            >
              <div
                className={`group card flex items-center gap-4 p-4 transition duration-300 ease-out ${
                  href
                    ? 'card-hover active:scale-[0.99]'
                    : 'hover:border-line/90'
                }`}
              >
                <span className="icon-box group-hover:border-lavender/70 group-hover:bg-lavender/20">
                  <Icon className="size-5 transition-transform duration-200 ease-out group-hover:scale-110" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-muted">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="font-bold [overflow-wrap:anywhere] underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-lavender hover:decoration-lavender focus-visible:text-lavender"
                      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-bold">{value}</p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="reveal-item" style={{ '--delay': '200ms' } as CSSProperties}>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
