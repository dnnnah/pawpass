import '@/features/pets/pets-dashboard.css';
import { EmptyState, PageFrame, PageContent, PageHeading, SectionHeading } from '@/components/ui/page-layout';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AppHeader } from '@/features/navigation/app-header';
import { PetCreateControl } from '@/features/pets/quick-pet-form';
import { PetCard } from '@/features/pets/pet-card';
import Link from 'next/link';
import type { LostReportRow } from '@/features/lost-pets/lost-report-state';
import { createClient } from '@/lib/supabase/server';
import { createPhotoUrls } from '@/lib/supabase/photo-url';
import { getIdentityFromClaims } from '@/lib/supabase/identity';

export const metadata: Metadata = { title: 'Mis mascotas | PawPass', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function PetsPage() {
  const supabase = await createClient();
  if (!supabase) redirect('/acceso');
  const { data } = await supabase.auth.getClaims();
  const identity = getIdentityFromClaims(data?.claims);
  if (!identity) redirect('/acceso');

  const [{ data: profile }, { data: pets }] = await Promise.all([
    supabase.from('profiles').select('first_name,rescue_phone,whatsapp_phone').eq('id', identity.id).maybeSingle(),
    supabase.from('pets').select('id,name,species,created_at,primary_photo_path').eq('owner_id', identity.id).order('created_at', { ascending: false }),
  ]);
  const petIds = (pets || []).map((pet) => pet.id);
  const [{ data: codes }, { data: reports }] = await Promise.all([
    petIds.length ? supabase.from('public_code_reservations').select('pet_id,code').in('pet_id', petIds) : Promise.resolve({ data: [] as { pet_id: string; code: string }[] }),
    petIds.length ? supabase.from('lost_pet_reports').select('id,pet_id,status,lost_at,recovered_at,last_seen_location,last_seen_at,wearing,message,reward,recent_photo_path').in('pet_id', petIds).eq('status', 'active') : Promise.resolve({ data: [] as LostReportRow[] }),
  ]);

  const profileComplete = Boolean(profile?.first_name && profile?.rescue_phone && profile?.whatsapp_phone);
  const codeByPet = new Map((codes || []).map((item) => [item.pet_id, item.code]));
  const reportByPet = new Map((reports || []).map((report) => [report.pet_id, report as LostReportRow]));
  const photoUrls = await createPhotoUrls('pet-photos', (pets || []).map((pet) => pet.primary_photo_path), supabase);
  const photoUrlByPet = new Map((pets || []).map((pet) => [pet.id, pet.primary_photo_path ? photoUrls.get(pet.primary_photo_path) || null : null] as const));
  return (
    <PageFrame className="account-shell">
      <AppHeader active="pets" />
      <PageContent className="pets-dashboard">
        <PageHeading headingId="pets-heading" title="Mis mascotas" description={<>{profile?.first_name && <>Hola, <strong>{profile.first_name}</strong>. </>}Aquí puedes ver sus fichas QR y administrar sus cuidados.</>} aside={<span className="section-count">{(pets || []).length} {(pets || []).length === 1 ? 'mascota' : 'mascotas'}</span>} />
        <section className="pets-section" aria-labelledby="pets-heading">
          {!profileComplete && <EmptyState title="Completa tus contactos de rescate" description="Guarda tu nombre y teléfono para poder registrar una mascota y crear su ficha QR." action={<Link className="button button--primary" href="/cuenta">Configurar contactos</Link>} />}
          {profileComplete && <PetCreateControl phone={profile!.rescue_phone!} whatsapp={profile!.whatsapp_phone!} hasPets={Boolean(pets?.length)} />}
          {(pets || []).length > 0 && <div className="pets-collection"><SectionHeading title="Tus fichas" /><div className="pet-list">{(pets || []).map((pet) => {
            const code = codeByPet.get(pet.id);
            return code ? <PetCard key={pet.id} pet={pet} code={code} report={reportByPet.get(pet.id)} photoUrl={photoUrlByPet.get(pet.id)} /> : null;
          })}</div></div>}
        </section>
      </PageContent>
    </PageFrame>
  );
}
