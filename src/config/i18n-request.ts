import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async () => {
  return {
    messages: {
      ...(await import('../public/locales/en-IN/common.json')).default,
    },
  };
});
