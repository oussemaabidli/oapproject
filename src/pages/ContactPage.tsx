import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BUDGET_OPTIONS, PROJECT_TYPES } from '../data/studio';
import { ContactFormData, ContactFormErrors } from '../types/studio';
import { hasValidationErrors, validateContactForm } from '../utils/studioLogic';

const INITIAL_FORM: ContactFormData = {
  name: '',
  company: '',
  email: '',
  projectType: '',
  budget: 'To be discussed',
  description: '',
};

export function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] =
    useState<ContactFormData | null>(null);

  const handleChange = (
    field: keyof ContactFormData,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    setErrors(validation);

    if (hasValidationErrors(validation)) {
      return;
    }

    setSubmittedRecord({ ...formData });
    setFormData(INITIAL_FORM);
  };

  const handleNewInquiry = () => {
    setSubmittedRecord(null);
    setErrors({});
  };

  return (
    <div className="bg-[#07080A] text-[#F4F5F7] pt-24 md:pt-32 pb-24">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <header className="space-y-4 pb-10 border-b border-white/10">
          <p className="text-xs font-mono tracking-[0.12em] text-[#60A5FA]">
            CONTACT
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] font-semibold tracking-tight leading-[1.03] max-w-3xl">
            Have an idea? Let’s build it.
          </h1>
          <p className="text-base text-[#9BA1AE] max-w-2xl leading-relaxed">
            Tell us about the product, platform, or custom software you are
            planning. Include as much context as you like around goals, scope,
            and timing.
          </p>
        </header>

        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-white/15 bg-[#0E1014] p-8 md:p-10 space-y-6"
              >
                <div className="flex items-center gap-3 text-[#60A5FA]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-semibold text-[#F4F5F7]">
                    Inquiry summary prepared
                  </h2>
                </div>
                <p className="text-sm text-[#9BA1AE] leading-relaxed">
                  Thank you, {submittedRecord.name}. Your project brief has been
                  validated and captured locally in this preview. Connect a real
                  studio email service or backend route to transmit inquiries in
                  production.
                </p>

                <dl className="divide-y divide-white/10 border-t border-b border-white/10 text-sm">
                  <div className="py-3 grid grid-cols-3 gap-4">
                    <dt className="text-[#6B7280]">Name</dt>
                    <dd className="col-span-2 text-[#F4F5F7]">{submittedRecord.name}</dd>
                  </div>
                  {submittedRecord.company && (
                    <div className="py-3 grid grid-cols-3 gap-4">
                      <dt className="text-[#6B7280]">Company</dt>
                      <dd className="col-span-2 text-[#F4F5F7]">{submittedRecord.company}</dd>
                    </div>
                  )}
                  <div className="py-3 grid grid-cols-3 gap-4">
                    <dt className="text-[#6B7280]">Email</dt>
                    <dd className="col-span-2 text-[#F4F5F7]">{submittedRecord.email}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-4">
                    <dt className="text-[#6B7280]">Project type</dt>
                    <dd className="col-span-2 text-[#F4F5F7]">{submittedRecord.projectType}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-4">
                    <dt className="text-[#6B7280]">Budget</dt>
                    <dd className="col-span-2 text-[#F4F5F7]">{submittedRecord.budget}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-4">
                    <dt className="text-[#6B7280]">Description</dt>
                    <dd className="col-span-2 text-[#D1D5DB] leading-relaxed">
                      {submittedRecord.description}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleNewInquiry}
                  className="px-5 py-3 text-sm font-medium bg-[#F4F5F7] text-[#07080A] hover:bg-white transition-colors rounded-sm cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-7"
                aria-label="Project inquiry form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#F4F5F7]"
                    >
                      Name <span className="text-[#60A5FA]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 text-sm bg-[#0E1014] border border-white/15 focus:border-[#3B82F6] text-[#F4F5F7] placeholder:text-[#6B7280] rounded-sm outline-none transition-colors"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="text-xs text-[#FCA5A5]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-medium text-[#F4F5F7]"
                    >
                      Company <span className="text-[#6B7280] font-normal">(optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="Company or organization"
                      className="w-full px-4 py-3 text-sm bg-[#0E1014] border border-white/15 focus:border-[#3B82F6] text-[#F4F5F7] placeholder:text-[#6B7280] rounded-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#F4F5F7]"
                  >
                    Email <span className="text-[#60A5FA]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 text-sm bg-[#0E1014] border border-white/15 focus:border-[#3B82F6] text-[#F4F5F7] placeholder:text-[#6B7280] rounded-sm outline-none transition-colors"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="text-xs text-[#FCA5A5]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-project-type"
                      className="block text-sm font-medium text-[#F4F5F7]"
                    >
                      Project type <span className="text-[#60A5FA]">*</span>
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={(e) =>
                        handleChange('projectType', e.target.value)
                      }
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={
                        errors.projectType ? 'contact-project-type-error' : undefined
                      }
                      className="w-full px-4 py-3 text-sm bg-[#0E1014] border border-white/15 focus:border-[#3B82F6] text-[#F4F5F7] rounded-sm outline-none transition-colors"
                    >
                      <option value="">Select a project type</option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p
                        id="contact-project-type-error"
                        className="text-xs text-[#FCA5A5]"
                      >
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-budget"
                      className="block text-sm font-medium text-[#F4F5F7]"
                    >
                      Estimated budget
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#0E1014] border border-white/15 focus:border-[#3B82F6] text-[#F4F5F7] rounded-sm outline-none transition-colors"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-description"
                    className="block text-sm font-medium text-[#F4F5F7]"
                  >
                    Project description <span className="text-[#60A5FA]">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={(e) =>
                      handleChange('description', e.target.value)
                    }
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? 'contact-description-error' : undefined
                    }
                    placeholder="Outline your goals, core features, target users, and ideal timeline."
                    className="w-full px-4 py-3 text-sm bg-[#0E1014] border border-white/15 focus:border-[#3B82F6] text-[#F4F5F7] placeholder:text-[#6B7280] rounded-sm outline-none transition-colors resize-y"
                  />
                  {errors.description && (
                    <p
                      id="contact-description-error"
                      className="text-xs text-[#FCA5A5]"
                    >
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#F4F5F7] text-[#07080A] hover:bg-white transition-colors rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Submit Project Inquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="text-xs text-[#6B7280]">
                    Fields marked with * are required.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Placeholder Contact Information — explicitly labeled, never fabricated */}
          <aside className="lg:col-span-5 space-y-10 lg:pl-8 lg:border-l lg:border-white/10">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#F4F5F7]">
                Studio Contact Details
              </h2>
              <p className="text-sm text-[#9BA1AE] leading-relaxed">
                Placeholder fields are displayed below until official OAP
                Project contact channels are supplied.
              </p>
            </div>

            <dl className="space-y-7 text-sm">
              <div className="pt-5 border-t border-white/10 space-y-1">
                <dt className="text-xs font-mono text-[#6B7280]">Email</dt>
                <dd className="text-[#D1D5DB]">
                  [Placeholder — official studio email to be provided]
                </dd>
              </div>
              <div className="pt-5 border-t border-white/10 space-y-1">
                <dt className="text-xs font-mono text-[#6B7280]">Phone</dt>
                <dd className="text-[#D1D5DB]">
                  [Placeholder — official phone number to be provided]
                </dd>
              </div>
              <div className="pt-5 border-t border-white/10 space-y-1">
                <dt className="text-xs font-mono text-[#6B7280]">Social Channels</dt>
                <dd className="text-[#D1D5DB]">
                  [Placeholder — verified social links to be added]
                </dd>
              </div>
              <div className="pt-5 border-t border-white/10 space-y-1">
                <dt className="text-xs font-mono text-[#6B7280]">Inquiry Delivery</dt>
                <dd className="text-[#9BA1AE] leading-relaxed">
                  Form submissions validate client-side and display a prepared
                  summary. Connect a live email handler or backend API before
                  accepting production inquiries.
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}
