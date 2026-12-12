import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const imageModules = import.meta.glob<string>("../assets/gallery/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

function formatAlt(path: string, index: number): string {
  const name = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
  if (/^\d+_n?$/.test(name) || /^\d+$/.test(name)) return `Event photo ${index + 1}`;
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
        .sort((a, b) => a.src.localeCompare(b.src)),
    []
  );

  const [focusIndex, setFocusIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [maxVisibleOffset, setMaxVisibleOffset] = useState(3);

  useEffect(() => {
    const updateVisibleRange = () => {
      const width = window.innerWidth;
      if (width <= 480) setMaxVisibleOffset(1);
      else if (width <= 768) setMaxVisibleOffset(2);
      else setMaxVisibleOffset(3);
    };

    updateVisibleRange();
    window.addEventListener("resize", updateVisibleRange);
    return () => window.removeEventListener("resize", updateVisibleRange);
  }, []);

  const goPrev = useCallback(() => {
    setFocusIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setFocusIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const lightboxPrev = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length
    );
  }, [images.length]);

  const lightboxNext = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (images.length === 0) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") lightboxPrev();
        if (event.key === "ArrowRight") lightboxNext();
        return;
      }

      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    images.length,
    lightboxIndex,
    closeLightbox,
    lightboxPrev,
    lightboxNext,
    goPrev,
    goNext,
  ]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <section id="gallery" className="section gallery-section" aria-labelledby="gallery-title">
      <div className="container gallery-container">
        <div className="section-head section-head--center">
          <h2 id="gallery-title" className="section-title">Life & Events</h2>
          <p className="section-sub">
            Snapshots from college, events that shaped my journey as a developer.
          </p>
        </div>

        {images.length > 0 ? (
          <>
            <div className="coverflow" aria-roledescription="carousel">
              <div className="coverflow-stage">
                {images.map((image, index) => {
                  let offset = index - focusIndex;
                  const half = Math.floor(images.length / 2);
                  if (offset > half) offset -= images.length;
                  if (offset < -half) offset += images.length;

                  const abs = Math.abs(offset);
                  if (abs > maxVisibleOffset) return null;

                  const isActive = offset === 0;

                  return (
                    <button
                      key={image.src}
                      type="button"
                      className={`coverflow-card${isActive ? " coverflow-card--active" : ""}`}
                      style={
                        {
                          "--offset": offset,
                          "--abs": abs,
                          zIndex: 20 - abs,
                        } as CSSProperties
                      }
                      onClick={() => {
                        if (isActive) setLightboxIndex(index);
                        else setFocusIndex(index);
                      }}
                      aria-label={
                        isActive ? `Open ${image.alt}` : `Focus ${image.alt}`
                      }
                      aria-current={isActive ? "true" : undefined}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="coverflow-image"
                        loading="lazy"
                        draggable={false}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="coverflow-controls">
              <button
                type="button"
                className="coverflow-nav-btn"
                onClick={goPrev}
                aria-label="Previous photo"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="coverflow-count" aria-live="polite">
                {String(focusIndex + 1).padStart(2, "0")}
                <span className="coverflow-count-total">
                  {" / "}
                  {String(images.length).padStart(2, "0")}
                </span>
              </span>
              <button
                type="button"
                className="coverflow-nav-btn"
                onClick={goNext}
                aria-label="Next photo"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="coverflow-dots" aria-hidden="true">
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`coverflow-dot${index === focusIndex ? " coverflow-dot--active" : ""}`}
                  onClick={() => setFocusIndex(index)}
                  tabIndex={-1}
                />
              ))}
            </div>
          </>
        ) : (
          <p className="gallery-empty">
            Add photos to <code>src/assets/gallery</code> and they will appear here
            automatically.
          </p>
        )}
      </div>

      {lightboxIndex !== null && images[lightboxIndex] && (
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
                  lightboxPrev();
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
                  lightboxNext();
                }}
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <img
            src={images[lightboxIndex].src}
            alt={images[lightboxIndex].alt}
            className="gallery-lightbox-image"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
