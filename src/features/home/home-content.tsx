import Image from 'next/image';
import Link from 'next/link';
import { EditorIcon } from '@/features/pets/editor-icon';
import styles from './home.module.css';

const steps = [
  {
    number: '01',
    icon: 'profile' as const,
    title: 'Registra a tu mascota',
    description: 'Agrega su nombre, especie y el contacto que autorizas compartir cuando alguien la encuentre.',
  },
  {
    number: '02',
    icon: 'qr' as const,
    title: 'Coloca el QR en su placa',
    description: 'Descarga o comparte su código. El enlace permanece igual aunque actualices su ficha después.',
  },
  {
    number: '03',
    icon: 'shield' as const,
    title: 'Mantén todo en un lugar',
    description: 'Actualiza su foto, activa una alerta si se pierde o consulta su carnet privado cuando lo necesites.',
  },
];

const healthItems = [
  {
    title: 'Vacunas',
    detail: 'Refuerzo polivalente y próximas dosis',
    badge: 'Al día',
    tone: 'current' as const,
  },
  {
    title: 'Desparasitaciones',
    detail: 'Tratamientos internos y fechas',
    badge: 'Registrado',
    tone: 'current' as const,
  },
  {
    title: 'Intervenciones',
    detail: 'Cirugías, limpieza dental y notas de cuidado',
    badge: 'Historial',
    tone: 'neutral' as const,
  },
  {
    title: 'Documentos',
    detail: 'Recetas, estudios y cartillas adjuntas',
    badge: 'PDF / Foto',
    tone: 'info' as const,
  },
];

