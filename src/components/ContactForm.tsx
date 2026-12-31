import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { profile } from '../data/portfolio';

const accessKey: string = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim();

const fields = [
  { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
  { name: 'message', label: 'Message', type: 'textarea', autoComplete: 'off' },
] as const;

type Field = (typeof fields)[number]['name'];
type Values = Record<Field, string>;
type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'failed';

const empty: Values = { name: '', email: '', subject: '', message: '' };

function validate(values: Values) {
  const errors: Partial<Values> = {};
  for (const { name, label } of fields) if (!values[name].trim()) errors[name] = `${label} is required.`;
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  return errors;
}

const mailtoLink = (v: Values) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\nFrom: ${v.name} (${v.email})`)}`;

export default function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(values);
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) {
      setStatus('idle');
      form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    if (!accessKey) {
      setStatus('mailto');
      window.location.href = mailtoLink(values);
      return;
    }
    setStatus('sending');
    try {
      const botcheck = new FormData(form).has('botcheck');
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: accessKey, ...values, botcheck }),
        signal: AbortSignal.timeout(15000),
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) throw new Error('Submission rejected');
      setValues(empty);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 sm:p-8">
      <div className="space-y-4">
        {fields.map(({ name, label, type, autoComplete }) => {
          const props = {
            id: name,
            name,
            autoComplete,
            required: true,
            className: 'field',
            value: values[name],
            'aria-invalid': Boolean(errors[name]),
            'aria-describedby': errors[name] ? `${name}-error` : undefined,
            onChange: (e: { target: { value: string } }) => {
              setValues((v) => ({ ...v, [name]: e.target.value }));
              setErrors((x) => ({ ...x, [name]: undefined }));
            },
          };
          return (
            <div key={name} className="group">
              <label
                htmlFor={name}
                className="mb-1.5 block text-sm font-bold transition-colors duration-200 group-focus-within:text-lavender"
              >
                {label}
              </label>
              {type === 'textarea' ? <textarea {...props} rows={5} maxLength={3000} /> : <input {...props} type={type} maxLength={150} />}
              {errors[name] && (
                <p id={`${name}-error`} className="status-enter mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-pale">
                  <AlertCircle className="size-4 shrink-0 text-lavender" aria-hidden="true" />
                  {errors[name]}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />
      <button type="submit" className="btn btn-primary group/submit mt-5 w-full disabled:cursor-not-allowed disabled:opacity-65" disabled={status === 'sending'}>
        {status === 'sending' ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4 transition-transform duration-200 ease-out group-hover/submit:translate-x-0.5 group-hover/submit:-translate-y-0.5" aria-hidden="true" />
        )}
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
      {!accessKey && <p className="mt-3 text-xs text-muted">Sending opens your email app with the message filled in.</p>}
      <div aria-live="polite" aria-atomic="true">
        {status === 'sent' && (
          <p className="status-enter mt-4 flex items-start gap-2 rounded-xl border border-lavender/50 bg-lavender/10 p-3.5 text-sm font-semibold text-pale">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden="true" />
            <span>Thank you. Your message has been sent.</span>
          </p>
        )}
        {status === 'mailto' && (
          <p className="status-enter mt-4 flex items-start gap-2 rounded-xl border border-line bg-plum/60 p-3.5 text-sm font-semibold text-pale">
            <Mail className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden="true" />
            <span>
              Press send in your email app to deliver the message. If nothing opened, email{' '}
              <a className="underline decoration-lavender underline-offset-4 hover:text-lavender" href={mailtoLink(values)}>
                {profile.email}
              </a>.
            </span>
          </p>
        )}
        {status === 'failed' && (
          <p className="status-enter mt-4 flex items-start gap-2 rounded-xl border border-pale/60 bg-plum/80 p-3.5 text-sm font-semibold text-pale">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-pale" aria-hidden="true" />
            <span>
              Your message could not be sent.{' '}
              <a className="underline decoration-lavender underline-offset-4 hover:text-lavender" href={mailtoLink(values)}>
                Send it by email instead
              </a>.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
