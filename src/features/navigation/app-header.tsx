'use client';
import './navigation.css';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { EditorIcon } from '@/features/pets/editor-icon';
import { BrandMark } from '@/features/auth/brand-mark';
import { signOut } from '@/features/auth/actions';

type ActiveDestination = 'home' | 'pets' | 'lost' | 'account' | 'pawgram' | 'demo';

export function AppHeader({ active, signedIn = true }: { active: ActiveDestination; signedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
    }
    function closeOutside(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    return () => { document.removeEventListener('keydown', closeOnEscape); document.removeEventListener('pointerdown', closeOutside); };
  }, [open]);
  return (
    <header className="app-header" ref={headerRef}>
      <BrandMark />
      <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={open} aria-controls="app-menu" aria-label={open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">{open ? <path d="m6 6 12 12M6 18 18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}</svg><span>Menú</span>
      </button>
      <AppMenu active={active} signedIn={signedIn} expanded={open} onNavigate={() => setOpen(false)} />
    </header>
  );
}

const publicDestinations = [
  { id: 'lost', href: '/perdidas', label: 'Mascotas perdidas', icon: 'pin' },
  { id: 'pawgram', href: '/pawgram', label: 'Pawgram', icon: 'photo' },
  { id: 'demo', href: '/demo', label: 'Explorar demo', icon: 'eye' },
] as const;

export function AppMenu({ active, signedIn, expanded = true, onNavigate }: {
  active: ActiveDestination;
  signedIn: boolean;
  expanded?: boolean;
  onNavigate: () => void;
}) {
  const destinations = signedIn
    ? [{ id: 'pets', href: '/mascotas', label: 'Mis mascotas', icon: 'paw' } as const, ...publicDestinations,
      { id: 'account', href: '/cuenta', label: 'Mi cuenta', icon: 'account' } as const]
    : publicDestinations;

  return (
    <nav id="app-menu" className="app-menu" data-expanded={expanded} aria-label="Navegación principal">
      {destinations.map(({ id, href, label, icon }) => (
        <Link key={href} className="nav-link" href={href} onClick={onNavigate} aria-current={active === id ? 'page' : undefined}>
          <EditorIcon kind={icon} className="nav-link__icon" /><span>{label}</span>
        </Link>
      ))}
      {signedIn ? (
        <form action={signOut}><button className="text-button" type="submit">Cerrar sesión</button></form>
      ) : (
        <Link className="button button--outline app-header__login" href="/acceso" onClick={onNavigate}>Iniciar sesión</Link>
      )}
    </nav>
  );
}
