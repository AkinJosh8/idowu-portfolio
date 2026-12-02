import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ComponentType, } from 'react'
import SectionSkeleton from './SectionSkeleton'

interface LazySectionProps {
  importComponent: () => Promise<{ default: ComponentType }>
  id?: string
}

function LazySection({ importComponent, id }: LazySectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  const LazyComponent = useMemo(
    () => lazy(importComponent),
    [importComponent]
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section || shouldLoad) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }},
      {
        rootMargin: '400px 0px',
      }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [shouldLoad])

  return (
    <div ref={sectionRef} id={id}>
      {shouldLoad ? (
        <Suspense fallback={<SectionSkeleton />}>
          <LazyComponent />
        </Suspense> 
        ) : (
        <SectionSkeleton />
      )}
    </div>
  )
}

export default LazySection