import Link from 'next/link';
import { EditorIcon } from '@/features/pets/editor-icon';
import styles from './pet-workspace-nav.module.css';

const destinations = [
  { key: 'details', path: '', label: 'Ficha', icon: 'profile' },
  { key: 'health', path: '/carnet', label: 'Carnet', icon: 'health' },
  { key: 'search', path: '/perdida', label: 'Búsqueda', icon: 'pin' },
  { key: 'social', path: '/pawgram', label: 'Pawgram', icon: 'photo' },
] as const;

export function PetWorkspaceNav({ petId, active }: {
  petId: string;
  active: (typeof destinations)[number]['key'];
}) {
  const root = `/mascotas/${petId}`;
  return (
    <nav className={styles.navigation} aria-label="Gestión de la mascota">
      {destinations.map(({ key, path, label, icon }) => (
        <Link key={key} href={root + path} aria-current={active === key ? 'page' : undefined}>
          <EditorIcon kind={icon} />
          {label}
        </Link>
      ))}
    </nav>
  );
}
