import { useState, useEffect } from 'react'

export function useImagePreloader(imageUrls) {
  const [loadedImages, setLoadedImages] = useState(new Set())

  useEffect(() => {
    if (!imageUrls || imageUrls.length === 0) return

    const preloadImage = (url) => {
      return new Promise((resolve) => {
        const img = new Image()
        img.onload = () => resolve(url)
        img.onerror = () => resolve(url)
        img.src = url
      })
    }

    const preloadAll = async () => {
      const loaded = await Promise.all(imageUrls.map(preloadImage))
      setLoadedImages(new Set(loaded))
    }

    preloadAll()
  }, [imageUrls])

  return loadedImages
}
