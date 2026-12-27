'use client';
import { FormActions, FormGrid } from '@/components/ui/form-layout';

import './lost-report-form.css';

import { Button } from '@/components/ui/button';
import { FormMessage } from '@/components/ui/form-message';

import { useActionState, useState, useTransition } from 'react';
import { createLostReport, discardRecentPhotoUpload, prepareRecentPhotoUpload, updateLostReport } from './actions';
import type { LostReportRow } from './lost-report-state';
import type { FormState } from '@/features/profile/actions';
import { convertImageToWebp } from '@/lib/image';
import { createClient } from '@/lib/supabase/client';

const initialState: FormState = { ok: false, message: '' };

export function LostReportForm({ petId, report }: { petId: string; report?: LostReportRow | null }) {
  const submit = report ? updateLostReport : createLostReport;
  const [state, action, pending] = useActionState(submit, initialState);
  const [pendingConversion, startTransition] = useTransition();
  const [photoError, setPhotoError] = useState('');
  const legacyReward = Boolean(report?.reward && !/^[0-9]+$/.test(report.reward));
  const [reward, setReward] = useState(legacyReward ? '' : report?.reward || '');
  const isPending = pending || pendingConversion;
  const lastSeenDate = report?.last_seen_at ? localDatePart(report.last_seen_at) : '';
  const lastSeenTime = report?.last_seen_at ? localTimePart(report.last_seen_at) : '';
  async function prepareAndSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPhotoError('');
    const form = event.currentTarget;
    const data = new FormData(form);
    const source = data.get('recentPhoto');
    if (source instanceof File && source.size) {
      let stagedPath = '';
      try {
        const photo = await convertImageToWebp(source);
        const prepared = await prepareRecentPhotoUpload(petId);
        if (!prepared.ok) throw new Error(prepared.message);
        stagedPath = prepared.path;
        const { error } = await createClient().storage.from('lost-pet-photos').uploadToSignedUrl(prepared.path, prepared.token, photo, { contentType: 'image/webp', upsert: false });
        if (error) throw error;
        data.delete('recentPhoto');
        data.set('recentPhotoPath', prepared.path);
      } catch (error) {
        if (stagedPath) await discardRecentPhotoUpload(petId, stagedPath);
        setPhotoError(error instanceof Error ? error.message : 'No pudimos preparar la fotografía.');
        return;
      }
    }
    startTransition(() => action(data));
  }

  const details = (
    <>
      <fieldset className="form-group">
        <legend>Última vez que la viste</legend>
        <label className="field"><span>Última ubicación vista <em>opcional</em></span><input name="lastSeenLocation" maxLength={160} defaultValue={report?.last_seen_location || ''} placeholder="Ciudad, colonia o zona" /><small>Si lo dejas vacío, la alerta mostrará «Ubicación pendiente».</small></label>
        <div className="lost-time-fields">
          <FormGrid columns={2}>
            <label className="field"><span>Día aproximado</span><input type="date" name="lastSeenDate" aria-describedby="lost-time-help" defaultValue={lastSeenDate} /></label>
            <label className="field"><span>Hora aproximada</span><input type="time" name="lastSeenTime" aria-describedby="lost-time-help" defaultValue={lastSeenTime} /></label>
          </FormGrid>
          <p id="lost-time-help">Completa el día y la hora, o deja ambos campos vacíos.</p>
        </div>
      </fieldset>
      <fieldset className="form-group">
        <legend>Cómo reconocerla y ayudar</legend>
        <FormGrid columns={2}>
          <label className="field"><span>¿Qué llevaba puesto? <em>opcional</em></span><input name="wearing" maxLength={160} defaultValue={report?.wearing || ''} placeholder="Ej. Collar azul y pechera roja" /></label>
          <label className="field"><span>Recompensa informativa <em>opcional</em></span><input name="reward" inputMode="numeric" pattern="[0-9]*" maxLength={100} value={reward} onChange={(event) => { if (/^[0-9]*$/.test(event.target.value)) setReward(event.target.value); }} placeholder="Ej. 1000" /><small>Solo dígitos, sin símbolos ni decimales.</small>{legacyReward && <small>La recompensa anterior contiene texto. Escribe una cantidad en dígitos o deja el campo vacío para retirarla al guardar.</small>}</label>
        </FormGrid>
        <label className="field"><span>Qué hacer si la ves <em>opcional</em></span><textarea name="message" maxLength={500} rows={3} defaultValue={report?.message || ''} placeholder="Ej. No la persigas. Llámame y mantén la distancia; se asusta si intentan cargarla." /></label>
        <label className="field"><span>Foto reciente <em>opcional</em></span><input type="file" name="recentPhoto" accept="image/*" /><small>Se convierte a WebP (hasta 2000 px y 5 MB) y se elimina al confirmar el regreso.</small></label>
      </fieldset>
    </>
  );

  return (
    <form action={action} onSubmit={prepareAndSubmit} className="form-stack lost-report-form">
      {report ? <input type="hidden" name="reportId" value={report.id} /> : <input type="hidden" name="petId" value={petId} />}
      {report ? details : (
        <details className="lost-report-details">
          <summary>Agregar detalles de búsqueda <small>Opcional</small></summary>
          <div className="lost-report-details__fields">{details}</div>
        </details>
      )}
      {!report && (
        <div className="lost-public-notice">
          <strong>La alerta aparecerá en el tablón público</strong>
          <p>El tablón mostrará su nombre, los teléfonos de rescate, los avisos de cuidado que ya son públicos y los detalles del reporte. La alerta puede aparecer en buscadores.</p>
          <label className="consent-check"><input type="checkbox" name="publicConsent" required /><span>Acepto publicar la alerta con estos datos.</span></label>
        </div>
      )}
      <FormMessage role="alert">{photoError}</FormMessage>
      <FormMessage success={state.ok}>{state.message}</FormMessage>
      <FormActions><Button variant={report ? 'primary' : 'danger'} type="submit" disabled={isPending}>{isPending ? 'Guardando…' : report ? 'Guardar cambios' : 'Publicar alerta ahora'}</Button></FormActions>
    </form>
  );
}

function localDatePart(value: string): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function localTimePart(value: string): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}
