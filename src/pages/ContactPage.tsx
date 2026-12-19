import { FormEvent, useState } from 'react';
import { Copy, Check, Mail, Send, AlertCircle } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PROFILE } from '../data/portfolio';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentNotice, setSentNotice] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopy = async (addr: string) => {
    try {
      await navigator.clipboard.writeText(addr);
      setCopiedEmail(addr);
      window.setTimeout(() => setCopiedEmail(null), 1800);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS contexts
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSentNotice(false);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please fill in all fields before composing your email.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    const mailtoUrl = `mailto:${PROFILE.primaryEmail}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setSentNotice(true);
  };

  return (
    <Layout
      title="Contact"
      description="Contact Maheswaran S via email (maheshcodez@gmail.com) or send a message using your email client."
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium tracking-[0.22em] text-slate-500 uppercase dark:text-slate-400">
          Get In Touch
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Contact
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          Have a question, project idea, or opportunity? Reach out directly by email or compose a
          message below.
        </p>
      </div>

      <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Emails */}
        <div className="space-y-4 lg:col-span-5">
          <div className="premium-card rounded-2xl p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <Mail className="h-4 w-4" />
            </div>
            <p className="mt-4 font-mono text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase dark:text-slate-400">
              Primary Email
            </p>
            <a
              href={`mailto:${PROFILE.primaryEmail}`}
              className="mt-1 block break-all font-display text-xl font-bold text-slate-950 hover:underline dark:text-white"
            >
              {PROFILE.primaryEmail}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.primaryEmail)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 dark:border-white/15 dark:bg-[#1e222b] dark:text-slate-200 dark:hover:border-white/30"
            >
              {copiedEmail === PROFILE.primaryEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy address
                </>
              )}
            </button>
          </div>

          <div className="premium-card rounded-2xl p-6">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase dark:text-slate-400">
              College Email (Alternative)
            </p>
            <a
              href={`mailto:${PROFILE.collegeEmail}`}
              className="mt-1 block break-all font-mono text-sm font-semibold text-slate-800 hover:underline dark:text-slate-100"
            >
              {PROFILE.collegeEmail}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.collegeEmail)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 dark:border-white/15 dark:bg-[#1e222b] dark:text-slate-200 dark:hover:border-white/30"
            >
              {copiedEmail === PROFILE.collegeEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy address
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mailto-based Contact Form */}
        <div className="premium-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            Send a Message
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            This form uses a zero-cost{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 font-mono dark:bg-white/10 dark:text-slate-200">
              mailto:
            </code>{' '}
            handoff. Clicking <strong>SEND MESSAGE</strong> opens your default email app with the
            message pre-filled to <strong>{PROFILE.primaryEmail}</strong> — please click send in
            your email app to deliver it.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-slate-950 focus:bg-white dark:border-white/15 dark:bg-[#1e222b] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-white/50"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-slate-950 focus:bg-white dark:border-white/15 dark:bg-[#1e222b] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-white/50"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What is this about?"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-slate-950 focus:bg-white dark:border-white/15 dark:bg-[#1e222b] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-white/50"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-slate-950 focus:bg-white dark:border-white/15 dark:bg-[#1e222b] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-white/50"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            {sentNotice && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
              >
                <Check className="h-4 w-4 shrink-0" />
                Your email app should open now with the pre-filled message. Please press send inside
                your email client to finish.
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              SEND MESSAGE
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
