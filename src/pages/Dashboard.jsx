import React, { useState, useEffect } from 'react'
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  RefreshCw,
  Filter,
  Search,
  ExternalLink,
  Zap
} from 'lucide-react'
import IncidentCard from '../components/IncidentCard'
import StatsCard from '../components/StatsCard'

const Dashboard = () => {
  const [incidents, setIncidents] = useState([])
  const [filteredIncidents, setFilteredIncidents] = useState([])
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  // Mock data for incidents
  const mockIncidents = [
    {
      id: 1,
      type: '500 Error',
      message: 'Internal Server Error on /api/users',
      project: 'my-webapp-vercel',
      platform: 'Vercel',
      status: 'active',
      occurredAt: new Date(Date.now() - 5 * 60 * 1000),
      severity: 'high',
      details: 'Database connection timeout causing 500 errors on user API endpoints',
      estimatedImpact: '$1,200/hour'
    },
    {
      id: 2,
      type: '404 Error',
      message: 'Page not found: /dashboard/settings',
      project: 'admin-panel-netlify',
      platform: 'Netlify',
      status: 'investigating',
      occurredAt: new Date(Date.now() - 15 * 60 * 1000),
      severity: 'medium',
      details: 'Build deployment missing route configuration',
      estimatedImpact: '$400/hour'
    },
    {
      id: 3,
      type: 'Build Failed',
      message: 'Deployment failed: Module not found',
      project: 'ecommerce-amplify',
      platform: 'AWS Amplify',
      status: 'resolved',
      occurredAt: new Date(Date.now() - 45 * 60 * 1000),
      resolvedAt: new Date(Date.now() - 30 * 60 * 1000),
      severity: 'high',
      details: 'Missing dependency in package.json',
      estimatedImpact: '$0'
    },
    {
      id: 4,
      type: 'DNS Error',
      message: 'DNS resolution failed for subdomain',
      project: 'blog-cloudflare',
      platform: 'Cloudflare',
      status: 'monitoring',
      occurredAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      severity: 'low',
      details: 'CNAME record propagation delay',
      estimatedImpact: '$50/hour'
    }
  ]

  const stats = {
    totalIncidents: 156,
    activeIncidents: 2,
    avgResolutionTime: '12m',
    uptime: '99.2%'
  }

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setIncidents(mockIncidents)
      setFilteredIncidents(mockIncidents)
      setIsLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = incidents

    // Filter by status
    if (filter !== 'all') {
      filtered = filtered.filter(incident => incident.status === filter)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(incident =>
        incident.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        incident.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
        incident.platform.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredIncidents(filtered)
  }, [incidents, filter, searchTerm])

  const handleRemediate = (incidentId) => {
    setIncidents(prev => prev.map(incident =>
      incident.id === incidentId
        ? { ...incident, status: 'resolving' }
        : incident
    ))
    
    // Simulate remediation process
    setTimeout(() => {
      setIncidents(prev => prev.map(incident =>
        incident.id === incidentId
          ? { ...incident, status: 'resolved', resolvedAt: new Date() }
          : incident
      ))
    }, 2000)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 text-primary animate-spin mx-auto mb-4" />
          <p className="text-textSecondary">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-textPrimary mb-2">Dashboard</h1>
          <p className="text-textSecondary">Monitor and manage your deployment health across all platforms</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Incidents"
            value={stats.totalIncidents}
            icon={<TrendingUp className="h-6 w-6 text-primary" />}
            trend="+12% from last month"
          />
          <StatsCard
            title="Active Issues"
            value={stats.activeIncidents}
            icon={<AlertTriangle className="h-6 w-6 text-danger" />}
            trend="2 critical"
            variant="danger"
          />
          <StatsCard
            title="Avg Resolution"
            value={stats.avgResolutionTime}
            icon={<Clock className="h-6 w-6 text-accent" />}
            trend="-3min from last week"
            variant="success"
          />
          <StatsCard
            title="Uptime"
            value={stats.uptime}
            icon={<CheckCircle className="h-6 w-6 text-success" />}
            trend="99.9% target"
            variant="success"
          />
        </div>

        {/* Filters and Search */}
        <div className="card mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative">
                <Search className="h-5 w-5 text-textSecondary absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search incidents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-textSecondary" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="investigating">Investigating</option>
                  <option value="monitoring">Monitoring</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            </div>

            <button className="btn-primary flex items-center">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </button>
          </div>
        </div>

        {/* Incidents List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-textPrimary">
              Recent Incidents ({filteredIncidents.length})
            </h2>
          </div>

          {filteredIncidents.length === 0 ? (
            <div className="card text-center py-12">
              <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-textPrimary mb-2">No incidents found</h3>
              <p className="text-textSecondary">
                {searchTerm || filter !== 'all' 
                  ? 'Try adjusting your filters or search terms'
                  : 'All systems are running smoothly!'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredIncidents.map((incident) => (
                <IncidentCard
                  key={incident.id}
                  incident={incident}
                  onRemediate={handleRemediate}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard