'use client';
import { I18nProvider } from '@/lib/i18nContext';
import { Toaster } from 'sonner';

export default function ClientProviders({ children }) {
  return (
    <I18nProvider>
      {children}
      <Toaster position="top-right" richColors />
    </I18nProvider>
  );
}
