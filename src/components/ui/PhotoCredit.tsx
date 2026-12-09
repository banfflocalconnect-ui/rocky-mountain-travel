import { ROCKIES_PHOTOS, type PhotoId } from "@/lib/photos";

export function PhotoCredit({
  photoId,
  className = "",
  tone = "dark",
}: {
  photoId: PhotoId;
  className?: string;
  tone?: "dark" | "light";
}) {
  const photo = ROCKIES_PHOTOS[photoId];

  return (
    <span
      className={`inline-flex max-w-full flex-wrap items-center gap-x-1.5 text-[11px] leading-4 ${
        tone === "dark" ? "rounded-lg px-2.5 py-1 text-white" : "text-neutral-600"
      } ${className}`}
      style={
        tone === "dark"
          ? { backgroundColor: "rgba(5, 17, 12, 0.82)", color: "#fff" }
          : undefined
      }
    >
      <a
        href={photo.sourceUrl}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-2"
      >
        Photo: {photo.artist} / Wikimedia Commons (resized)
      </a>
      <span aria-hidden="true">·</span>
      <a
        href={photo.licenseUrl}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-2"
      >
        {photo.license}
      </a>
    </span>
  );
}
