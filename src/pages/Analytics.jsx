import React, { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown,
  Calendar,
  Download,
  Filter,
  BarChart3,
  Clock,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import AnalyticsChart from '../components/AnalyticsChart'
import PostmortemCard from '../components/PostmortemCard'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('incidents')

  const analyticsData = {
    incidents: {
      total: 45,
      change: -12,
      trend: 'down',
      data: [
        { date: '2024-01-01', value: 8 },
        { date: '2024-01-02', value: 12 },
        { date: '2024-01-03', value: 6 },
        { date: '2024-01-04', value: 15 },
        { date: '2024-01-05', value: 9 },
        { date: '2024-01-06', value: 4 },
        { date: '2024-01-07', value: 7 },
      ]
    },
    resolutionTime: {
      average: '12m 30s',
      change: -18,
      trend: 'down',
      data: [
        { date: '2024-01-01', value: 15 },
        { date: '2024-01-02', value: 22 },
        { date: '2024-01-03', value: 8 },
        { date: '2024-01-04', value: 35 },
        { date: '2024-01-05', value: 12 },
        { date: '2024-01-06', value: 6 },
        { date: '2024-01-07', value: 10 },
      ]
    },
    uptime: {
      percentage: '99.2%',
      change: 0.3,
      trend: 'up',
      data: [
        { date: '2024-01-01', value: 98.9 },
        { date: '2024-01-02', value: 97.8 },
        { date: '2024-01-03', value: 99.5 },
        { date: '2024-01-04', value: 96.2 },
        { date: '2024-01-05', value: 99.8 },
        { date: '2024-01-06', value: 99.9 },
        { date: '2024-01-07', value: 99.6 },
      ]
    }
  }

  const postmortems = [
    {
      id: 1,
      title: 'Database Connection Timeout - January 5th',
      duration: '45 minutes',
      impact: 'High',
      affectedUsers: '~2,500',
      estimatedCost: '$1,200',
      status: 'completed',
      date: new Date('2024-01-05'),
      summary: 'Database connection pool exhaustion caused 500 errors across all API endpoints.'
    },
    {
      id: 2,
      title: 'Build Pipeline Failure - January 3rd',
      duration: '15 minutes',
      impact: 'Medium',
      affectedUsers: '~500',
      estimatedCost: '$300',
      status: 'completed',
      date: new Date('2024-01-03'),
      summary: 'Missing environment variable in CI/CD pipeline caused deployment failures.'
    },
    {
      id: 3,
      title: 'CDN Cache Invalidation Issue - December 28th',
      duration: '2 hours',
      impact: 'Low',
      affectedUsers: '~100',
      estimatedCost: '$50',
      status: 'draft',
      date: new Date('2023-12-28'),
      summary: 'Stale cache entries served to users after deployment update.'
    }
  ]

  const platformBreakdown = [
    { platform: 'Vercel', incidents: 18, percentage: 40, color: 'bg-black' },
    { platform: 'Netlify', incidents: 12, percentage: 27, color: 'bg-accent' },
    { platform: 'AWS Amplify', incidents: 10, percentage: 22, color: 'bg-warning' },
    { platform: 'Cloudflare', incidents: 5, percentage: 11, color: 'bg-primary' },
  ]

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-textPrimary mb-2">Analytics</h1>
              <p className="text-textSecondary">Track incident patterns and system reliability over time</p>
            </div>
            
            <div className="flex items-center gap-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
              </select>
              
              <button className="btn-secondary flex items-center">
                <Download className="h-4 w-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-textSecondary">Total Incidents</h3>
              <AlertTriangle className="h-5 w-5 text-danger" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-textPrimary">{analyticsData.incidents.total}</span>
              <div className={`flex items-center text-sm ${
                analyticsData.incidents.trend === 'down' ? 'text-success' : 'text-danger'
              }`}>
                {analyticsData.incidents.trend === 'down' ? (
                  <TrendingDown className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingUp className="h-4 w-4 mr-1" />
                )}
                {Math.abs(analyticsData.incidents.change)}%
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-textSecondary">Avg Resolution Time</h3>
              <Clock className="h-5 w-5 text-accent" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-textPrimary">{analyticsData.resolutionTime.average}</span>
              <div className={`flex items-center text-sm ${
                analyticsData.resolutionTime.trend === 'down' ? 'text-success' : 'text-danger'
              }`}>
                <TrendingDown className="h-4 w-4 mr-1" />
                {Math.abs(analyticsData.resolutionTime.change)}%
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-textSecondary">System Uptime</h3>
              <CheckCircle className="h-5 w-5 text-success" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-textPrimary">{analyticsData.uptime.percentage}</span>
              <div className={`flex items-center text-sm ${
                analyticsData.uptime.trend === 'up' ? 'text-success' : 'text-danger'
              }`}>
                <TrendingUp className="h-4 w-4 mr-1" />
                +{analyticsData.uptime.change}%
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Incidents Over Time */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-textPrimary">Incidents Over Time</h3>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="incidents">Incidents</option>
                <option value="resolutionTime">Resolution Time</option>
                <option value="uptime">Uptime</option>
              </select>
            </div>
            <AnalyticsChart data={analyticsData[selectedMetric].data} type={selectedMetric} />
          </div>

          {/* Platform Breakdown */}
          <div className="card">
            <h3 className="text-lg font-semibold text-textPrimary mb-6">Incidents by Platform</h3>
            <div className="space-y-4">
              {platformBreakdown.map((platform, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${platform.color}`}></div>
                    <span className="font-medium text-textPrimary">{platform.platform}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${platform.color}`}
                        style={{ width: `${platform.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-textSecondary w-12 text-right">
                      {platform.incidents}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Postmortems */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-textPrimary">Recent Postmortems</h2>
            <button className="btn-primary">Generate New</button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {postmortems.map((postmortem) => (
              <PostmortemCard key={postmortem.id} postmortem={postmortem} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics