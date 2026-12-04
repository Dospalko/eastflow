'use client';

import { useState, useRef, type FormEvent } from 'react';

interface FormErrors {
  name?: string;
  email?: string;
  process?: string;
}

interface SubmittedAudit {
  refCode: string;
  name: string;
  email: string;
  process: string;
  mailtoHref: string;
}

export function AuditForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [process, setProcess] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedAudit | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const processRef = useRef<HTMLInputElement>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Napíšte svoje meno, aby sme vedeli, koho osloviť.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Zadajte pracovný e-mail so znakom @, napríklad meno@firma.sk.';
    }
    if (!process.trim()) {
      next.process = 'Napíšte názov firmy a proces, ktorý chcete zrýchliť.';
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage(`Skontrolujte označené polia (${Object.keys(nextErrors).length}).`);
      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.process) {
        processRef.current?.focus();
      }
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanProcess = process.trim();
    const refCode = `EF-2026-${String((cleanName.length * 137 + cleanEmail.length * 53) % 9000 + 1000)}`;
    const subject = encodeURIComponent(`Audit procesov (${refCode}) - ${cleanName}`);
    const body = encodeURIComponent(
      `Referencia: ${refCode}\nMeno: ${cleanName}\nE-mail: ${cleanEmail}\nFirma a proces: ${cleanProcess}`
    );

    setSubmitted({
      refCode,
      name: cleanName,
      email: cleanEmail,
      process: cleanProcess,
      mailtoHref: `mailto:ahoj@eastflow.sk?subject=${subject}&body=${body}`,
    });
    setStatusMessage(`Zadanie auditu (${refCode}) je pripravené. Odpovieme do 24 hodín.`);
  }

  async function handleCopySummary() {
    if (!submitted) return;
    const text = `Referencia: ${submitted.refCode}\nMeno: ${submitted.name}\nE-mail: ${submitted.email}\nFirma a proces: ${submitted.process}\nKontakt: ahoj@eastflow.sk`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-lg border-2 border-[#141413] bg-white p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4d4cc] pb-4">
          <span className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[#141413]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#87f700] ring-1 ring-[#141413]" />
            ZADANIE AUDITU PRIPRAVENÉ
          </span>
          <span className="rounded bg-[#eaeae4] px-2.5 py-1 font-mono-code text-xs text-[#141413]">
            {submitted.refCode}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-medium text-[#141413]">
            Ďakujeme, {submitted.name}. Váš podklad je zhrnutý nižšie.
          </h3>
          <p className="text-sm text-[#4f5149] leading-relaxed">
            Pošlite ho priamo nášmu vývojárskemu tímu na{' '}
            <strong className="text-[#141413]">ahoj@eastflow.sk</strong> alebo si skopírujte zhrnutie jedným klikom.
          </p>
        </div>

        <ul className="rounded-md border border-[#d4d4cc] bg-[#f4f4f0] p-4 space-y-2 text-xs sm:text-sm">
          <li>
            <span className="font-mono-code text-[11px] uppercase text-[#585b4e]">E-mail: </span>
            <span className="font-medium text-[#141413]">{submitted.email}</span>
          </li>
          <li>
            <span className="font-mono-code text-[11px] uppercase text-[#585b4e]">Firma a proces: </span>
            <span className="font-medium text-[#141413]">{submitted.process}</span>
          </li>
        </ul>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a href={submitted.mailtoHref} className="btn-lime">
            Odoslať cez e-mail →
          </a>
          <button type="button" onClick={handleCopySummary} className="btn-stone">
            {copied ? 'Skopírované ✓' : 'Kopírovať zhrnutie'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setStatusMessage('');
              setName('');
              setEmail('');
              setProcess('');
            }}
            className="inline-flex items-center min-h-[44px] px-2 font-mono-code text-xs uppercase tracking-wider text-[#585b4e] hover:text-[#141413] hover:underline cursor-pointer"
          >
            Nový dopyt
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="audit-heading"
      className="rounded-lg border border-[#d4d4cc] bg-white p-6 sm:p-8 space-y-5"
    >
      <div>
        <label htmlFor="audit-name" className="block font-mono-code text-xs uppercase tracking-wider text-[#141413] mb-2">
          Vaše meno
        </label>
        <input
          ref={nameRef}
          id="audit-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'audit-name-err' : undefined}
          className="field-input"
        />
        {errors.name && (
          <p id="audit-name-err" className="mt-1.5 text-xs text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="audit-email" className="block font-mono-code text-xs uppercase tracking-wider text-[#141413] mb-2">
          Pracovný e-mail
        </label>
        <input
          ref={emailRef}
          id="audit-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'audit-email-err' : undefined}
          className="field-input"
        />
        {errors.email && (
          <p id="audit-email-err" className="mt-1.5 text-xs text-red-700">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="audit-process" className="block font-mono-code text-xs uppercase tracking-wider text-[#141413] mb-2">
          Firma a proces na zrýchlenie
        </label>
        <input
          ref={processRef}
          id="audit-process"
          name="process"
          type="text"
          autoComplete="organization"
          required
          value={process}
          onChange={(e) => {
            setProcess(e.target.value);
            if (errors.process) setErrors((prev) => ({ ...prev, process: undefined }));
          }}
          aria-invalid={Boolean(errors.process)}
          aria-describedby={errors.process ? 'audit-process-err' : undefined}
          className="field-input"
        />
        {errors.process && (
          <p id="audit-process-err" className="mt-1.5 text-xs text-red-700">
            {errors.process}
          </p>
        )}
      </div>

      <div className="pt-1">
        <button type="submit" className="btn-lime w-full sm:w-auto">
          Objednať audit procesov →
        </button>
      </div>

      <p role="status" className="font-mono-code text-xs text-[#141413] min-h-[18px]">
        {statusMessage}
      </p>
      <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#585b4e]">
        Odpoveď priamo od vývojárov z Košíc do 24 hodín · ahoj@eastflow.sk
      </p>
    </form>
  );
}
