import { useEffect, useRef, useState } from 'react'
import { designSlides } from '../content/projects'

const placeholderVideo = 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ'
const videoEmbeds = [
  'https://drive.google.com/file/d/1z-ahfDVtJsLC2AHTwnP8XXxOZ-AXOHTl/preview',
  'https://drive.google.com/file/d/1cxjLrXsF3IrDDSjsTNt50zjiIDtBCRtQ/preview',
  'https://drive.google.com/file/d/1D7EY3n3IFwJDJTO1P381C_GjNcO3Ny4f/preview',
  'https://drive.google.com/file/d/1phUV3Gdl1DI01q4ZDaZVA0YZZqQCJuxM/preview',
]
const videoIds = [
  '1z-ahfDVtJsLC2AHTwnP8XXxOZ-AXOHTl',
  '1cxjLrXsF3IrDDSjsTNt50zjiIDtBCRtQ',
  '1D7EY3n3IFwJDJTO1P381C_GjNcO3Ny4f',
  '1phUV3Gdl1DI01q4ZDaZVA0YZZqQCJuxM',
]
const videoSlides = Array.from({ length: videoEmbeds.length }, (_, index) => ({
  slug: `video-placeholder-${index + 1}`,
  videoUrl: videoEmbeds[index] || placeholderVideo,
  thumbnail: videoIds[index]
    ? `https://drive.google.com/thumbnail?id=${videoIds[index]}&sz=w640`
    : 'https://img.youtube.com/vi/aqz-KE-bpKQ/hqdefault.jpg',
}))

function getVideoPreviewUrl(videoUrl) {
  const isMobile = window.matchMedia('(max-width: 600px)').matches
  return `${videoUrl}?autoplay=1${isMobile ? '&controls=0&playsinline=1' : ''}`
}

function WorkCarousel({ title, items, videos = false }) {
  const track = useRef(null)
  const [video, setVideo] = useState(null)
  const [designPreview, setDesignPreview] = useState(null)
  const groups = []
  for (let index = 0; index < items.length; index += 6) groups.push(items.slice(index, index + 6))
  const repeated = [...groups, ...groups]

  useEffect(() => {
    const element = track.current
    if (!element || (!videos && groups.length < 2) || repeated.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    let previous = 0
    const tick = time => {
      if (previous && !element.matches(':hover') && !element.contains(document.activeElement)) {
        element.scrollLeft += Math.min(time - previous, 50) * .08
        const loopPoint = element.scrollWidth / 2
        if (loopPoint > 0 && element.scrollLeft >= loopPoint) element.scrollLeft -= loopPoint
      }
      previous = time
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [groups.length, repeated.length, videos])

  return <section className={`our-works-carousel ${videos ? 'works-video-carousel' : ''}`}>
    <div className="our-works-carousel-heading"><h3>{title}</h3></div>
    <div className="our-works-track" ref={track} tabIndex="0" aria-label={`${title} gallery`}>
      {repeated.map((group, groupIndex) => <div className="our-works-slide" key={`${title}-${groupIndex}`} aria-hidden={groupIndex >= groups.length || undefined}>
        {group.map((item, index) => {
          const duplicate = groupIndex >= groups.length
          const key = `${groupIndex}-${item.slug}-${index}`
          return <button type="button" key={key} tabIndex={duplicate ? -1 : 0} className={`our-works-tile ${videos ? `video-frame video-frame-${index + 1}` : ''}`} aria-label={videos ? `Play placeholder video ${index + 1}` : `Preview ${item.title}`} onClick={() => videos ? setVideo(item) : setDesignPreview(item)}>
            {videos ? <><span className="video-placeholder-poster" aria-hidden="true"/><img className="video-thumbnail" src={item.thumbnail} alt="" loading="lazy" draggable="false" onError={event => { event.currentTarget.style.display = 'none' }}/></> : <img src={item.cover} alt="" loading="lazy" draggable="false"/>}
            {videos && <span className="video-play-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10-6.5z"/></svg></span>}
          </button>
        })}
      </div>)}
    </div>
    {video && <div className="video-modal" role="dialog" aria-modal="true" aria-label="Video preview" onClick={() => setVideo(null)}><button className="video-preview-close" onClick={() => setVideo(null)} aria-label="Close video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button><iframe src={getVideoPreviewUrl(video.videoUrl)} title="Video preview" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>}
    {designPreview && <div className="design-preview-modal" role="dialog" aria-modal="true" aria-label={`${designPreview.title} full design preview`} onClick={() => setDesignPreview(null)}><button type="button" className="design-preview-close" onClick={() => setDesignPreview(null)} aria-label="Close design preview"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button><img src={designPreview.cover} alt={designPreview.title} onClick={event => event.stopPropagation()}/></div>}
  </section>
}

export default function OurWorks() {
  return <section className="our-works-section">
    <div className="our-works-intro"><span className="eyebrow">Our works / Selected archive</span><h2>Creative work in motion.</h2></div>
    <WorkCarousel title="Graphic design" items={designSlides}/>
    <WorkCarousel title="Video projects" items={videoSlides} videos/>
  </section>
}
