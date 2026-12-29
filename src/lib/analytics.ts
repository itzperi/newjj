// Google Analytics runs only when site.ga4Id is set. Event names only: no form values are ever sent.
type Gtag = (...args: unknown[]) => void;
const w = window as unknown as { dataLayer?: unknown[]; gtag?: Gtag };
const id = document.querySelector<HTMLElement>('#ga')?.dataset.id;
if (id && !w.gtag) {
  w.dataLayer = w.dataLayer ?? [];
  w.gtag = function () { w.dataLayer!.push(arguments); };
  w.gtag('js', new Date());
  w.gtag('config', id);
  document.addEventListener('click', (e) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-event]');
    if (el) track(el.dataset.event!);
  });
}
export function track(name: string) { w.gtag?.('event', name); }
