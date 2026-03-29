import React, { useState } from 'react';

type BrandLogoProps = {
  alt?: string;
  className?: string;
  imageClassName?: string;
  fallbackClassName?: string;
  labelClassName?: string;
  label?: string;
};

export const BRAND_LOGO_SRC = '/sm-removebg-preview.png';

export function BrandLogo({
  alt = 'Shishimanu logo',
  className = '',
  imageClassName = 'w-full h-full object-contain scale-[1.18]',
  fallbackClassName = '',
  labelClassName = '',
  label = 'SM'
}: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={className}>
      {!hasError ? (
        <img
          src={BRAND_LOGO_SRC}
          alt={alt}
          className={imageClassName}
          onError={() => setHasError(true)}
        />
      ) : (
        <div className={fallbackClassName}>
          <span className={labelClassName}>{label}</span>
        </div>
      )}
    </div>
  );
}
