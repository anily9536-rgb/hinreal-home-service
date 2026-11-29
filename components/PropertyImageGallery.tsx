
"use client";

import { useState } from "react";

type Props = {
  images?: string[] | null;
  title?: string | null;
  height?: number;
  priority?: boolean;
};

export default function PropertyImageGallery({
  images,
  title = "Property",
  height = 220,
  priority = false,
}: Props) {
  const photos = (images || []).filter(
    (photo) => typeof photo === "string" && photo.trim()
  );

  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  if (!photos.length) {
    return (
      <div
        style={{
          height,
          background: "#EAF1EB",
          display: "grid",
          placeItems: "center",
          borderRadius: 10,
        }}
      >
        No Property Image
      </div>
    );
  }

  const previous = () =>
    setActive((i) => (i - 1 + photos.length) % photos.length);

  const next = () =>
    setActive((i) => (i + 1) % photos.length);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setActive(0);
          setOpen(true);
        }}
        style={{
          position: "relative",
          display: "block",
          width: "100%",
          height,
          padding: 0,
          border: 0,
          borderRadius: 10,
          overflow: "hidden",
          cursor: "zoom-in",
        }}
      >
        <img
          src={photos[0]}
          alt={title || "Property"}
          width={1200}
          height={800}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        <span
          style={{
            position: "absolute",
            bottom: 9,
            right: 9,
            background: "#10264A",
            color: "white",
            padding: "7px 11px",
            borderRadius: 20,
            fontWeight: 700,
          }}
        >
          View Photos ({photos.length})
        </span>
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(0,0,0,0.94)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 12,
          }}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            style={{
              position: "absolute",
              top: 15,
              right: 18,
              fontSize: 28,
              padding: "5px 14px",
              cursor: "pointer",
            }}
          >
            ×
          </button>

          <p style={{ color: "white" }}>
            {title} — {active + 1} / {photos.length}
          </p>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              width: "100%",
              justifyContent: "center",
            }}
          >
            {photos.length > 1 && (
              <button type="button" onClick={previous}>
                ‹
              </button>
            )}

            <img
              src={photos[active]}
              alt={`${title} photo ${active + 1}`}
              width={1400}
              height={1000}
              decoding="async"
              style={{
                width: "100%",
                maxWidth: "1400px",
                height: "78vh",
                objectFit: "contain",
              }}
            />

            {photos.length > 1 && (
              <button type="button" onClick={next}>
                ›
              </button>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "flex",
              gap: 8,
              overflowX: "auto",
              maxWidth: "100%",
              padding: 12,
            }}
          >
            {photos.map((photo, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setActive(index)}
                style={{
                  padding: 2,
                  border:
                    active === index
                      ? "3px solid #C9A34A"
                      : "1px solid white",
                  background: "transparent",
                }}
              >
                <img
                  src={photo}
                  alt={`Photo ${index + 1}`}
                  width={65}
                  height={55}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: 65,
                    height: 55,
                    objectFit: "cover",
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
