import { BrandMark } from '@/features/auth/brand-mark';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__content">
        <div className="site-footer__identity"><BrandMark /><p>Identificación y cuidados para tu mascota.</p></div>
        <nav aria-label="Información legal">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos</Link>
        </nav>
      </div>
    </footer>
  );
}
