import { useState } from 'react';

interface EstateImageProps {
  src: string;
  alt: string;
  className?: string;
  variant?: 'card' | 'background';
}

export function EstateImage({
  src,
  alt,
  className = '',
  variant = 'card',
}: EstateImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (variant === 'background') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`bg-deep-forest-green ${className}`}
        />
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center estate-card-surface p-gutter-lg text-center ${className}`}
      >
        <span className="w-3 h-3 rotate-45 bg-muted-gold/70 mb-gutter-sm shrink-0" aria-hidden="true" />
        <span className="font-headline text-title-md text-warm-ivory/90 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
