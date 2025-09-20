import React from 'react'
import { 
  CheckCircle, 
  AlertCircle, 
  Clock,
  Settings,
  RefreshCw,
  Trash2,
  ExternalLink,
  Zap
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const IntegrationCard = ({ integration, onConnect, onDisconnect, onRefresh }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="h-5 w-5 text-success" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-danger" />
      case 'connecting':
        return <RefreshCw className="h-5 w-5 text-primary animate-spin" />
      default:
        return <Clock className="h-5 w-5 text-textSecondary" />
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'connected': return 'Connected'
      case 'error': return 'Error'
      case 'connecting': return 'Connecting...'
      default: return 'Not Connected'
    }
  }

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'connected': return 'bg-success/10 text-success border-success/20'
      case 'error': return 'bg-danger/10 text-danger border-danger/20'
      case 'connecting': return 'bg-primary/10 text-primary border-primary/20'
      default: return 'bg-gray-100 text-textSecondary border-gray-200'
    }
  }

  const getPlatformColor = (name) => {
    switch (name) {
      case 'Vercel': return 'text-black'
      case 'Netlify': return 'text-accent'
      case 'AWS Amplify': return 'text-warning'
      case 'Cloudflare': return 'text-primary'
      case 'GitHub Actions': return 'text-gray-800'
      default: return 'text-textPrimary'
    }
  }

  return (
    <div className="card hover:shadow-modal transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`text-2xl font-bold ${getPlatformColor(integration.name)}`}>
            {integration.logo}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-textPrimary">{integration.name}</h3>
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadgeColor(integration.status)}`}>
              {getStatusIcon(integration.status)}
              {getStatusText(integration.status)}
            </div>
          </div>
        </div>

        {integration.status === 'connected' && (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onRefresh(integration.id)}
              className="p-1 text-textSecondary hover:text-textPrimary transition-colors"
              title="Refresh"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button className="p-1 text-textSecondary hover:text-textPrimary transition-colors">
              <Settings className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-textSecondary text-sm mb-4">{integration.description}</p>

      {/* Error Message */}
      {integration.error && (
        <div className="bg-danger/10 border border-danger/20 rounded-lg p-3 mb-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-danger" />
            <span className="text-sm text-danger font-medium">Error: {integration.error}</span>
          </div>
        </div>
      )}

      {/* Stats */}
      {integration.status === 'connected' && (
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-textSecondary">Projects</p>
            <p className="text-lg font-semibold text-textPrimary">{integration.projects}</p>
          </div>
          <div>
            <p className="text-xs text-textSecondary">Last Sync</p>
            <p className="text-sm text-textPrimary">
              {integration.lastSync 
                ? formatDistanceToNow(integration.lastSync, { addSuffix: true })
                : 'Never'
              }
            </p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
        {integration.status === 'disconnected' || integration.status === 'error' ? (
          <button
            onClick={() => onConnect(integration.id)}
            className="btn-primary flex-1 flex items-center justify-center"
            disabled={integration.status === 'connecting'}
          >
            <Zap className="h-4 w-4 mr-2" />
            Connect
          </button>
        ) : integration.status === 'connecting' ? (
          <button
            disabled
            className="btn-primary flex-1 flex items-center justify-center opacity-50 cursor-not-allowed"
          >
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            Connecting...
          </button>
        ) : (
          <>
            <button className="btn-secondary flex-1">
              Configure
            </button>
            <button
              onClick={() => onDisconnect(integration.id)}
              className="p-2 text-danger hover:bg-danger/10 rounded-lg transition-colors"
              title="Disconnect"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </>
        )}
        
        <button className="p-2 text-textSecondary hover:text-textPrimary transition-colors">
          <ExternalLink className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default IntegrationCard