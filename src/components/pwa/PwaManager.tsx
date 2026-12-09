"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Download, RefreshCw, Share, WifiOff, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

function subscribeOnlineStatus(callback: () => void) {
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

function subscribeNoop() {
  return () => {};
}

function getIosSafariInstallHintSnapshot() {
  const ua = window.navigator.userAgent;
  const isIos = /iPad|iPhone|iPod/.test(ua);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
  return isIos && isSafari && !isStandalone;
}

function getServerFalseSnapshot() {
  return false;
}

export function PwaManager() {
  const pathname = usePathname() || "/zh";
  const isEn = pathname.startsWith("/en");
  const isOnline = useSyncExternalStore(
    subscribeOnlineStatus,
    getOnlineSnapshot,
    getServerOnlineSnapshot
  );
  const showIosHint = useSyncExternalStore(
    subscribeNoop,
    getIosSafariInstallHintSnapshot,
    getServerFalseSnapshot
  );

  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);
  const [installPromptEvent, setInstallPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissedInstall, setDismissedInstall] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPromptEvent(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Register Service Worker and watch for updates.
    let registrationRef: ServiceWorkerRegistration | null = null;
    let refreshing = false;

    const handleControllerChange = () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && registrationRef) {
        registrationRef.update().catch(() => {});
      }
    };

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.addEventListener("controllerchange", handleControllerChange);
      document.addEventListener("visibilitychange", handleVisibilityChange);

      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .then((registration) => {
          registrationRef = registration;

          if (registration.waiting) {
            setWaitingWorker(registration.waiting);
          }

          registration.addEventListener("updatefound", () => {
            const installing = registration.installing;
            if (!installing) return;

            installing.addEventListener("statechange", () => {
              if (
                installing.state === "installed" &&
                navigator.serviceWorker.controller
              ) {
                setWaitingWorker(installing);
              }
            });
          });
        })
        .catch(() => {
          // Registration failure should never break normal website browsing.
        });
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.removeEventListener(
          "controllerchange",
          handleControllerChange
        );
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const handleApplyUpdate = () => {
    if (!waitingWorker) return;
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
  };

  const handleInstallClick = async () => {
    if (!installPromptEvent) return;
    await installPromptEvent.prompt();
    const result = await installPromptEvent.userChoice;
    if (result.outcome === "accepted") {
      setInstallPromptEvent(null);
    }
  };

  return (
    <>
      {/* Offline banner */}
      {!isOnline && (
        <div
          role="status"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950 shadow-lg sm:text-sm"
        >
          <div className="flex items-center gap-2.5">
            <WifiOff className="h-4 w-4 shrink-0 text-amber-700" />
            <span>
              {isEn
                ? "You are offline. Cached pages remain readable; please reconnect before sending inquiries."
                : "当前处于离线状态，已缓存页面仍可浏览；发送咨询邮件请先恢复网络连接。"}
            </span>
          </div>
        </div>
      )}

      {/* New version available banner */}
      {waitingWorker && (
        <div
          role="alert"
          className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-emerald-200 bg-white p-4 shadow-lg"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-neutral-900">
                {isEn ? "New Version Available" : "发现新版本内容"}
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                {isEn
                  ? "Refresh to load the latest Rocky Mountain Travel updates."
                  : "点击更新即可加载最新页面与服务信息。"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleApplyUpdate}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--pine)] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[var(--pine-light)]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{isEn ? "Update" : "立即更新"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Subtle install prompt for supported browsers or iOS Safari guide */}
      {isOnline && !waitingWorker && !dismissedInstall && (installPromptEvent || showIosHint) && (
        <div className="fixed bottom-4 left-4 z-40 max-w-xs rounded-xl border border-[var(--border-subtle)] bg-white/95 p-3.5 shadow-md backdrop-blur">
          <div className="flex items-start justify-between gap-2">
            <div className="text-xs leading-relaxed text-neutral-700">
              <p className="font-semibold text-[var(--pine)]">
                {isEn ? "Install Rocky Travel" : "安装 Rocky Travel 应用"}
              </p>
              {installPromptEvent ? (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[var(--pine)] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[var(--pine-light)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{isEn ? "Add to Device" : "添加到桌面"}</span>
                </button>
              ) : (
                <p className="mt-1 flex items-center gap-1 text-[11px] text-neutral-600">
                  <Share className="h-3.5 w-3.5 shrink-0 text-[var(--pine)]" />
                  <span>
                    {isEn
                      ? "In Safari, tap Share then 'Add to Home Screen'."
                      : "在 Safari 点击“分享”按钮，选择“添加到主屏幕”。"}
                  </span>
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setDismissedInstall(true)}
              aria-label={isEn ? "Dismiss install hint" : "关闭安装提示"}
              className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
