import '@/features/auth/auth.css';
import { AuthPanel } from '@/features/auth/auth-panel';
import { BrandMark } from '@/features/auth/brand-mark';
import { hasSupabaseEnvironment, isLocalTestLoginEnabled } from '@/lib/supabase/env';

import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Acceso | PawPass',
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ modo?: string; auth?: string }> };

export default async function AccessPage({ searchParams }: Props) {
  const { modo, auth } = await searchParams;
  const initialMode = modo === 'crear' ? 'crear' : 'entrar';
  const initialMessage = auth === 'error'
    ? 'No pudimos completar el acceso. Intenta de nuevo o usa tu correo.'
    : auth === 'local-test-unavailable' ? 'La cuenta de prueba local no está disponible.' : '';
  return (
    <main className="auth-layout">
      <div className="auth-layout__brand"><BrandMark /></div>
      <div className="auth-layout__content">
        <aside className="auth-story">
          <div className="auth-story__image">
            <Image src="/demo/pet-demo-05.webp" alt="Gato blanco y gris entre las plantas de un jardín" fill sizes="(max-width: 880px) 0px, 46vw" />
          </div>
          <div className="auth-story__caption">
            <p>Su ficha de rescate y todos sus cuidados.</p>
            <Link href="/demo">Explorar demo</Link>
          </div>
        </aside>
        <AuthPanel key={initialMode} initialMode={initialMode} initialMessage={initialMessage} configured={hasSupabaseEnvironment()} showDevTestAccount={isLocalTestLoginEnabled()} />
      </div>
    </main>
  );
}
