import type { Metadata } from "next";
import { OfflineFallbackClient } from "@/components/pwa/OfflineFallbackClient";

export const metadata: Metadata = {
  title: "离线提示 · Offline | Rocky Mountain Travel",
  description: "当前处于离线状态，请恢复网络连接后继续访问或提交咨询。",
};

export default function OfflinePage() {
  return <OfflineFallbackClient />;
}
