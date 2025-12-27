import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

export const locales = ['en-IN', 'hi-IN', 'bn-IN', 'te-IN'];
export const defaultLocale = 'en-IN';

export default getRequestConfig(async ({ locale }) => {
  if (!locales.includes(locale)) notFound();

  return {
    messages: {
      appointments: (await import(`../../public/locales/${locale}/appointments.json`)).default,
      auth: (await import(`../../public/locales/${locale}/auth.json`)).default,
      common: (await import(`../../public/locales/${locale}/common.json`)).default,
      dashboard: (await import(`../../public/locales/${locale}/dashboard.json`)).default,
      dataEntryOperator: (await import(`../../public/locales/${locale}/dataEntryOperator.json`)).default,
      doctor: (await import(`../../public/locales/${locale}/doctor.json`)).default,
      errors: (await import(`../../public/locales/${locale}/errors.json`)).default,
      healthOfficial: (await import(`../../public/locales/${locale}/healthOfficial.json`)).default,
      homepage: (await import(`../../public/locales/${locale}/homepage.json`)).default,
      medical: (await import(`../../public/locales/${locale}/medical.json`)).default,
      notifications: (await import(`../../public/locales/${locale}/notifications.json`)).default,
      patient: (await import(`../../public/locales/${locale}/patient.json`)).default,
      pharmacist: (await import(`../../public/locales/${locale}/pharmacist.json`)).default,
      profile: (await import(`../../public/locales/${locale}/profile.json`)).default
    }
  };
});
