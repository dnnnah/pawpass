'use client';
import { EmptyState } from '@/components/ui/page-layout';
import { FormActions, FormGrid } from '@/components/ui/form-layout';

import './pet-create.css';

import { EditorIcon } from '@/features/pets/editor-icon';
import { Button } from '@/components/ui/button';
import { FormMessage } from '@/components/ui/form-message';

import { useActionState, useCallback, useRef, useState } from 'react';
import { createPet } from './actions';
import { PetContactEditor } from './pet-contact-editor';
import { PetDetailsForm } from './pet-details-form';
import type { FormState } from '@/features/profile/actions';

const initialState: FormState = { ok: false, message: '' };
const setupSteps = ['Ficha QR', 'Detalles', 'Contacto'] as const;

function focusStep(heading: HTMLHeadingElement | null) {
  heading?.focus();
}

export function PetCreateControl({
  phone,
  whatsapp,
  hasPets,
}: {
  phone: string;
  whatsapp: string;
  hasPets: boolean;
}) {
  const [open, setOpen] = useState(false);
  const returnFocus = useRef(false);
  const focusTrigger = useCallback((button: HTMLButtonElement | null) => {
    if (button && returnFocus.current) {
      returnFocus.current = false;
      button.focus();
    }
  }, []);

  function close() {
    returnFocus.current = true;
    setOpen(false);
  }
  const trigger = (
    <Button ref={focusTrigger} className="add-pet-trigger" onClick={() => setOpen(true)}>
      <span aria-hidden="true">+</span>{hasPets ? 'Agregar mascota' : 'Registrar mi primera mascota'}
    </Button>
  );
  if (!open) {
    return hasPets ? trigger : (
      <EmptyState
        title="Tu primera ficha QR"
        description="Registra a tu perro o gato para que quien escanee su código pueda contactarte."
        action={trigger}
      />
    );
  }

  return (
    <section className="add-pet-panel" aria-labelledby="add-pet-heading">
      <div className="add-pet-panel__heading">
        <div><h2 id="add-pet-heading">{hasPets ? 'Agregar mascota' : 'Registrar a tu primera mascota'}</h2></div>
        <button className="text-button add-pet-close" type="button" onClick={close}>Cerrar</button>
      </div>
      <QuickPetForm phone={phone} whatsapp={whatsapp} onFinish={close} />
    </section>
  );
}

function QuickPetForm({ phone, whatsapp, onFinish }: { phone: string; whatsapp: string; onFinish: () => void }) {
  const [state, action, pending] = useActionState(createPet, initialState);
  const [step, setStep] = useState<'created' | 'identity' | 'contact'>('created');
  const goToContact = useCallback(() => setStep('contact'), []);
  if (state.petId) {
    if (step === 'identity') {
      return <div className="pet-setup-step">
        <StepHeading step={2} title="Agrega sus detalles" description="Completa los datos que sepas o sigue al último paso." />
        <PetDetailsForm petId={state.petId} species={state.species || 'perro'} onComplete={goToContact} />
        <Button variant="text" onClick={goToContact}>Omitir por ahora</Button>
      </div>;
    }
    if (step === 'contact') {
      return <div className="pet-setup-step">
        <StepHeading step={3} title="Confirma el contacto de rescate" description="La ficha usa los teléfonos de tu cuenta. Si necesitas otros, puedes cambiarlos aquí." />
        <PetContactEditor petId={state.petId} enabled={false} phone={phone} whatsapp={whatsapp} />
        <FormActions><Button onClick={onFinish}>Terminar registro</Button></FormActions>
      </div>;
    }
    return <div className="pet-created">
      <StepHeading step={1} title="La ficha ya está activa" description={state.message} />
      <p className="form-description">Puedes agregar más detalles y cambiar los teléfonos ahora o desde Mis mascotas.</p>
      <FormActions><Button onClick={() => setStep('identity')}>Agregar detalles</Button><Button variant="text" onClick={onFinish}>Volver a Mis mascotas</Button></FormActions>
    </div>;
  }
  return (
    <form action={action} className="form-stack quick-pet-form">
      <StepHeading step={1} title="Crea su ficha de rescate" description="Agrega su nombre y especie. El QR se activa al guardar." />
      <fieldset className="form-group">
        <legend>Datos básicos</legend>
        <FormGrid columns={2}>
          <label className="field"><span>Nombre de la mascota</span><input name="name" autoComplete="off" maxLength={60} required placeholder="Ej. Luna" /></label>
          <label className="field"><span>Especie</span><select name="species" defaultValue="perro"><option value="perro">Perro</option><option value="gato">Gato</option></select></label>
        </FormGrid>
      </fieldset>
      <fieldset className="form-group qr-consent">
        <legend>Datos que se mostrarán en el QR</legend>
        <div className="privacy-summary">
          <EditorIcon kind="shield" />
          <div>
            <p>Quien escanee el QR verá el nombre, la especie y estos teléfonos de rescate.</p>
            <p className="privacy-summary__numbers">{phone === whatsapp
              ? <>Llamadas y WhatsApp: <bdi>{phone}</bdi></>
              : <>Llamadas: <bdi>{phone}</bdi><br />WhatsApp: <bdi>{whatsapp}</bdi></>}</p>
          </div>
        </div>
        <label className="consent-check"><input type="checkbox" name="privacyAccepted" required /><span>Acepto mostrar estos datos a quien tenga el QR.</span></label>
      </fieldset>
      <FormMessage>{state.message}</FormMessage>
      <FormActions><Button type="submit" disabled={pending}>{pending ? 'Creando ficha…' : 'Crear ficha y activar QR'}</Button></FormActions>
    </form>
  );
}

function StepHeading({ step, title, description }: { step: number; title: string; description: string }) {
  return (
    <>
      <ol className="setup-progress" aria-label="Pasos del registro">
        {setupSteps.map((label, index) => (
          <li key={label} aria-current={index + 1 === step ? 'step' : undefined}>
            <span className="setup-progress__number">{index + 1}</span>{label}
          </li>
        ))}
      </ol>
      <header className="step-heading">
        <h3 key={step} ref={focusStep} tabIndex={-1}>{title}</h3>
        <p>{description}</p>
      </header>
    </>
  );
}
