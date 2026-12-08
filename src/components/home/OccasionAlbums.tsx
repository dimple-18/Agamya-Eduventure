"use client";

import Image from "next/image";
import { Images } from "lucide-react";

import { canOptimizeImage } from "@/lib/content/gallery-occasions";
import type { GalleryImage } from "@/lib/content/types";

import PhotoLightbox from "./PhotoLightbox";

export type OccasionAlbum = {
  key: string;
  title: string;
  year: string;
  images: GalleryImage[];
};

function photoCountLabel(count: number) {
  return `${count} ${count === 1 ? "Photo" : "Photos"}`;
}

export function OccasionAlbumCard({
  album,
  listView = false,
  onOpen,
}: {
  album: OccasionAlbum;
  listView?: boolean;
  onOpen: () => void;
}) {
  const cover = album.images[0];
  const extraCount = album.images.length - 1;
  const ariaLabel = `Open ${album.title}${album.year ? ` ${album.year}` : ""} album, ${photoCountLabel(album.images.length)}`;

  const extraBadge =
    extraCount > 0 ? (
      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#0f1a28]/70 px-2.5 py-1 text-[12px] font-semibold text-white backdrop-blur-sm">
        <Images className="h-3.5 w-3.5" strokeWidth={2.2} />+{extraCount}
      </span>
    ) : null;

  if (listView) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={ariaLabel}
        className="group flex w-full overflow-hidden rounded-[18px] border border-[#ebe5db] bg-white text-left shadow-[0_6px_22px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b6b66] focus-visible:ring-offset-2"
      >
        <div className="relative h-[150px] w-[220px] shrink-0 overflow-hidden bg-[#eef1ee]">
          <Image
            src={cover.url}
            alt={cover.alt ?? album.title}
            fill
            unoptimized={!canOptimizeImage(cover.url)}
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="220px"
          />
          {extraBadge}
        </div>
        <div className="flex flex-1 flex-col justify-center gap-1.5 p-4">
          <h3 className="text-[18px] font-bold leading-tight text-[#1b4d3e]">{album.title}</h3>
          <div className="flex items-center gap-3 text-[14px] font-medium text-[#6b7c8f]">
            {album.year ? <span>{album.year}</span> : null}
            <span className="inline-flex items-center gap-1 font-semibold text-[#1b6b66]">
              <Images className="h-4 w-4" strokeWidth={2.1} />
              {photoCountLabel(album.images.length)}
            </span>
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={ariaLabel}
      className="group block w-full overflow-hidden rounded-[20px] border border-[#ebe5db] bg-white text-left shadow-[0_6px_22px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(15,23,42,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b6b66] focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#eef1ee]">
        <Image
          src={cover.url}
          alt={cover.alt ?? album.title}
          fill
          unoptimized={!canOptimizeImage(cover.url)}
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a28]/30 via-transparent to-transparent" />
        {extraBadge}
      </div>
      <div className="p-4">
        <h3 className="text-[18px] font-bold leading-tight text-[#1b4d3e] sm:text-[17px]">
          {album.title}
        </h3>
        <div className="mt-1.5 flex items-center justify-between gap-3 text-[14px] sm:text-[13px]">
          <span className="font-medium text-[#6b7c8f]">{album.year}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#1b6b66]">
            <Images className="h-4 w-4" strokeWidth={2.1} />
            {photoCountLabel(album.images.length)}
          </span>
        </div>
      </div>
    </button>
  );
}

export function OccasionsEmptyState() {
  return (
    <div className="mt-6 flex flex-col items-center rounded-[20px] border border-[#ebe5db] bg-white px-6 py-12 text-center shadow-[0_6px_20px_rgba(15,23,42,0.05)] sm:py-14">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#e8f4f3] text-[#1b6b66]">
        <Images className="h-5 w-5" strokeWidth={2} />
      </span>
      <h3 className="mt-4 text-[20px] font-bold tracking-[-0.01em] text-[#1b4d3e]">
        Institute Occasions
      </h3>
      <p className="mt-2 max-w-sm text-[15px] leading-[1.6] text-[#5f6f82]">
        Images from this section will appear here shortly.
      </p>
    </div>
  );
}

export function OccasionAlbumViewer({
  album,
  onClose,
}: {
  album: OccasionAlbum;
  onClose: () => void;
}) {
  return (
    <PhotoLightbox
      title={album.title}
      subtitle={album.year}
      images={album.images}
      closeLabel="Close album"
      onClose={onClose}
    />
  );
}
