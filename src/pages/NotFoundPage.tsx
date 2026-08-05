import { Link } from 'react-router-dom'
import { AlertCircle, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <EmptyState
        icon={<AlertCircle className="h-10 w-10 text-slate-500" />}
        title="404 - Page Not Found"
        description="The page you're looking for doesn't exist or has been moved."
        action={
          <Link to="/">
            <Button leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back to Home
            </Button>
          </Link>
        }
      />
    </div>
  )
}
