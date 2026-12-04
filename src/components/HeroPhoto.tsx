import { profile } from '../data/profile';
import { useLanguage } from '../i18n/languageContext';

export function HeroPhoto() {
  const { t } = useLanguage();

  return (
    <div className="relative mx-auto max-w-xs lg:max-w-none">
      {/* Constructivist geometric backing: purple circle + angled bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-3 h-28 w-28 rounded-full bg-brand-600/20 dark:bg-brand-500/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-24 w-3/4 -skew-x-12 rounded-lg bg-brand-700 dark:bg-brand-600"
      />

      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-2.5">
        <img
          src={profile.photoUrl}
          alt={t('about.photoAlt')}
          width={400}
          height={500}
          decoding="async"
          className="aspect-[4/5] w-full rounded-xl object-cover object-top"
        />
      </div>
    </div>
  );
}
