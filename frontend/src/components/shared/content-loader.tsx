import { Skeleton } from '@/components/ui/skeleton'

interface ContentLoaderProps {
  rows?: number
}

export function ContentLoader({ rows = 4 }: ContentLoaderProps) {
  return (
    <div
      role="status"
      aria-label="Loading content"
      className="space-y-4"
    >
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton
          key={index}
          className={`h-4 ${
            index % 2 === 0 ? 'w-full' : 'w-4/5'
          }`}
        />
      ))}
    </div>
  )
}
