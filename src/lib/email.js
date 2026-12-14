/**
 * Email helpers.
 *
 * `mailto:` only works when the visitor has a mail client wired up. When it
 * does not, the browser silently does nothing — which looks broken. So every
 * mailto link calls `openMailto`, which waits a moment to see whether the
 * page lost focus (a mail app took over) and otherwise fires
 * `email:no-handler` so the UI can offer copy / Gmail instead.
 */

export const EMAIL_EVENT = 'email:no-handler';

export const gmailComposeUrl = (email, subject = '') =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}${
    subject ? `&su=${encodeURIComponent(subject)}` : ''
  }`;

export function openMailto(email) {
  if (!email) return;

  let handled = false;
  const onVisibility = () => {
    if (document.visibilityState === 'hidden') handled = true;
  };
  const onBlur = () => {
    handled = true;
  };

  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('blur', onBlur);

  try {
    window.location.href = `mailto:${email}`;
  } catch {
    handled = false;
  }

  window.setTimeout(() => {
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('blur', onBlur);
    // The page is still front and centre: no mail client answered.
    if (!handled && document.visibilityState === 'visible' && document.hasFocus()) {
      window.dispatchEvent(new CustomEvent(EMAIL_EVENT, { detail: { email } }));
    }
  }, 1200);
}

/** Clipboard write with a fallback for browsers that block the async API. */
export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the textarea trick */
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}
