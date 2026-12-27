'use client';

import { Button } from '@/components/ui/button';
import { FormMessage } from '@/components/ui/form-message';

import { useActionState, useId, useState } from 'react';
import { deletePet } from './actions';
import type { FormState } from '@/features/profile/actions';

const initialState: FormState = { ok: false, message: '' };

export function DeletePetForm({ petId, publicCode }: { petId: string; publicCode: string }) {
  const [state, action, pending] = useActionState(deletePet, initialState);
  const [expanded, setExpanded] = useState(false);
  const formId = useId();
  return (
    <div className="pet-delete">
      <Button
        variant="urgent-outline"
        aria-expanded={expanded}
        aria-controls={formId}
        disabled={pending}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? 'Cancelar eliminación' : 'Eliminar ficha de mascota'}
      </Button>
      <div id={formId}>
        {expanded && <form action={action} className="form-stack pet-delete__form">
          <input type="hidden" name="petId" value={petId} />
          <p>Esto elimina la ficha, las alertas e imágenes asociadas. El código {publicCode} quedará reservado y nunca se reutilizará.</p>
          <label className="field"><span>Escribe el código para confirmar</span><input name="confirmation" autoComplete="off" maxLength={9} required /></label>
          <label className="consent-check"><input name="confirmDelete" type="checkbox" required /><span>Entiendo que no se puede deshacer.</span></label>
          <FormMessage role="alert">{state.message}</FormMessage>
          <Button variant="danger" type="submit" disabled={pending}>{pending ? 'Eliminando…' : 'Eliminar mascota'}</Button>
        </form>}
      </div>
    </div>
  );
}
