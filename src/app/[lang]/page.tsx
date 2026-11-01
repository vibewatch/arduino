import React from 'react';
import type { Metadata } from 'next';
import ArduinoApp from '../../components/ArduinoApp';
import { LANGUAGES, tWithLang } from '../../i18n';

export function generateStaticParams() {
  return LANGUAGES.filter((l) => l.code !== 'en').map((l) => ({
    lang: l.code,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: tWithLang(lang, 'Learn Arduino — interactive 3D lessons for beginners'),
    description: tWithLang(
      lang,
      'Learn Arduino on an interactive 3D board: wire LEDs, buttons, sensors, motors and servos, then run the code and watch it work. 16 free beginner lessons.'
    ),
  };
}

export default async function LocalizedPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <ArduinoApp lang={lang} />;
}
