"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Mountain, RefreshCw, WifiOff } from "lucide-react";

export function OfflineFallbackClient() {
  const [lang, setLang] = useState<"zh" | "en">("zh");

  const copy =
    lang === "zh"
      ? {
          switchLabel: "EN",
          eyebrow: "离线模式 · OFFLINE",
          title: "当前网络连接已断开",
          description:
            "您正在访问 Rocky Mountain Travel（畅游落基）。当前设备处于离线状态，此页面尚未缓存，或需要网络连接以获取最新内容。",
          tipsTitle: "您可以尝试：",
          tips: [
            "检查 Wi-Fi 或移动数据连接后点击下方“重新加载”。",
            "返回已缓存的中文首页或英文首页继续浏览基础信息。",
            "如需提交出行咨询，请在恢复网络后发送邮件至 banfflocalconnect@gmail.com。",
          ],
          retry: "重新加载",
          homeZh: "返回中文首页 (/zh)",
          homeEn: "返回英文首页 (/en)",
          contactNote: "官方咨询邮箱（需联网后发送）：",
        }
      : {
          switchLabel: "中文",
          eyebrow: "OFFLINE MODE",
          title: "You Are Currently Offline",
          description:
            "You are viewing Rocky Mountain Travel by Banff Local Connect. This page is not cached for offline use yet or requires a network connection.",
          tipsTitle: "What you can do:",
          tips: [
            "Check your Wi-Fi or mobile data connection and tap Retry below.",
            "Return to a cached home page (/zh or /en) to browse basic information.",
            "To send a trip inquiry, please reconnect first and email banfflocalconnect@gmail.com.",
          ],
          retry: "Retry Connection",
          homeZh: "Chinese Home (/zh)",
          homeEn: "English Home (/en)",
          contactNote: "Inquiry email (requires connection to send):",
        };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--pine)]">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--pine)] text-white">
              <Mountain className="h-4 w-4" />
            </span>
            <span>Rocky Mountain Travel</span>
          </div>
          <button
            type="button"
            onClick={() => setLang((prev) => (prev === "zh" ? "en" : "zh"))}
            className="rounded-lg border border-[var(--border-subtle)] px-3 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
          >
            {copy.switchLabel}
          </button>
        </div>

        <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
          <WifiOff className="h-6 w-6" />
        </div>

        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--glacier)]">
          {copy.eyebrow}
        </p>
        <h1 className="mt-2 text-2xl font-bold text-neutral-900">{copy.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">{copy.description}</p>

        <div className="mt-6 rounded-xl bg-[var(--muted)] p-4">
          <p className="text-xs font-semibold text-neutral-800">{copy.tipsTitle}</p>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-600">
            {copy.tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pine)]" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--pine)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--pine-light)]"
          >
            <RefreshCw className="h-4 w-4" />
            <span>{copy.retry}</span>
          </button>
          <Link
            href="/zh"
            className="inline-flex items-center rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50"
          >
            {copy.homeZh}
          </Link>
          <Link
            href="/en"
            className="inline-flex items-center rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50"
          >
            {copy.homeEn}
          </Link>
        </div>

        <div className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-xs text-neutral-500">
          <span>{copy.contactNote} </span>
          <span className="inline-flex items-center gap-1 font-medium text-[var(--pine)]">
            <Mail className="h-3.5 w-3.5" />
            banfflocalconnect@gmail.com
          </span>
        </div>
      </div>
    </div>
  );
}
