import { useEffect } from "react";
import { fa } from "../utils/fa";

export default function Lightbox({ images, index, onClose, onChange }) {
  const next = () => onChange((index + 1) % images.length);
  const prev = () => onChange((index - 1 + images.length) % images.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lb-btn lb-close" onClick={onClose} aria-label="بستن">✕</button>
      <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="قبلی">›</button>
      <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="بعدی">‹</button>
      <img
        src={images[index].replace("600/400", "1400/900")}
        alt=""
        onClick={(e) => e.stopPropagation()}
      />
      <span className="lb-count">{fa(index + 1)} / {fa(images.length)}</span>
    </div>
  );
}