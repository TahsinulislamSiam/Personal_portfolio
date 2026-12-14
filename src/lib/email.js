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

/**
 * Clipboard write that always settles.
 *
 * The async API is tried first, but it can hang when the browser has not
 * granted permission, so it races a short timer and then falls back to the
 * textarea + execCommand trick, which works from a real click.
 */
export async function copyText(text) {
  const viaTextarea = () => {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch {
      return false;
    }
  };

  // Chrome throws synchronously when the document is not focused, so the call
  // itself has to sit inside the try, not just the promise chain.
  let attempt = null;
  try {
    if (navigator.clipboard?.writeText) {
      attempt = navigator.clipboard
        .writeText(text)
        .then(() => 'ok')
        .catch(() => 'blocked');
    }
  } catch {
    attempt = null;
  }

  if (attempt) {
    const result = await Promise.race([
      attempt,
      new Promise((resolve) => {
        window.setTimeout(() => resolve('slow'), 600);
      }),
    ]);
    if (result === 'ok') return true;
  }

  return viaTextarea();
}
