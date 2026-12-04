import { Check, Clock, Copy, FileDown, Linkedin, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SocialLinks } from '../components/SocialLinks';
import { Button } from '../components/ui/Button';
import { profile } from '../data/profile';
import { useLanguage } from '../i18n/languageContext';
import { buildMailtoHref } from '../lib/mailto';

type TopicKey = 'web' | 'ai' | 'data' | 'hiring' | 'other';

export function ContactPage() {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState<TopicKey>('web');
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const topicLabels: Record<TopicKey, string> = {
    web: t('contact.form.topic.web'),
    ai: t('contact.form.topic.ai'),
    data: t('contact.form.topic.data'),
    hiring: t('contact.form.topic.hiring'),
    other: t('contact.form.topic.other'),
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2500);
  };

  const buildPlainText = () => {
    const parts = [
      `${topicLabels[topic]}`,
      `${t('contact.form.name')}: ${name.trim()}`,
      company.trim() ? `${t('contact.form.company')}: ${company.trim()}` : null,
      timeline.trim() ? `${t('contact.form.timeline')}: ${timeline.trim()}` : null,
      '',
      message.trim(),
    ].filter((line): line is string => line !== null);
    return parts.join('\n');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError(true);
      setSubmitted(false);
      return;
    }

    setError(false);
    setSubmitted(true);
    const href = buildMailtoHref({
      name: name.trim(),
      company: company.trim(),
      topicLabel: topicLabels[topic],
      timeline: timeline.trim(),
      message: message.trim(),
    });
    window.location.href = href;
  };

  const handleCopyFormatted = () => {
    if (!name.trim() || !message.trim()) {
      setError(true);
      return;
    }
    setError(false);
    navigator.clipboard?.writeText(buildPlainText()).catch(() => {});
    setCopiedBody(true);
    window.setTimeout(() => setCopiedBody(false), 2500);
  };

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {t('contact.page.title')}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          {t('contact.page.subtitle')}
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-display text-xl font-bold text-ink">
              {t('contact.direct.title')}
            </h2>

            <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <Mail size={14} aria-hidden="true" />
                <span>{t('social.email')}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-sm font-medium text-ink hover:text-accent"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {copiedEmail ? (
                    <Check size={14} className="text-accent" aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{t('social.copyEmail')}</span>
                </button>
              </div>
              <p
                role="status"
                aria-live="polite"
                className="mt-2 min-h-[1rem] text-xs font-medium text-accent"
              >
                {copiedEmail ? t('social.copied') : ''}
              </p>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium text-muted">{t('contact.direct.alternatives')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Linkedin size={14} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp · {profile.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm text-muted">
              <p className="flex items-center gap-2.5">
                <MapPin size={15} className="shrink-0 text-muted" aria-hidden="true" />
                <span>{profile.city}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock size={15} className="shrink-0 text-muted" aria-hidden="true" />
                <span>{t('contact.direct.timezone')}</span>
              </p>
              <p className="text-xs">{t('contact.direct.response')}</p>
            </div>

            <div className="mt-6 border-t border-line pt-5 space-y-4">
              <SocialLinks />
              <Button href={profile.resumeUrl} download variant="outline" className="w-full">
                <FileDown size={15} aria-hidden="true" />
                <span>{t('resume.download')}</span>
              </Button>
            </div>
          </div>
        </aside>

        {/* Smart Mailto Composer */}
        <section
          aria-labelledby="contact-form-heading"
          className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7"
        >
          <h2 id="contact-form-heading" className="font-display text-xl font-bold text-ink">
            {t('contact.form.title')}
          </h2>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-ink">
                  {t('contact.form.name')} *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('contact.form.namePlaceholder')}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-xs font-semibold text-ink">
                  {t('contact.form.company')}
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t('contact.form.companyPlaceholder')}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-ink">
                  {t('contact.form.topic')}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as TopicKey)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  {(Object.keys(topicLabels) as TopicKey[]).map((key) => (
                    <option key={key} value={key}>
                      {topicLabels[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-timeline" className="block text-xs font-semibold text-ink">
                  {t('contact.form.timeline')}
                </label>
                <input
                  id="contact-timeline"
                  type="text"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  placeholder={t('contact.form.timelinePlaceholder')}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-ink">
                {t('contact.form.message')} *
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('contact.form.messagePlaceholder')}
                className="mt-1.5 w-full rounded-xl border border-line bg-canvas p-3.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-signal-ink">
                {t('contact.form.errorRequired')}
              </p>
            )}

            {submitted && (
              <p
                role="status"
                className="rounded-xl border border-accent/25 bg-accent-soft px-4 py-3 text-xs text-accent"
              >
                {t('contact.form.readyHint')}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <Button type="submit">
                <Send size={15} aria-hidden="true" />
                <span>{t('contact.form.submit')}</span>
              </Button>
              <Button type="button" variant="outline" onClick={handleCopyFormatted}>
                {copiedBody ? (
                  <>
                    <Check size={15} className="text-accent" aria-hidden="true" />
                    <span>{t('contact.form.copiedMessage')}</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>{t('contact.form.copyMessage')}</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
