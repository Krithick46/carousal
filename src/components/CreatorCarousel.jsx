import { useState, useCallback } from 'react'
import './CreatorCarousel.css'

const creators = [
  {
    id: 1,
    title: 'Web designer',
    description: 'Specializes in creating layouts, interfaces and visuals for websites',
    rating: 4,
    gradient: 'linear-gradient(160deg, #0d2b1a 0%, #1a0d33 35%, #2d1a4a 60%, #0a2d1a 100%)',
    accent: '#00ff88',
    decorColor: '#00ffaa',
    decorShape: 'circle',
    avatar: '🎨',
  },
  {
    id: 2,
    title: 'UI/UX designer',
    description: 'Focuses on the user interface (look) and user experience (feel)',
    rating: 5,
    gradient: 'linear-gradient(160deg, #2d0a1a 0%, #3d1a00 40%, #6b2200 70%, #1a0a33 100%)',
    accent: '#ff8844',
    decorColor: '#ff6622',
    decorShape: 'ring',
    avatar: '✏️',
  },
  {
    id: 3,
    title: 'Graphic design',
    description: 'Design is a formal response to a strategic question',
    rating: 5,
    gradient: 'linear-gradient(160deg, #050518 0%, #0f0f3d 30%, #1a1060 60%, #0a0528 100%)',
    accent: '#8888ff',
    decorColor: '#6666ee',
    decorShape: 'dots',
    avatar: '🖥️',
  },
  {
    id: 4,
    title: 'Content Creator',
    description: 'Content creator will create engaging content for the creator',
    rating: 4,
    gradient: 'linear-gradient(160deg, #050a28 0%, #0a1a4a 35%, #0d2255 60%, #050a28 100%)',
    accent: '#00ccff',
    decorColor: '#0099dd',
    decorShape: 'hexagon',
    avatar: '📝',
  },
  {
    id: 5,
    title: 'Video editor',
    description: 'Video editor will bring the best movement and the visuals',
    rating: 4,
    gradient: 'linear-gradient(160deg, #150520 0%, #2a0a3d 40%, #3d1055 70%, #150520 100%)',
    accent: '#ffcc00',
    decorColor: '#ffaa00',
    decorShape: 'triangle',
    avatar: '🎬',
  },
  {
    id: 6,
    title: 'Photographer',
    description: 'Captures stunning visuals and moments that tell your story',
    rating: 5,
    gradient: 'linear-gradient(160deg, #1a0505 0%, #3d0a10 40%, #5e1018 70%, #1a0505 100%)',
    accent: '#ff4488',
    decorColor: '#dd2266',
    decorShape: 'circle',
    avatar: '📷',
  },
  {
    id: 7,
    title: 'Motion designer',
    description: 'Creates dynamic animations and motion graphics that captivate',
    rating: 4,
    gradient: 'linear-gradient(160deg, #001a1a 0%, #003333 40%, #004444 70%, #001a1a 100%)',
    accent: '#00ffdd',
    decorColor: '#00ddbb',
    decorShape: 'ring',
    avatar: '🎭',
  },
]

function StarRating({ count }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= count ? 'star filled' : 'star'}>
          ★
        </span>
      ))}
    </div>
  )
}

function DecorElement({ shape, color }) {
  if (shape === 'dots') {
    return (
      <div className="decor-dots">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="decor-dot" style={{ background: color, animationDelay: `${i * 0.3}s` }} />
        ))}
      </div>
    )
  }
  if (shape === 'ring') {
    return <div className="decor-ring" style={{ borderColor: color }} />
  }
  if (shape === 'hexagon') {
    return (
      <div className="decor-hexagon-wrap">
        <div className="decor-hexagon" style={{ background: color }}>
          <span>AI</span>
        </div>
      </div>
    )
  }
  if (shape === 'triangle') {
    return (
      <div className="decor-triangles">
        <div className="decor-tri" style={{ background: color, opacity: 0.7 }} />
        <div className="decor-tri sm" style={{ background: color, opacity: 0.4 }} />
      </div>
    )
  }
  return <div className="decor-circle" style={{ background: color }} />
}

