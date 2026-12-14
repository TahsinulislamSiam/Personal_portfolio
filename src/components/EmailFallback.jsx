import { useEffect, useState } from 'react';
import { profile } from '../data/content';
import { EMAIL_EVENT, copyText, gmailComposeUrl } from '../lib/email';
import Icon from './Icon';
import './EmailFallback.css';

/**
 * Shown when a mailto: link produced nothing — the visitor has no mail app.
 * Offers the two things that always work: copy the address, or open Gmail
 * with the address already filled in.
 */
export default function EmailFallback() {
  const [open, setOpen] = useState(false);
  const [copyState, setCopyState] = useState('idle');

  useEffect(() => {
    const onNoHandler = () => {
      setCopyState('idle');
      setOpen(true);
    };
    window.addEventListener(EMAIL_EVENT, onNoHandler);
    return () => window.removeEventListener(EMAIL_EVENT, onNoHandler);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  async function onCopy() {
    let ok = false;
    try {
      ok = await copyText(profile.email);
    } catch {
      ok = false;
    }
    setCopyState(ok ? 'copied' : 'failed');
  }

  return (
    <div className="email-fallback" role="dialog" aria-live="polite" aria-label="Email options">
      <div className="email-fallback__head">
        <Icon name="mail" size={16} />
        <p>No mail app on this device — pick one of these instead.</p>
        <button
          type="button"
          className="email-fallback__close"
          onClick={() => setOpen(false)}
          aria-label="Dismiss"
        >
          <Icon name="close" size={14} />
        </button>
      </div>

      <p className="email-fallback__address">{profile.email}</p>

      <div className="email-fallback__actions">
        <button type="button" className="email-fallback__btn" onClick={onCopy}>
          <Icon name={copyState === 'copied' ? 'check' : 'copy'} size={14} />
          {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Select + copy' : 'Copy address'}
        </button>
        <a
          className="email-fallback__btn email-fallback__btn--solid"
          href={gmailComposeUrl(profile.email, 'Hello from your portfolio')}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="external" size={14} /> Open Gmail
        </a>
      </div>
    </div>
  );
}
