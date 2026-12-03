import {useState, type FormEvent} from 'react';
import {ArrowLeft, Check, Copy, ExternalLink, Mail, Send} from 'lucide-react';
import type {LegalPageContent, TrustPageId} from '@/src/i18n/legal';

interface TrustPageViewProps {
  page: TrustPageId;
  content: LegalPageContent;
  onBackToAuditor: () => void;
  onOpenCookieSettings: () => void;
}

const CONTACT_EMAIL = 'contacto@bastelar.com';

export function TrustPageView({
  page,
  content,
  onBackToAuditor,
  onOpenCookieSettings,
}: TrustPageViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(content.contact.topics[0]);
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[FollowAuditCue] ${topic} — ${name || 'User'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply-To: ${email}\nTopic: ${topic}\n\n${message}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={onBackToAuditor}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857] hover:text-[#065F46] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <span>{content.nav.backToAuditor}</span>
        </button>
      </div>

      {page === 'about' && (
        <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-10 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {content.about.title}
            </h1>
            <p className="mt-2 text-base text-slate-600">{content.about.subtitle}</p>
          </div>

          <div className="space-y-4 max-w-3xl">
            {content.about.paragraphs.map((p, idx) => (
              <p key={idx} className="text-[15px] text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">{content.about.pillarsTitle}</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {content.about.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <h3 className="text-sm font-bold text-slate-900">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>
      )}

      {page === 'privacy' && (
        <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-10 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {content.privacy.title}
            </h1>
            <p className="mt-1.5 text-xs font-medium text-slate-500">
              {content.privacy.updatedLabel}
            </p>
            <p className="mt-4 text-[15px] text-slate-700 leading-relaxed max-w-3xl">
              {content.privacy.intro}
            </p>
          </div>

          <div className="space-y-6 max-w-3xl">
            {content.privacy.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5 pt-4 border-t border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.links && (
                  <ul className="pt-1 space-y-1.5">
                    {section.links.map((lnk) => (
                      <li key={lnk.href}>
                        <a
                          href={lnk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline"
                        >
                          <span>{lnk.label}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      )}

      {page === 'cookies' && (
        <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-10 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {content.cookies.title}
            </h1>
            <p className="mt-1.5 text-xs font-medium text-slate-500">
              {content.cookies.updatedLabel}
            </p>
            <p className="mt-4 text-[15px] text-slate-700 leading-relaxed max-w-3xl">
              {content.cookies.intro}
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-2.5 px-4 text-start">{content.cookies.tableHeaders.name}</th>
                  <th className="py-2.5 px-4 text-start">{content.cookies.tableHeaders.provider}</th>
                  <th className="py-2.5 px-4 text-start">{content.cookies.tableHeaders.purpose}</th>
                  <th className="py-2.5 px-4 text-start">{content.cookies.tableHeaders.duration}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {content.cookies.rows.map((row) => (
                  <tr key={row.name}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">{row.provider}</td>
                    <td className="px-4 py-3 text-xs sm:text-sm text-slate-600">{row.purpose}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">{row.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-3 max-w-3xl">
            <h2 className="text-lg font-bold text-slate-900">{content.cookies.manageHeading}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{content.cookies.manageBody}</p>
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#047857] text-white hover:bg-[#065F46] transition-colors"
            >
              {content.nav.cookieSettings}
            </button>
          </div>
        </article>
      )}

      {page === 'legal' && (
        <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-10 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {content.legal.title}
            </h1>
            <p className="mt-1.5 text-xs font-medium text-slate-500">
              {content.legal.updatedLabel}
            </p>
            <p className="mt-4 text-[15px] text-slate-700 leading-relaxed max-w-3xl">
              {content.legal.intro}
            </p>
          </div>

          <dl className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden max-w-3xl">
            {content.legal.identityRows.map((row) => (
              <div key={row.label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3 bg-white">
                <dt className="text-xs font-semibold text-slate-500">{row.label}</dt>
                <dd className="sm:col-span-2 text-sm font-medium text-slate-900">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-5 max-w-3xl">
            {content.legal.sections.map((section) => (
              <section key={section.heading} className="space-y-2 pt-4 border-t border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      )}

      {page === 'contact' && (
        <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-10 space-y-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {content.contact.title}
            </h1>
            <p className="mt-2 text-base text-slate-600 max-w-2xl">{content.contact.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 space-y-3">
                <p className="text-xs font-semibold text-slate-500">
                  {content.contact.directEmailLabel}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 text-base font-bold text-[#1E40AF] hover:underline"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {copiedEmail ? content.contact.copiedEmailBtn : content.contact.copyEmailBtn}
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {content.contact.reasonsTitle}
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc ps-5">
                  {content.contact.reasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 space-y-4"
            >
              <h2 className="text-base font-bold text-slate-900">{content.contact.formTitle}</h2>

              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                  {content.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full h-10 px-3 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#047857]/30"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                  {content.contact.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full h-10 px-3 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#047857]/30"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-700">
                  {content.contact.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1 w-full h-10 px-3 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#047857]/30"
                >
                  {content.contact.topics.map((tOpt) => (
                    <option key={tOpt} value={tOpt}>
                      {tOpt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                  {content.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full p-3 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#047857]/30"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#047857] text-white hover:bg-[#065F46] transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{content.contact.submitBtn}</span>
              </button>

              {submitted && (
                <p role="status" className="text-xs font-medium text-[#047857]">
                  {content.contact.submittedNotice}
                </p>
              )}
            </form>
          </div>
        </article>
      )}
    </div>
  );
}
