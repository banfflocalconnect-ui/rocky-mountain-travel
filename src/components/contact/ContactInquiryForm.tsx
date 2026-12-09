"use client";

import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Info, Mail, Send, WifiOff } from "lucide-react";
import type { SiteContent } from "@/content/types";

interface ContactInquiryFormProps {
  content: SiteContent;
}

const VALID_TOPICS = new Set(["winter", "summer", "convenience", "private", "general"]);

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getOnlineSnapshot() {
  return navigator.onLine;
}

function getServerOnlineSnapshot() {
  return true;
}

export function ContactInquiryForm({ content }: ContactInquiryFormProps) {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");
  const { contact, brand } = content;
  const { form, directCard } = contact;
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    getOnlineSnapshot,
    getServerOnlineSnapshot
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [secondaryContact, setSecondaryContact] = useState("");
  const defaultTopic = topicParam && VALID_TOPICS.has(topicParam) ? topicParam : "general";
  const [selectedServiceType, setSelectedServiceType] = useState<string | null>(null);
  const serviceType = selectedServiceType ?? defaultTopic;
  const [travelWindow, setTravelWindow] = useState("");
  const [groupType, setGroupType] = useState("individual");
  const [groupSize, setGroupSize] = useState("");
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [generatedMailto, setGeneratedMailto] = useState<string | null>(null);
  const [generatedBody, setGeneratedBody] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);

  const toggleDestination = (dest: string) => {
    setSelectedDestinations((prev) =>
      prev.includes(dest) ? prev.filter((item) => item !== dest) : [...prev, dest]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const handleCopyBody = async () => {
    if (!generatedBody) return;
    try {
      await navigator.clipboard.writeText(generatedBody);
      setCopiedBody(true);
      setTimeout(() => setCopiedBody(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(form.validationError);
      return;
    }

    const serviceLabel =
      form.fields.serviceType.options.find((opt) => opt.value === serviceType)?.label ?? serviceType;
    const groupLabel =
      form.fields.groupType.options.find((opt) => opt.value === groupType)?.label ?? groupType;

    const isZh = content.locale === "zh";
    const subject = isZh
      ? `[畅游落基咨询] ${serviceLabel} - ${name.trim()}`
      : `[Rocky Mountain Travel Inquiry] ${serviceLabel} - ${name.trim()}`;

    const lines = isZh
      ? [
          `您好，班夫门户之畅游落基团队：`,
          ``,
          `以下是我通过网站填写的出行咨询信息：`,
          `- 称呼：${name.trim()}`,
          `- 联系邮箱：${email.trim()}`,
          `- 其他联系方式：${secondaryContact.trim() || "未填写"}`,
          `- 咨询服务方向：${serviceLabel}`,
          `- 预计出行时间：${travelWindow.trim() || "未确定"}`,
          `- 出行类型：${groupLabel}`,
          `- 预计人数：${groupSize.trim() || "未填写"}`,
          `- 关注区域：${selectedDestinations.length > 0 ? selectedDestinations.join("、") : "未指定"}`,
          ``,
          `具体需求说明：`,
          message.trim(),
        ]
      : [
          `Hello Rocky Mountain Travel (Banff Local Connect) team,`,
          ``,
          `Here are my trip inquiry details:`,
          `- Name: ${name.trim()}`,
          `- Email: ${email.trim()}`,
          `- Secondary Contact: ${secondaryContact.trim() || "Not provided"}`,
          `- Service Interest: ${serviceLabel}`,
          `- Estimated Travel Dates: ${travelWindow.trim() || "Flexible / TBD"}`,
          `- Group Type: ${groupLabel}`,
          `- Estimated Group Size: ${groupSize.trim() || "Not provided"}`,
          `- Destinations: ${selectedDestinations.length > 0 ? selectedDestinations.join(", ") : "Not specified"}`,
          ``,
          `Details & Questions:`,
          message.trim(),
        ];

    const bodyText = lines.join("\n");
    const mailtoHref = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    if (!isOnline) {
      setGeneratedBody(bodyText);
      setGeneratedMailto(null);
      setError(
        isZh
          ? `当前设备处于离线状态，无法打开外发邮件并送达 ${brand.email}。请不要误以为已提交成功——请恢复网络连接后再点击发送，或先复制下方已整理好的咨询内容暂存。`
          : `You are currently offline, so your inquiry cannot be sent to ${brand.email} yet. Please reconnect before sending, or copy your drafted details below to save them locally.`
      );
      return;
    }

    setGeneratedBody(bodyText);
    setGeneratedMailto(mailtoHref);
    window.location.href = mailtoHref;
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Direct contact card */}
      <aside className="space-y-6 lg:col-span-4">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-neutral-900">{directCard.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{directCard.description}</p>

          <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--muted)] p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
              {directCard.emailLabel}
            </p>
            <a
              href={`mailto:${brand.email}`}
              className="mt-1.5 flex items-center gap-2 break-all text-sm font-semibold text-[var(--pine)] hover:underline"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{brand.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{directCard.copiedEmail}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{directCard.copyEmail}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
              {directCard.regionLabel}
            </p>
            <p className="mt-1.5 text-sm font-medium text-neutral-800">{directCard.regionValue}</p>
          </div>

          <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
            <h3 className="text-sm font-semibold text-neutral-900">{directCard.expectationsTitle}</h3>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-neutral-600">
              {directCard.expectations.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pine)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      {/* Right: Structured inquiry form */}
      <div className="lg:col-span-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold text-neutral-900">{form.title}</h2>
          <p className="mt-1 text-sm text-neutral-600">{form.subtitle}</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            {!isOnline && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950"
              >
                <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  {content.locale === "zh"
                    ? `当前处于离线状态：咨询表单无法在离线时发送邮件，请恢复网络后再联系 ${brand.email}。`
                    : `Offline mode: email inquiries require an internet connection. Please reconnect before sending to ${brand.email}.`}
                </span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-800">
                  {form.fields.name.label}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={form.fields.name.placeholder}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-[var(--pine)] focus:ring-2 focus:ring-[var(--pine)]/15"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-800">
                  {form.fields.email.label}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={form.fields.email.placeholder}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-[var(--pine)] focus:ring-2 focus:ring-[var(--pine)]/15"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-service" className="block text-sm font-medium text-neutral-800">
                  {form.fields.serviceType.label}
                </label>
                <select
                  id="contact-service"
                  value={serviceType}
                  onChange={(e) => setSelectedServiceType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-[var(--pine)] focus:ring-2 focus:ring-[var(--pine)]/15"
                >
                  {form.fields.serviceType.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-secondary" className="block text-sm font-medium text-neutral-800">
                  {form.fields.secondaryContact.label}
                </label>
                <input
                  id="contact-secondary"
                  type="text"
                  value={secondaryContact}
                  onChange={(e) => setSecondaryContact(e.target.value)}
                  placeholder={form.fields.secondaryContact.placeholder}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-[var(--pine)] focus:ring-2 focus:ring-[var(--pine)]/15"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="contact-window" className="block text-sm font-medium text-neutral-800">
                  {form.fields.travelWindow.label}
                </label>
                <input
                  id="contact-window"
                  type="text"
                  value={travelWindow}
                  onChange={(e) => setTravelWindow(e.target.value)}
                  placeholder={form.fields.travelWindow.placeholder}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-[var(--pine)] focus:ring-2 focus:ring-[var(--pine)]/15"
                />
              </div>

              <div>
                <label htmlFor="contact-group-type" className="block text-sm font-medium text-neutral-800">
                  {form.fields.groupType.label}
                </label>
                <select
                  id="contact-group-type"
                  value={groupType}
                  onChange={(e) => setGroupType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-[var(--pine)] focus:ring-2 focus:ring-[var(--pine)]/15"
                >
                  {form.fields.groupType.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-group-size" className="block text-sm font-medium text-neutral-800">
                  {form.fields.groupSize.label}
                </label>
                <input
                  id="contact-group-size"
                  type="text"
                  value={groupSize}
                  onChange={(e) => setGroupSize(e.target.value)}
                  placeholder={form.fields.groupSize.placeholder}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-[var(--pine)] focus:ring-2 focus:ring-[var(--pine)]/15"
                />
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-neutral-800">
                {form.fields.destinations.label}
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {form.fields.destinations.options.map((dest) => {
                  const active = selectedDestinations.includes(dest);
                  return (
                    <button
                      key={dest}
                      type="button"
                      onClick={() => toggleDestination(dest)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
                        active
                          ? "border-[var(--pine)] bg-[#e9f2ee] text-[var(--pine)]"
                          : "border-[var(--border-subtle)] bg-white text-neutral-700 hover:bg-neutral-50"
                      }`}
                    >
                      {dest}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-800">
                {form.fields.message.label}
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={form.fields.message.placeholder}
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-[var(--pine)] focus:ring-2 focus:ring-[var(--pine)]/15"
              />
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-900">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold">{form.noticeTitle}</p>
                  <p className="mt-0.5 text-amber-800">{form.noticeText}</p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isOnline}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--pine)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--pine-light)] disabled:cursor-not-allowed disabled:bg-neutral-400 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>
                {isOnline
                  ? form.submitButton
                  : content.locale === "zh"
                    ? "离线状态（请恢复网络后发送）"
                    : "Offline (Reconnect to Send)"}
              </span>
            </button>
          </form>

          {!generatedMailto && generatedBody && !isOnline && (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <p className="text-sm font-semibold text-amber-950">
                {content.locale === "zh"
                  ? "暂存草稿（尚未发送，需联网后联系）"
                  : "Saved Draft (Not Sent — Reconnect to Send)"}
              </p>
              <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-white p-4 font-sans text-xs leading-relaxed text-neutral-700">
                {generatedBody}
              </pre>
              <button
                type="button"
                onClick={handleCopyBody}
                className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50"
              >
                {copiedBody ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" />
                    <span>{form.generatedPanel.copiedBody}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{form.generatedPanel.copyBody}</span>
                  </>
                )}
              </button>
            </div>
          )}

          {generatedMailto && (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
              <h3 className="text-base font-semibold text-[var(--pine)]">
                {form.generatedPanel.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-700">{form.generatedPanel.description}</p>

              <pre className="mt-4 max-h-60 overflow-auto whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-white p-4 font-sans text-xs leading-relaxed text-neutral-700">
                {generatedBody}
              </pre>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={generatedMailto}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--pine)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--pine-light)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{form.generatedPanel.openMailto}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyBody}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50"
                >
                  {copiedBody ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" />
                      <span>{form.generatedPanel.copiedBody}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{form.generatedPanel.copyBody}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