export function HomeContent({ signedIn }: { signedIn: boolean }) {
  const accountHref = signedIn ? '/mascotas' : '/acceso?modo=crear';
  const accountLabel = signedIn ? 'Ir a mis mascotas' : 'Crear cuenta';

  return (
    <main id="contenido" tabIndex={-1} className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>
            <EditorIcon kind="paw" />
            <span>Identidad QR · Rescate · Carnet privado</span>
          </p>
          <h1 id="home-title">
            Su ficha QR. <em>De vuelta a casa.</em>
          </h1>
          <p className={styles.lead}>
            Identifica a tu perro o gato con una placa QR lista para escanear y guarda sus vacunas y documentos en un carnet que solo tú puedes abrir.
          </p>
          <div className={styles.actions}>
            <Link href={accountHref} prefetch={false} className="button button--primary">
              {accountLabel}
            </Link>
            <Link href="/demo" className="button button--outline">
              Explorar demo
            </Link>
          </div>
          <ul className={styles.trustList} aria-label="Ventajas principales">
            <li>
              <EditorIcon kind="phone" />
              <span>Quien escanee su QR te contacta sin descargar app</span>
            </li>
            <li>
              <EditorIcon kind="shield" />
              <span>Tú eliges qué datos son públicos y cuáles privados</span>
            </li>
          </ul>
        </div>

        <figure className={styles.heroVisual}>
          <div className={styles.portrait}>
            <Image
              src="/demo/pet-demo-01.webp"
              alt="Perra gris con un pañuelo de colores"
              fill
              sizes="(max-width: 720px) calc(100vw - 2rem), (max-width: 1120px) 44vw, 510px"
              preload
            />
            <span className={styles.statusPill}>
              <EditorIcon kind="house" />
              <span>En casa</span>
            </span>
          </div>
          <figcaption className={styles.sample}>
            <span className={styles.sampleMark}>
              <EditorIcon kind="qr" />
            </span>
            <span className={styles.sampleText}>
              <strong>Bimba</strong>
              <small>Mestiza · Ficha QR de demostración</small>
            </span>
            <Link href="/demo/mascotas/bimba" aria-label="Ver ficha de ejemplo de Bimba">
              Ver ficha
            </Link>
          </figcaption>
        </figure>
      </section>

      <section className={styles.steps} aria-labelledby="steps-title">
        <div className={styles.sectionHeader}>
          <p className="section-label">Cómo funciona</p>
          <h2 id="steps-title">Del nombre a su QR en minutos</h2>
          <p>Crea la ficha en cuanto tengas sus datos básicos. Puedes completar su historial y cuidados después.</p>
        </div>
        <ol className={styles.stepGrid}>
          {steps.map((step) => (
            <li key={step.number} className={styles.stepCard}>
              <div className={styles.stepTop}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {step.number}
                </span>
                <span className={styles.stepIcon}>
                  <EditorIcon kind={step.icon} />
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.feature} aria-labelledby="lost-title">
        <div className={styles.featureCopy}>
          <p className={`section-label ${styles.dangerLabel}`}>Alerta de búsqueda</p>
          <h2 id="lost-title">Si se pierde, avisa a tiempo.</h2>
          <p>
            Activa una alerta con la última zona donde la viste. Su QR muestra la búsqueda activa y prioriza tu contacto por WhatsApp o llamada para que vuelva pronto.
          </p>
          <div className={styles.featureActions}>
            <Link href="/perdidas" className="button button--outline">
              Ver mascotas perdidas
            </Link>
            <Link href="/demo/mascotas/tacho" className="button button--text">
              Ver alerta de ejemplo
            </Link>
          </div>
        </div>

        <div className={styles.rescueCard}>
          <div className={styles.rescueMedia}>
            <Image
              src="/demo/pet-demo-02.webp"
              alt="Perro blanco y negro con paliacate azul"
              fill
              sizes="(max-width: 720px) calc(100vw - 2rem), 520px"
            />
            <span className={styles.alertBadge}>
              <EditorIcon kind="alert" />
              <span>Búsqueda simulada</span>
            </span>
          </div>
          <div className={styles.rescueBody}>
            <div className={styles.rescueMeta}>
              <strong>Tacho</strong>
              <span>
                <EditorIcon kind="pin" />
                Parque de Muestra PawPass · Ciudad Demo
              </span>
            </div>
            <div className={styles.rescueChannels} aria-hidden="true">
              <span className={styles.channelPrimary}>WhatsApp</span>
              <span className={styles.channelSecondary}>Llamada</span>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.feature} ${styles.health}`} aria-labelledby="health-title">
        <div className={styles.featureCopy}>
          <p className={`section-label ${styles.careLabel}`}>Carnet privado</p>
          <h2 id="health-title">Su historial, siempre a mano.</h2>
          <p>
            Consulta sus vacunas, desparasitaciones y próximas dosis en un solo lugar. Guarda sus documentos en un carnet que solo tú puedes abrir.
          </p>
          <div className={styles.featureActions}>
            <Link href="/demo/mascotas/menta#health-title" className="button button--outline">
              Ver un carnet de ejemplo
            </Link>
          </div>
        </div>

        <div className={styles.record}>
          <div className={styles.recordHeading}>
            <span className={styles.recordIcon}>
              <EditorIcon kind="health" />
            </span>
            <div>
              <strong>Carnet de Menta</strong>
              <span>Demostración de un carnet privado</span>
            </div>
            <span className={styles.recordLock}>
              <EditorIcon kind="shield" />
              <span>Privado</span>
            </span>
          </div>
          <dl className={styles.recordList}>
            {healthItems.map((item) => (
              <div key={item.title} className={styles.recordRow}>
                <div>
                  <dt>{item.title}</dt>
                  <dd>{item.detail}</dd>
                </div>
                <span className={`${styles.recordBadge} ${styles[`recordBadge--${item.tone}`]}`}>
                  {item.badge}
                </span>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={styles.closingCopy}>
          <p className={styles.closingEyebrow}>
            <EditorIcon kind="paw" />
            <span>Listo en pocos pasos</span>
          </p>
          <h2 id="closing-title">Empieza con su nombre.</h2>
          <p>Tú decides qué compartir en su QR y qué datos quedan en privado dentro de tu cuenta.</p>
        </div>
        <div className={styles.closingActions}>
          <Link href={accountHref} prefetch={false} className="button button--primary">
            {accountLabel}
          </Link>
          <Link href="/demo" className="button button--outline">
            Explorar demo
          </Link>
        </div>
      </section>
    </main>
  );
}
