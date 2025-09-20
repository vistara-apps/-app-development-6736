import React from 'react'

const AnalyticsChart = ({ data, type }) => {
  const maxValue = Math.max(...data.map(d => d.value))
  const minValue = Math.min(...data.map(d => d.value))
  const range = maxValue - minValue || 1

  const getColor = (type) => {
    switch (type) {
      case 'incidents': return '#ef4444'
      case 'resolutionTime': return '#f59e0b'
      case 'uptime': return '#10b981'
      default: return '#6366f1'
    }
  }

  const formatValue = (value, type) => {
    switch (type) {
      case 'resolutionTime':
        return `${value}m`
      case 'uptime':
        return `${value.toFixed(1)}%`
      default:
        return value.toString()
    }
  }

  return (
    <div className="w-full h-64">
      <svg className="w-full h-full" viewBox="0 0 400 200">
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line
              x1="40"
              y1={40 + (i * 32)}
              x2="380"
              y2={40 + (i * 32)}
              stroke="#e5e7eb"
              strokeWidth="1"
            />
            <text
              x="35"
              y={45 + (i * 32)}
              textAnchor="end"
              fontSize="10"
              fill="#6b7280"
            >
              {formatValue(maxValue - (i * range / 4), type)}
            </text>
          </g>
        ))}

        {/* Chart line */}
        <polyline
          fill="none"
          stroke={getColor(type)}
          strokeWidth="2"
          points={data.map((point, index) => {
            const x = 40 + (index * 340 / (data.length - 1))
            const y = 40 + ((maxValue - point.value) / range) * 128
            return `${x},${y}`
          }).join(' ')}
        />

        {/* Data points */}
        {data.map((point, index) => {
          const x = 40 + (index * 340 / (data.length - 1))
          const y = 40 + ((maxValue - point.value) / range) * 128
          return (
            <g key={index}>
              <circle
                cx={x}
                cy={y}
                r="3"
                fill={getColor(type)}
              />
              {/* Tooltip on hover */}
              <circle
                cx={x}
                cy={y}
                r="8"
                fill="transparent"
                className="hover:fill-gray-200 cursor-pointer transition-all"
              >
                <title>{`${new Date(point.date).toLocaleDateString()}: ${formatValue(point.value, type)}`}</title>
              </circle>
            </g>
          )
        })}

        {/* X-axis labels */}
        {data.map((point, index) => {
          if (index % 2 === 0) { // Show every other label to avoid crowding
            const x = 40 + (index * 340 / (data.length - 1))
            return (
              <text
                key={index}
                x={x}
                y="190"
                textAnchor="middle"
                fontSize="10"
                fill="#6b7280"
              >
                {new Date(point.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </text>
            )
          }
          return null
        })}
      </svg>
    </div>
  )
}

export default AnalyticsChart