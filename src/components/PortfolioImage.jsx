import { useCallback, useState } from "react";

function ImageFrame({ src, alt, className }) {
  const [state, setState] = useState("loading");
  const checkComplete = useCallback((image) => {
    if (image?.complete) {
      setState(image.naturalWidth > 0 ? "loaded" : "error");
    }
  }, []);

  return (
    <div className={`portfolio-image ${className}`} data-image-state={state}>
      <img
        ref={checkComplete}
        src={src}
        alt={alt}
        onLoad={() => setState("loaded")}
        onError={() => setState("error")}
      />
      {state === "loading" && (
        <span
          className="portfolio-image-progress"
          role={alt ? "progressbar" : undefined}
          aria-label={alt ? `Loading image: ${alt}` : undefined}
          aria-hidden={alt ? undefined : true}
        />
      )}
    </div>
  );
}

export default function PortfolioImage({ src, alt, className }) {
  return <ImageFrame key={src} src={src} alt={alt} className={className} />;
}
