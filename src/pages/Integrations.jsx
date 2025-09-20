import React, { useState } from 'react'
import { 
  Plus, 
  CheckCircle, 
  AlertCircle, 
  Settings,
  ExternalLink,
  Trash2,
  RefreshCw
} from 'lucide-react'
import IntegrationCard from '../components/IntegrationCard'

const Integrations = () => {
  const [integrations, setIntegrations] = useState([
    {
      id: 1,
      name: 'Vercel',
      logo: '▲',
      status: 'connected',
      projects: 12,
      lastSync: new Date(Date.now() - 10 * 60 * 1000),
      description: 'Monitor all your Vercel deployments and get instant alerts for failures.'
    },
    {
      id: 2,
      name: 'Netlify',
      logo: 'N',
      status: 'connected',
      projects: 8,
      lastSync: new Date(Date.now() - 30 * 60 * 1000),
      description: 'Track Netlify site deployments and build failures in real-time.'
    },
    {
      id: 3,
      name: 'AWS Amplify',
      logo: 'AWS',
      status: 'error',
      projects: 0,
      lastSync: null,
      description: 'Connect your AWS Amplify apps for comprehensive monitoring.',
      error: 'Invalid API credentials'
    },
    {
      id: 4,
      name: 'Cloudflare',
      logo: 'CF',
      status: 'disconnected',
      projects: 0,
      lastSync: null,
      description: 'Monitor Cloudflare Workers and Pages deployments.'
    },
    {
      id: 5,
      name: 'GitHub Actions',
      logo: 'GH',
      status: 'connected',
      projects: 15,
      lastSync: new Date(Date.now() - 5 * 60 * 1000),
      description: 'Track CI/CD pipeline failures and deployment status.'
    }
  ])

  const [showAddIntegration, setShowAddIntegration] = useState(false)

  const handleConnect = (integrationId) => {
    setIntegrations(prev => prev.map(integration =>
      integration.id === integrationId
        ? { 
            ...integration, 
            status: 'connecting',
          }
        : integration
    ))

    // Simulate connection process
    setTimeout(() => {
      setIntegrations(prev => prev.map(integration =>
        integration.id === integrationId
          ? { 
              ...integration, 
              status: 'connected',
              lastSync: new Date(),
              projects: Math.floor(Math.random() * 10) + 1
            }
          : integration
      ))
    }, 2000)
  }

  const handleDisconnect = (integrationId) => {
    setIntegrations(prev => prev.map(integration =>
      integration.id === integrationId
        ? { 
            ...integration, 
            status: 'disconnected',
            projects: 0,
            lastSync: null,
            error: null
          }
        : integration
    ))
  }

  const handleRefresh = (integrationId) => {
    setIntegrations(prev => prev.map(integration =>
      integration.id === integrationId
        ? { 
            ...integration, 
            lastSync: new Date(),
            error: null,
            status: integration.status === 'error' ? 'connected' : integration.status
          }
        : integration
    ))
  }

  const connectedIntegrations = integrations.filter(i => i.status === 'connected')
  const totalProjects = connectedIntegrations.reduce((sum, i) => sum + i.projects, 0)

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-textPrimary mb-2">Integrations</h1>
          <p className="text-textSecondary">Connect your deployment platforms to start monitoring</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-textSecondary">Connected Platforms</p>
                <p className="text-2xl font-bold text-textPrimary">{connectedIntegrations.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-textSecondary">Monitored Projects</p>
                <p className="text-2xl font-bold text-textPrimary">{totalProjects}</p>
              </div>
              <Settings className="h-8 w-8 text-primary" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-textSecondary">Issues Detected</p>
                <p className="text-2xl font-bold text-textPrimary">3</p>
              </div>
              <AlertCircle className="h-8 w-8 text-warning" />
            </div>
          </div>
        </div>

        {/* Integration Cards */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-textPrimary">Available Integrations</h2>
            <button
              onClick={() => setShowAddIntegration(true)}
              className="btn-primary flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Integration
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {integrations.map((integration) => (
              <IntegrationCard
                key={integration.id}
                integration={integration}
                onConnect={handleConnect}
                onDisconnect={handleDisconnect}
                onRefresh={handleRefresh}
              />
            ))}
          </div>
        </div>

        {/* Getting Started Guide */}
        <div className="card mt-12">
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Getting Started</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">1</div>
              <div>
                <h4 className="font-medium text-textPrimary">Connect your platforms</h4>
                <p className="text-textSecondary">Start by connecting at least one deployment platform above.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">2</div>
              <div>
                <h4 className="font-medium text-textPrimary">Select projects to monitor</h4>
                <p className="text-textSecondary">Choose which projects you want to actively monitor for issues.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">3</div>
              <div>
                <h4 className="font-medium text-textPrimary">Configure alerts</h4>
                <p className="text-textSecondary">Set up your notification preferences to get alerted when issues occur.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Integrations