function CreatorCard({ creator, offset, onClick }) {
  const absOffset = Math.abs(offset)
  const isActive = offset === 0
  const isVisible = absOffset <= 2

  if (!isVisible) return null

  const getTransform = () => {
    const dir = offset < 0 ? -1 : 1
    switch (absOffset) {
      case 0:
        return 'translateX(0) scale(1) rotateY(0deg)'
      case 1:
        return `translateX(${dir * 62}%) scale(0.78) rotateY(${-dir * 42}deg)`
      case 2:
        return `translateX(${dir * 108}%) scale(0.6) rotateY(${-dir * 58}deg)`
      default:
        return `translateX(${dir * 160}%) scale(0.4) rotateY(${-dir * 70}deg)`
    }
  }

  const zIndexMap = { 0: 10, 1: 7, 2: 4 }

  return (
    <div
      className={`creator-card ${isActive ? 'active' : ''} offset-${offset}`}
      style={{
        transform: getTransform(),
        zIndex: zIndexMap[absOffset] ?? 1,
        opacity: absOffset === 2 ? 0.85 : 1,
        filter: absOffset > 0 ? `brightness(${absOffset === 1 ? 0.85 : 0.7})` : 'none',
        cursor: !isActive ? 'pointer' : 'default',
      }}
      onClick={() => !isActive && onClick(offset)}
    >
      <div className="card-inner" style={{ background: creator.gradient }}>
        {/* Decorative floating elements top area */}
        <div className="card-decor-top">
          <DecorElement shape={creator.decorShape} color={creator.decorColor} />
        </div>

        {/* Star rating for active card */}
        {isActive && (
          <div className="card-rating">
            <StarRating count={creator.rating} />
          </div>
        )}

        {/* Avatar illustration area */}
        <div className="card-avatar-area">
          <div className="avatar-glow" style={{ background: `radial-gradient(circle, ${creator.accent}22 0%, transparent 70%)` }} />
          <div className="avatar-emoji" style={{ textShadow: `0 0 30px ${creator.accent}` }}>
            {creator.avatar}
          </div>
        </div>

        {/* Content overlay at bottom */}
        <div className="card-content">
          <h3 className="card-title">{creator.title}</h3>
          <p className="card-desc">{creator.description}</p>
        </div>

        {/* Subtle light streak */}
        <div className="card-light-streak" style={{ background: `linear-gradient(135deg, ${creator.accent}15, transparent 60%)` }} />
      </div>

      {/* Drop shadow ellipse under active card */}
      {isActive && <div className="card-shadow-ellipse" />}
    </div>
  )
}

export default function CreatorCarousel() {
  const [activeIndex, setActiveIndex] = useState(2)
  const [isAnimating, setIsAnimating] = useState(false)

  const navigate = useCallback((dir) => {
    if (isAnimating) return
    setIsAnimating(true)
    setActiveIndex((prev) => {
      const next = prev + dir
      if (next < 0) return creators.length - 1
      if (next >= creators.length) return 0
      return next
    })
    setTimeout(() => setIsAnimating(false), 500)
  }, [isAnimating])

  const handleCardClick = useCallback((offset) => {
    navigate(offset)
  }, [navigate])

  const dotCount = creators.length

  return (
    <section className="carousel-section">
      {/* Header */}
      <div className="section-header">
        <h2 className="section-title">Explore millions of creators</h2>
        <p className="section-subtitle">
          Whether you&apos;re looking for a best creator here you can explore with the creator
        </p>
      </div>

      {/* Carousel stage */}
      <div className="carousel-stage">
        <div className="carousel-track">
          {creators.map((creator, index) => {
            const offset = index - activeIndex
            // Handle wrap-around offsets for circular behavior
            let normalizedOffset = offset
            if (offset > creators.length / 2) normalizedOffset = offset - creators.length
            if (offset < -creators.length / 2) normalizedOffset = offset + creators.length

            return (
              <CreatorCard
                key={creator.id}
                creator={creator}
                offset={normalizedOffset}
                onClick={handleCardClick}
              />
            )
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="carousel-nav">
        <button
          className="nav-btn prev"
          onClick={() => navigate(-1)}
          aria-label="Previous creator"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="nav-dots">
          {Array.from({ length: dotCount }).map((_, i) => (
            <button
              key={i}
              className={`nav-dot ${i === activeIndex ? 'active' : ''}`}
              onClick={() => {
                if (!isAnimating) {
                  setIsAnimating(true)
                  setActiveIndex(i)
                  setTimeout(() => setIsAnimating(false), 500)
                }
              }}
              aria-label={`Go to creator ${i + 1}`}
            />
          ))}
        </div>

        <button
          className="nav-btn next"
          onClick={() => navigate(1)}
          aria-label="Next creator"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </section>
  )
}
