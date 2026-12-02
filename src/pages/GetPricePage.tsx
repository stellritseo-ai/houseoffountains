import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageBanner } from '../components/PageBanner';
import { SeoHead } from '../components/SeoHead';
import { CaptchaField } from '../components/CaptchaField';
import { buildBreadcrumbSchema } from '../data/seoData';
import { ChevronRightIcon } from '../components/Icons';

const QUOTE_TYPES = ['Fountains', 'Architectural', 'Statuary', 'Planters'];

export const GetPricePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const requestedType = searchParams.get('type');
  const defaultType =
    requestedType && QUOTE_TYPES.includes(requestedType)
      ? requestedType
      : 'Fountains';

  const [quoteType, setQuoteType] = useState(defaultType);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [captchaToken, setCaptchaToken] = useState<string>('');
  const [captchaAnswer, setCaptchaAnswer] = useState<string>('');
  const [captchaRefresh, setCaptchaRefresh] = useState<number>(0);

  const handleTokenChange = useCallback((token: string) => {
    setCaptchaToken(token);
  }, []);

  useEffect(() => {
    setQuoteType(defaultType);
  }, [defaultType]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!captchaToken || captchaAnswer.trim().length !== 5) {
      setStatus('error');
      setStatusMessage('Please enter the 5-character security code shown above.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('');
    const formData = new FormData(form);

    try {
      const res = await fetch('/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          form_type: 'quote',
          first_name: String(formData.get('first_name') || ''),
          last_name: String(formData.get('last_name') || ''),
          email: String(formData.get('email') || ''),
          phone: String(formData.get('phone') || ''),
          quote_type: quoteType,
          message: String(formData.get('message') || ''),
          website_url: String(formData.get('website_url') || ''),
          captcha_token: captchaToken,
          captcha_answer: captchaAnswer.trim(),
          page_url: window.location.href,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(
          data?.error ||
            'Your submission failed because of an error. Please call us at (615) 568-3154.',
        );
      }

      setStatus('success');
      setStatusMessage(
        data.message ||
          'Your submission was successful. Our team will reach out shortly.',
      );
      form.reset();
      setQuoteType(defaultType);
      setCaptchaAnswer('');
      setCaptchaRefresh((n) => n + 1);
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        err instanceof Error
          ? err.message
          : 'Your submission failed because of an error. Please call us at (615) 568-3154.',
      );
      setCaptchaAnswer('');
      setCaptchaRefresh((n) => n + 1);
    }
  };

  return (
    <>
      <SeoHead
        title="Request a Price or Custom Quote | The House of Fountains — Nashville, TN"
        description="Get direct showroom pricing and custom quotes for outdoor marble fountains, gazebos, French marble fireplace mantels, statuary, benches, and planters in Nashville, TN and nationwide."
        path="/get-price"
        keywords="marble fountain quote Nashville TN, custom fireplace mantel price Tennessee, outdoor fountain pricing Nashville, stone statue quote"
        image="/uploads/2026/02/b3.png"
        jsonLd={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Get Price', path: '/get-price' },
        ])}
      />

      <PageBanner
        pageTitle="Get Price"
        subtitle="Request direct showroom pricing, custom dimensions, and white-glove delivery estimates on any piece."
      />

      <section className="hof-form-page-section">
        <div className="hof-gradient-panel hof-quote-panel">
          <div className="hof-quote-header">
            <span className="hof-badge-pill">Get A Price Or Custom Quote</span>
            <h2 className="hof-panel-heading" style={{ textAlign: 'center' }}>
              The House Of Fountains
            </h2>
            <p className="hof-panel-lead" style={{ textAlign: 'center' }}>
              Select your collection below and share your project details—our
              specialists will send a tailored quote promptly.
            </p>
          </div>

          <div className="hof-form-card hof-quote-form-card">
            <form
              className="hof-form"
              method="POST"
              onSubmit={handleSubmit}
              aria-label="Quote request form"
            >
              <div className="hof-field">
                <label htmlFor="quote-first-name">First Name</label>
                <input
                  id="quote-first-name"
                  name="first_name"
                  type="text"
                  placeholder="First name"
                  autoComplete="given-name"
                />
              </div>

              <div className="hof-field">
                <label htmlFor="quote-last-name">Last Name</label>
                <input
                  id="quote-last-name"
                  name="last_name"
                  type="text"
                  placeholder="Last name"
                  autoComplete="family-name"
                />
              </div>

              <div className="hof-field">
                <label htmlFor="quote-email">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                />
              </div>

              <div className="hof-field">
                <label htmlFor="quote-phone">
                  Number <span aria-hidden="true">*</span>
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  placeholder="(615) 000-0000"
                  required
                  autoComplete="tel"
                />
              </div>

              <div className="hof-field full-width">
                <label htmlFor="quote-type">
                  Quote Type <span aria-hidden="true">*</span>
                </label>
                <div className="hof-select-wrap">
                  <select
                    id="quote-type"
                    name="quote_type"
                    required
                    value={quoteType}
                    onChange={(e) => setQuoteType(e.target.value)}
                  >
                    {QUOTE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronRightIcon size={16} className="hof-select-chevron" />
                </div>
              </div>

              <div className="hof-field full-width">
                <label htmlFor="quote-message">Message</label>
                <textarea
                  id="quote-message"
                  name="message"
                  placeholder="Share preferred dimensions, stone material, delivery city, or timeline..."
                  rows={5}
                />
              </div>

              <CaptchaField
                idPrefix="quote"
                answer={captchaAnswer}
                onAnswerChange={setCaptchaAnswer}
                onTokenChange={handleTokenChange}
                refreshTrigger={captchaRefresh}
                disabled={status === 'submitting'}
              />

              <button
                type="submit"
                className="hof-form-submit"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending...' : 'Request Quote'}
              </button>

              {status === 'success' && (
                <div
                  className="hof-form-status hof-form-status-success"
                  role="status"
                  aria-live="polite"
                >
                  {statusMessage}
                </div>
              )}
              {status === 'error' && (
                <div
                  className="hof-form-status hof-form-status-error"
                  role="alert"
                  aria-live="assertive"
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
