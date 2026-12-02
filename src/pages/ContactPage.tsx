import React, { useCallback, useState } from 'react';
import { PageBanner } from '../components/PageBanner';
import { SeoHead } from '../components/SeoHead';
import { CaptchaField } from '../components/CaptchaField';
import { buildBreadcrumbSchema, SITE_URL } from '../data/seoData';
import { ClockIcon, EmailIcon, MapMarkedIcon, PhoneIcon } from '../components/Icons';

export const ContactPage: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [captchaToken, setCaptchaToken] = useState<string>('');
  const [captchaAnswer, setCaptchaAnswer] = useState<string>('');
  const [captchaRefresh, setCaptchaRefresh] = useState<number>(0);

  const handleTokenChange = useCallback((token: string) => {
    setCaptchaToken(token);
  }, []);

  const schemas = [
    {
      '@type': 'ContactPage',
      name: 'Contact The House of Fountains — Nashville, TN',
      url: `${SITE_URL}/contact-us`,
      mainEntity: { '@id': `${SITE_URL}/#business` },
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact-us' },
    ]),
  ];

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
          form_type: 'contact',
          first_name: String(formData.get('first_name') || ''),
          last_name: String(formData.get('last_name') || ''),
          email: String(formData.get('email') || ''),
          phone: String(formData.get('phone') || ''),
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
        title="Contact Us | The House of Fountains Showroom — 412 Ezell Pike, Nashville, TN"
        description="Contact The House of Fountains in Nashville, TN at (615) 568-3154 or visit 412 Ezell Pike, Nashville, TN 37217 for luxury marble fountains, gazebos, fireplace mantels, and statuary."
        path="/contact-us"
        keywords="Contact The House of Fountains, 412 Ezell Pike Nashville TN, fountains store phone Nashville, marble showroom Nashville Tennessee"
        image="/uploads/2026/02/b3.png"
        jsonLd={schemas}
      />

      <PageBanner
        pageTitle="Contact Us"
        subtitle="Speak directly with our Nashville showroom team for private viewings, bespoke stone commissions, and nationwide delivery."
      />

      <section className="hof-form-page-section">
        <div className="hof-gradient-panel">
          <div className="hof-contact-grid">
            <div className="hof-contact-info-col">
              <span className="hof-badge-pill">Contact Us</span>
              <h2 className="hof-panel-heading">The House Of Fountains</h2>
              <p className="hof-panel-lead">
                Visit our Nashville showroom or reach out directly—our specialists
                are ready to assist with sizing, stone selection, and installation.
              </p>

              <a href="tel:(615) 568-3154" className="hof-contact-box">
                <span className="hof-contact-box-icon">
                  <PhoneIcon size={24} />
                </span>
                <div>
                  <h3 className="hof-contact-box-title">Phone</h3>
                  <p className="hof-contact-box-desc">(615) 568-3154</p>
                </div>
              </a>

              <a href="mailto:eliocustompools@live.com" className="hof-contact-box">
                <span className="hof-contact-box-icon">
                  <EmailIcon size={24} />
                </span>
                <div>
                  <h3 className="hof-contact-box-title">Email</h3>
                  <p className="hof-contact-box-desc">eliocustompools@live.com</p>
                </div>
              </a>

              <a
                href="https://maps.app.goo.gl/iozHiibJuJ65VKPo9"
                target="_blank"
                rel="noopener noreferrer"
                className="hof-contact-box"
              >
                <span className="hof-contact-box-icon">
                  <MapMarkedIcon size={24} />
                </span>
                <div>
                  <h3 className="hof-contact-box-title">Store Location</h3>
                  <p className="hof-contact-box-desc">
                    412 Ezell Pike Nashville TN
                    <br />
                    37217 USA
                  </p>
                </div>
              </a>

              <div className="hof-contact-box">
                <span className="hof-contact-box-icon">
                  <ClockIcon size={24} />
                </span>
                <div>
                  <h3 className="hof-contact-box-title">Showroom Visits</h3>
                  <p className="hof-contact-box-desc">
                    Walk-Ins &amp; Private Appointments Welcome
                  </p>
                </div>
              </div>
            </div>

            <div className="hof-contact-form-col">
              <div className="hof-form-card">
                <h2 className="hof-panel-subheading">
                  Fill Out This Form — We Will Get Back to You ASAP.
                </h2>

                <form
                  className="hof-form"
                  method="POST"
                  onSubmit={handleSubmit}
                  aria-label="Contact form"
                >
                  <div className="hof-field">
                    <label htmlFor="contact-first-name">First Name</label>
                    <input
                      id="contact-first-name"
                      name="first_name"
                      type="text"
                      placeholder="First name"
                      autoComplete="given-name"
                    />
                  </div>

                  <div className="hof-field">
                    <label htmlFor="contact-last-name">Last Name</label>
                    <input
                      id="contact-last-name"
                      name="last_name"
                      type="text"
                      placeholder="Last name"
                      autoComplete="family-name"
                    />
                  </div>

                  <div className="hof-field">
                    <label htmlFor="contact-email">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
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
                    <label htmlFor="contact-phone">
                      Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="(615) 000-0000"
                      required
                      autoComplete="tel"
                    />
                  </div>

                  <div className="hof-field full-width">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell us about your project, preferred material, or questions..."
                      rows={5}
                    />
                  </div>

                  <CaptchaField
                    idPrefix="contact"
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
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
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
          </div>
        </div>

        <div className="hof-gradient-panel hof-map-panel">
          <span className="hof-badge-pill">Contact Us</span>
          <h2 className="hof-map-title">Our Store Location</h2>
          <p className="hof-map-subtitle">
            412 Ezell Pike, Nashville, TN 37217 USA
          </p>

          <iframe
            title="412 Ezell Pike Nashville TN 37217 USA"
            className="hof-map-iframe"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=412%20Ezell%20Pike%20Nashville%20TN%2037217%20USA&t=m&z=17&output=embed&iwloc=near"
          />

          <div className="hof-map-actions">
            <a
              href="https://maps.app.goo.gl/iozHiibJuJ65VKPo9"
              target="_blank"
              rel="noopener noreferrer"
              className="hof-badge-pill"
            >
              <MapMarkedIcon size={15} />
              <span>Get Directions</span>
            </a>
            <a href="tel:(615) 568-3154" className="hof-badge-pill hof-badge-pill-ghost">
              <PhoneIcon size={14} />
              <span>(615) 568-3154</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
