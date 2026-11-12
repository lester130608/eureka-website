// Shared behavior for the Contact and Interest forms: validate with the
// browser, send through EmailJS, then show the success or error message.
import emailjs from '@emailjs/browser';
import { emailjs as config } from '@/data/site';

type Params = Record<string, string>;

export function submittedAt(): string {
  return new Date().toLocaleString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit',
  });
}

/**
 * Wire a form to EmailJS.
 * `buildParams` turns the form into the template variables, or returns
 * null when a custom check fails (it should report the problem itself).
 */
export function wireForm(form: HTMLFormElement, templateId: string, buildParams: (data: FormData) => Params | null) {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const success = form.querySelector<HTMLElement>('[data-status="success"]');
  const error = form.querySelector<HTMLElement>('[data-status="error"]');
  const idleLabel = button?.textContent ?? '';

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const params = buildParams(new FormData(form));
    if (!params) return;

    if (success) success.hidden = true;
    if (error) error.hidden = true;
    if (button) { button.disabled = true; button.textContent = form.dataset.sending ?? idleLabel; }

    try {
      await emailjs.send(config.serviceId, templateId, params, { publicKey: config.publicKey });
      form.reset();
      if (success) { success.hidden = false; success.focus(); }
    } catch (err) {
      console.error('[form] EmailJS error:', err);
      if (error) error.hidden = false;
    } finally {
      if (button) { button.disabled = false; button.textContent = idleLabel; }
    }
  });
}
