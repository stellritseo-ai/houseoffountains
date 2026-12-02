import React, { useCallback, useEffect, useState } from 'react';

interface CaptchaFieldProps {
  idPrefix: string;
  answer: string;
  onAnswerChange: (value: string) => void;
  onTokenChange: (token: string) => void;
  refreshTrigger: number;
  disabled?: boolean;
}

export const CaptchaField: React.FC<CaptchaFieldProps> = ({
  idPrefix,
  answer,
  onAnswerChange,
  onTokenChange,
  refreshTrigger,
  disabled = false,
}) => {
  const [svgDataUrl, setSvgDataUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string>('');

  const loadCaptcha = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const res = await fetch('/api/captcha', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      const data = await res.json().catch(() => null);
      if (res.status === 403 || data?.code === 'GEO_BLOCKED') {
        onTokenChange('');
        setSvgDataUrl('');
        setLoadError(
          data?.error || 'Form submissions are restricted in your region.',
        );
        return;
      }
      if (!res.ok || !data?.token || !data?.svg) {
        throw new Error(data?.error || 'Could not load CAPTCHA');
      }
      onTokenChange(data.token);
      setSvgDataUrl(
        `data:image/svg+xml;charset=utf-8,${encodeURIComponent(data.svg)}`,
      );
    } catch {
      onTokenChange('');
      setSvgDataUrl('');
      setLoadError(
        'Security code could not load. Please click refresh to try again.',
      );
    } finally {
      setLoading(false);
    }
  }, [onTokenChange]);

  useEffect(() => {
    loadCaptcha();
  }, [loadCaptcha, refreshTrigger]);

  return (
    <>
      {/* Honeypot field — invisible to humans, traps automated spam bots */}
      <div className="hof-honeypot" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website-url`}>Website</label>
        <input
          id={`${idPrefix}-website-url`}
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="hof-field full-width hof-captcha-field">
        <label htmlFor={`${idPrefix}-captcha`}>
          Security Verification (CAPTCHA) <span aria-hidden="true">*</span>
        </label>

        <div className="hof-captcha-row">
          <div className="hof-captcha-visual">
            {loading ? (
              <span className="hof-captcha-loading">Loading code...</span>
            ) : svgDataUrl ? (
              <img
                src={svgDataUrl}
                alt="Enter the 5 characters shown in this verification image"
                width={220}
                height={64}
                draggable={false}
                className="hof-captcha-img"
              />
            ) : (
              <span className="hof-captcha-error-text">{loadError}</span>
            )}

            <button
              type="button"
              className="hof-captcha-refresh"
              onClick={() => {
                onAnswerChange('');
                loadCaptcha();
              }}
              disabled={loading || disabled}
              aria-label="Refresh security code"
              title="Get a new security code"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <polyline points="21 3 21 9 15 9" />
              </svg>
            </button>
          </div>

          <input
            id={`${idPrefix}-captcha`}
            name="captcha_answer"
            type="text"
            inputMode="text"
            value={answer}
            onChange={(e) => onAnswerChange(e.target.value.toUpperCase())}
            placeholder="Enter 5-character code"
            maxLength={5}
            minLength={5}
            required
            disabled={disabled || !svgDataUrl}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="characters"
            spellCheck={false}
            className="hof-captcha-input"
            aria-describedby={`${idPrefix}-captcha-hint`}
          />
        </div>

        <span id={`${idPrefix}-captcha-hint`} className="hof-captcha-hint">
          Enter the 5 characters shown above to confirm you are human.
        </span>
      </div>
    </>
  );
};
