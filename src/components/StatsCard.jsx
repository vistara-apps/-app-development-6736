import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const StatsCard = ({ title, value, icon, trend, variant = 'default' }) => {
  const getVariantStyles = (variant) => {
    switch (variant) {
      case 'danger':
        return 'border-l-danger bg-danger/5'
      case 'success':
        return 'border-l-success bg-success/5'
      case 'warning':
        return 'border-l-warning bg-warning/5'
      default:
        return 'border-l-primary bg-primary/5'
    }
  }

  const getTrendColor = (trend) => {
    if (trend.includes('-')) return 'text-success'
    if (trend.includes('+')) return 'text-danger'
    return 'text-textSecondary'
  }

  return (
    <div className={`card border-l-4 ${getVariantStyles(variant)}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-textSecondary">{title}</h3>
        {icon}
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-textPrimary">{value}</span>
        
        {trend && (
          <div className={`flex items-center text-sm ${getTrendColor(trend)}`}>
            {trend.includes('-') ? (
              <TrendingDown className="h-4 w-4 mr-1" />
            ) : trend.includes('+') ? (
              <TrendingUp className="h-4 w-4 mr-1" />
            ) : null}
            {trend}
          </div>
        )}
      </div>
    </div>
  )
}

export default StatsCard