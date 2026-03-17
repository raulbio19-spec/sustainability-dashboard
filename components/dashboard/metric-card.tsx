import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon: LucideIcon
  variant?: 'default' | 'green' | 'red' | 'amber'
  subtitle?: string
}

export function MetricCard({ title, value, change, changeLabel, icon: Icon, variant = 'default', subtitle }: MetricCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'green': return 'border-green-200 bg-green-50'
      case 'red': return 'border-red-200 bg-red-50'
      case 'amber': return 'border-amber-200 bg-amber-50'
      default: return 'border-gray-200 bg-white'
    }
  }

  const getIconStyles = () => {
    switch (variant) {
      case 'green': return 'text-green-600 bg-green-100'
      case 'red': return 'text-red-600 bg-red-100'
      case 'amber': return 'text-amber-600 bg-amber-100'
      default: return 'text-blue-600 bg-blue-100'
    }
  }

  const getChangeColor = () => {
    if (!change) return ''
    if (change > 0) return variant === 'red' ? 'text-red-600' : 'text-green-600'
    return variant === 'red' ? 'text-green-600' : 'text-red-600'
  }

  return (
    <Card className={cn('transition-all hover:shadow-md', getVariantStyles())}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <div className={cn('p-2 rounded-lg', getIconStyles())}>
          <Icon className="w-4 h-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        {change !== undefined && (
          <div className="flex items-center mt-2">
            <Badge variant="outline" className={cn('text-xs', getChangeColor())}>
              {change > 0 ? '+' : ''}{change}%
            </Badge>
            {changeLabel && <span className="text-xs text-gray-500 ml-2">{changeLabel}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
