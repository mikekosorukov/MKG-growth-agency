'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';

type ZoomableFigureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  title?: string;
  zoomSrc?: string;
  zoomWidth?: number;
  zoomHeight?: number;
  priority?: boolean;
};

export default function ZoomableFigure({
  src,
  alt,
  width,
  height,
  caption,
  title,
  zoomSrc,
  zoomWidth,
  zoomHeight,
  priority = false,
}: ZoomableFigureProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const titleId = useId();
  const label = title || caption || alt;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const img = dialogRef.current?.querySelector('img');
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [open]);

  return (
    <figure className="my-[28px]">
      <button
        type="button"
        onClick={() => {
          setLoaded(false);
          setOpen(true);
        }}
        className="block w-full cursor-zoom-in rounded-[5px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8c99eb]"
        aria-label={`Expand image: ${label}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          quality={90}
          sizes="(max-width: 1024px) 100vw, 760px"
          className="h-auto w-full rounded-[5px] border border-solid border-[#3f4367]"
        />
      </button>
      {caption && (
        <figcaption className="mt-[10px] text-center text-[13px] leading-[1.4] text-[#7078B8]">
          {caption}
        </figcaption>
      )}
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
        aria-labelledby={titleId}
        className="m-auto w-[min(1440px,calc(100vw-24px))] max-h-[calc(100vh-24px)] overflow-auto rounded-[8px] border border-[#3f4367] bg-[#1d2241] p-[12px] backdrop:bg-[#050920]/80"
      >
        <div className="mb-[8px] flex items-center justify-between gap-[12px]">
          <p id={titleId} className="text-[13px] leading-[1.4] text-[#a5aee9]">
            {label}
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="shrink-0 rounded-[4px] px-[10px] py-[6px] text-[13px] font-medium text-[#dcdff2] hover:text-white"
          >
            Close
          </button>
        </div>
        {open && (
          <div
            className="relative w-full"
            style={{ aspectRatio: `${zoomWidth ?? width} / ${zoomHeight ?? height}` }}
          >
            {!loaded && (
              <p className="absolute inset-0 flex items-center justify-center text-[14px] text-[#a5aee9]">
                Loading diagram…
              </p>
            )}
            <Image
              src={zoomSrc ?? src}
              alt={alt}
              fill
              quality={90}
              sizes="100vw"
              priority
              onLoad={() => setLoaded(true)}
              className="object-contain"
            />
          </div>
        )}
      </dialog>
    </figure>
  );
}
