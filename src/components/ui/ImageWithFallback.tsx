import { useState } from 'react'
import { FALLBACK_IMAGE } from '@/constants'
import { cn } from '@/utils'

interface ImageWithFallbackProps {
  src?: string
  alt: string
  className?: string
  fallbackSrc?: string
}

export function ImageWithFallback({
  src,
  alt,
  className,
  fallbackSrc = FALLBACK_IMAGE,
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src ?? fallbackSrc)
  const [hasError, setHasError] = useState(false)

  const handleError = () => {
    if (!hasError) {
      setHasError(true)
      setImgSrc(fallbackSrc)
    }
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={handleError}
      loading="lazy"
      className={cn('object-cover', className)}
    />
  )
}
