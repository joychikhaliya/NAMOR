import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {ENQUIRY_OPTIONS, WHATSAPP_DISPLAY_NUMBER} from '../data/namorData';

interface ContactFormProps {
  initialEnquiryType?: string;
}

interface FormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
  website: string; // Honeypot field
}

interface SubmissionSuccess {
  referenceId: string;
  receivedAt: string;
  whatsappMessage: string;
  whatsappUrl: string;
  message: string;
}

export default function ContactForm({initialEnquiryType = ''}: ContactFormProps) {
  const loadedAtRef = useRef<number>(Date.now());

  const [values, setValues] = useState<FormValues>({
    name: '',
    company: '',
    email: '',
    phone: '',
    enquiryType: ENQUIRY_OPTIONS.includes(initialEnquiryType as (typeof ENQUIRY_OPTIONS)[number])
      ? initialEnquiryType
      : ENQUIRY_OPTIONS[0],
    message: '',
    website: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [successData, setSuccessData] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (
      initialEnquiryType &&
      ENQUIRY_OPTIONS.includes(initialEnquiryType as (typeof ENQUIRY_OPTIONS)[number])
    ) {
      setValues((prev) => ({...prev, enquiryType: initialEnquiryType}));
    }
  }, [initialEnquiryType]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (values.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (values.company.trim().length < 2) {
      errors.company = 'Please enter your company, studio, or organisation name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(values.email.trim())) {
      errors.email = 'Please enter a valid business email address.';
    }
    const phoneTrimmed = values.phone.trim();
    if (phoneTrimmed.length > 0) {
      const digits = phoneTrimmed.replace(/[^0-9]/g, '');
      if (digits.length < 7 || digits.length > 15) {
        errors.phone = 'Please enter a valid phone number, or leave blank if preferred.';
      }
    }
    if (!values.enquiryType) {
      errors.enquiryType = 'Please choose an enquiry area.';
    }
    if (values.message.trim().length < 15) {
      errors.message = 'Please share at least 15 characters about your project or goals.';
    }
    return errors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const {name, value} = e.target;
    setValues((prev) => ({...prev, [name]: value}));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = {...prev};
        delete next[name];
        return next;
      });
    }
    if (serverError) setServerError('');
  };

  const handleCopyMessage = async () => {
    if (!successData) return;
    try {
      await navigator.clipboard.writeText(successData.whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          enquiryType: values.enquiryType,
          message: values.message.trim(),
          website: values.website,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        receivedAt?: string;
        whatsappMessage?: string;
        whatsappUrl?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok || !data.referenceId || !data.whatsappUrl) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error || 'We could not process your enquiry right now. Please try again.'
        );
        return;
      }

      setSuccessData({
        referenceId: data.referenceId,
        receivedAt: data.receivedAt || new Date().toISOString(),
        whatsappMessage: data.whatsappMessage || '',
        whatsappUrl: data.whatsappUrl,
        message:
          data.message ||
          'Your enquiry is verified and ready to send to our WhatsApp business desk.',
      });
      setFieldErrors({});
      setValues({
        name: '',
        company: '',
        email: '',
        phone: '',
        enquiryType: ENQUIRY_OPTIONS[0],
        message: '',
        website: '',
      });
      loadedAtRef.current = Date.now();
    } catch {
      setServerError(
        `Network error while preparing your enquiry. You can message us directly on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div className="rounded-2xl glass-panel border border-[#004ba8]/45 p-7 sm:p-10 space-y-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#004ba8]/20 border border-[#004ba8]/50 text-[#f5f5f5]">
          <CheckCircle2 className="w-6 h-6 text-[#f5ebd0]" />
        </div>

        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f5f5f5]">
            Ready to Send on WhatsApp.
          </h3>
          <p className="mt-2.5 text-sm sm:text-base text-[#f5f5f5]/80 leading-relaxed">
            {successData.message}
          </p>
        </div>

        <div className="rounded-xl bg-[#1a1a1a]/80 border border-[#f5f5f5]/10 p-5 text-sm space-y-2">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#f5f5f5]/55">Reference ID</span>
            <span className="font-semibold text-[#f5ebd0] tabular-nums">
              {successData.referenceId}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#f5f5f5]/55">WhatsApp Desk</span>
            <span className="text-[#f5f5f5]/90 tabular-nums">{WHATSAPP_DISPLAY_NUMBER}</span>
          </div>
        </div>

        {successData.whatsappMessage && (
          <div className="rounded-xl bg-[#1a1a1a]/90 border border-[#f5f5f5]/10 p-4">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#f5ebd0]/80">
                Prepared WhatsApp Message
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-xs text-[#f5f5f5]/75 hover:text-[#f5f5f5] cursor-pointer py-1 px-2 rounded border border-[#f5f5f5]/15"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#f5ebd0]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-body text-xs sm:text-sm text-[#f5f5f5]/75 leading-relaxed">
              {successData.whatsappMessage}
            </pre>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
          <a
            href={successData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors shadow-[0_12px_30px_rgba(177,1,0,0.35)]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>OPEN WHATSAPP TO SEND</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setSuccessData(null)}
            className="min-h-[48px] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider border border-[#f5f5f5]/20 hover:border-[#b10100] text-[#f5f5f5] rounded-lg transition-colors cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl glass-panel border border-[#f5f5f5]/12 p-6 sm:p-9 lg:p-10 space-y-5 sm:space-y-6"
    >
      {/* Hidden Honeypot Anti-Spam Field */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="ng-website">Website</label>
        <input
          id="ng-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl bg-[#7f011f]/30 border border-[#b10100] p-4 text-sm text-[#f5f5f5]"
        >
          <AlertCircle className="w-5 h-5 text-[#b10100] shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        <div>
          <label
            htmlFor="ng-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#f5f5f5]/75 mb-2"
          >
            Name <span className="text-[#b10100]">*</span>
          </label>
          <input
            id="ng-name"
            name="name"
            type="text"
            required
            value={values.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full min-h-[44px] rounded-lg bg-[#1a1a1a]/90 border border-[#f5f5f5]/15 focus:border-[#b10100] px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-[#f5f5f5]/35 outline-none transition-colors"
          />
          {fieldErrors.name && (
            <p className="mt-1.5 text-xs text-[#f5ebd0]">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="ng-company"
            className="block text-xs font-semibold uppercase tracking-wider text-[#f5f5f5]/75 mb-2"
          >
            Company / Organisation <span className="text-[#b10100]">*</span>
          </label>
          <input
            id="ng-company"
            name="company"
            type="text"
            required
            value={values.company}
            onChange={handleChange}
            placeholder="Studio, publisher, or brand"
            className="w-full min-h-[44px] rounded-lg bg-[#1a1a1a]/90 border border-[#f5f5f5]/15 focus:border-[#b10100] px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-[#f5f5f5]/35 outline-none transition-colors"
          />
          {fieldErrors.company && (
            <p className="mt-1.5 text-xs text-[#f5ebd0]">{fieldErrors.company}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        <div>
          <label
            htmlFor="ng-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#f5f5f5]/75 mb-2"
          >
            Business Email <span className="text-[#b10100]">*</span>
          </label>
          <input
            id="ng-email"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className="w-full min-h-[44px] rounded-lg bg-[#1a1a1a]/90 border border-[#f5f5f5]/15 focus:border-[#b10100] px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-[#f5f5f5]/35 outline-none transition-colors"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-[#f5ebd0]">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="ng-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#f5f5f5]/75 mb-2"
          >
            Phone Number
          </label>
          <input
            id="ng-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="+91 ..."
            className="w-full min-h-[44px] rounded-lg bg-[#1a1a1a]/90 border border-[#f5f5f5]/15 focus:border-[#b10100] px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-[#f5f5f5]/35 outline-none transition-colors"
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-[#f5ebd0]">{fieldErrors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="ng-enquiryType"
          className="block text-xs font-semibold uppercase tracking-wider text-[#f5f5f5]/75 mb-2"
        >
          Enquiry Type <span className="text-[#b10100]">*</span>
        </label>
        <select
          id="ng-enquiryType"
          name="enquiryType"
          required
          value={values.enquiryType}
          onChange={handleChange}
          className="w-full min-h-[44px] rounded-lg bg-[#1a1a1a]/90 border border-[#f5f5f5]/15 focus:border-[#b10100] px-4 py-3 text-sm text-[#f5f5f5] outline-none transition-colors"
        >
          {ENQUIRY_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-[#1a1a1a] text-[#f5f5f5]">
              {opt}
            </option>
          ))}
        </select>
        {fieldErrors.enquiryType && (
          <p className="mt-1.5 text-xs text-[#f5ebd0]">{fieldErrors.enquiryType}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="ng-message"
          className="block text-xs font-semibold uppercase tracking-wider text-[#f5f5f5]/75 mb-2"
        >
          Tell Us About Your Project <span className="text-[#b10100]">*</span>
        </label>
        <textarea
          id="ng-message"
          name="message"
          required
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Share your game, platform, goals, timeline, and how Namor Global can support your ecosystem."
          className="w-full rounded-lg bg-[#1a1a1a]/90 border border-[#f5f5f5]/15 focus:border-[#b10100] px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-[#f5f5f5]/35 outline-none transition-colors resize-y"
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs text-[#f5ebd0]">{fieldErrors.message}</p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#b10100] hover:bg-[#7f011f] disabled:opacity-60 text-[#f5f5f5] text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shadow-[0_12px_30px_rgba(177,1,0,0.35)]"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>PREPARING WHATSAPP...</span>
            </>
          ) : (
            <>
              <MessageCircle className="w-4 h-4" />
              <span>SEND VIA WHATSAPP</span>
            </>
          )}
        </button>

        <p className="text-xs text-[#f5f5f5]/55">
          Enquiries connect to WhatsApp at {WHATSAPP_DISPLAY_NUMBER}
        </p>
      </div>
    </form>
  );
}
