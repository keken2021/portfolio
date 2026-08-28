import { useCallback, useEffect, useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const imageModules = import.meta.glob<string>("../assets/gallery/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

function formatAlt(path: string, index: number): string {
  const name = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
  if (/^\d+_/.test(name)) return `Event photo ${index + 1}`;
  return name.replace(/[-_]/g, " ");
}

export function Gallery() {
  const images = useMemo(
    () =>
      Object.entries(imageModules)
        .map(([path, src], index) => ({
          src,
          alt: formatAlt(path, index),
        }))
        .sort((a, b) => a.alt.localeCompare(b.alt)),
    []
  );

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-header">
          <h2 className="gallery-title">Life & Events</h2>
          <p className="gallery-subtitle">
            {/* Placeholder — update with your own description */}
            Snapshots from college, events that shaped my journey
            as a developer.
          </p>
        </div>

        {images.length > 0 ? (
          <div className="gallery-grid">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                className="gallery-item"
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${image.alt}`}
              >
                <img src={image.src} alt={image.alt} className="gallery-image" loading="lazy" />
              </button>
            ))}
          </div>
        ) : (
          <p className="gallery-empty">
            Add photos to <code>src/assets/gallery</code> and they will appear here
            automatically.
          </p>
        )}
      </div>

      {activeIndex !== null && images[activeIndex] && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={closeLightbox}
            aria-label="Close preview"
          >
            <X size={22} />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="gallery-lightbox-nav gallery-lightbox-nav--prev"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                className="gallery-lightbox-nav gallery-lightbox-nav--next"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <img
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            className="gallery-lightbox-image"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
