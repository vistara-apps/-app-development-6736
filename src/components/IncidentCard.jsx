import React from 'react'
import { 
  AlertTriangle, 
  Clock, 
  ExternalLink, 
  Zap,
  CheckCircle,
  Eye,
  RefreshCw
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const IncidentCard = ({ incident, onRemediate }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-danger bg-danger/10 border-danger/20'
      case 'medium': return 'text-warning bg-warning/10 border-warning/20'
      case 'low': return 'text-accent bg-accent/10 border-accent/20'
      default: return 'text-textSecondary bg-gray-100 border-gray-200'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-danger bg-danger/10 border-danger/20'
      case 'investigating': return 'text-warning bg-warning/10 border-warning/20'
      case 'monitoring': return 'text-accent bg-accent/10 border-accent/20'
      case 'resolved': return 'text-success bg-success/10 border-success/20'
      case 'resolving': return 'text-primary bg-primary/10 border-primary/20'
      default: return 'text-textSecondary bg-gray-100 border-gray-200'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <AlertTriangle className="h-4 w-4" />
      case 'investigating': return <Eye className="h-4 w-4" />
      case 'monitoring': return <Clock className="h-4 w-4" />
      case 'resolved': return <CheckCircle className="h-4 w-4" />
      case 'resolving': return <RefreshCw className="h-4 w-4 animate-spin" />
      default: return <AlertTriangle className="h-4 w-4" />
    }
  }

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'Vercel': return 'bg-black text-white'
      case 'Netlify': return 'bg-accent text-white'
      case 'AWS Amplify': return 'bg-warning text-white'
      case 'Cloudflare': return 'bg-primary text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  return (
    <div className="card hover:shadow-modal transition-all duration-300 border-l-4 border-l-danger">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Incident Info */}
        <div className="flex-1 space-y-3">
          {/* Header */}
          <div className="flex flex-wrap items-center gap-3">
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(incident.status)}`}>
              {getStatusIcon(incident.status)}
              {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
            </div>
            
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(incident.severity)}`}>
              {incident.severity.charAt(0).toUpperCase() + incident.severity.slice(1)} Severity
            </div>
            
            <div className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getPlatformColor(incident.platform)}`}>
              {incident.platform}
            </div>
          </div>

          {/* Incident Details */}
          <div>
            <h3 className="text-lg font-semibold text-textPrimary mb-1">
              {incident.type}: {incident.message}
            </h3>
            <p className="text-textSecondary text-sm mb-2">{incident.details}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-textSecondary">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {formatDistanceToNow(incident.occurredAt, { addSuffix: true })}
              </span>
              <span>Project: {incident.project}</span>
              <span>Impact: {incident.estimatedImpact}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 lg:w-auto">
          {incident.status === 'active' && (
            <button
              onClick={() => onRemediate(incident.id)}
              className="btn-primary flex items-center justify-center"
            >
              <Zap className="h-4 w-4 mr-2" />
              Auto-Fix
            </button>
          )}
          
          {incident.status === 'resolving' && (
            <button
              disabled
              className="btn-primary opacity-50 cursor-not-allowed flex items-center justify-center"
            >
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Fixing...
            </button>
          )}

          <button className="btn-secondary flex items-center justify-center">
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </button>
          
          <button className="p-2 text-textSecondary hover:text-textPrimary transition-colors">
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Resolution Time for Resolved Incidents */}
      {incident.status === 'resolved' && incident.resolvedAt && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm text-success">
            <CheckCircle className="h-4 w-4" />
            Resolved in {formatDistanceToNow(incident.resolvedAt, { to: incident.occurredAt })}
          </div>
        </div>
      )}
    </div>
  )
}

export default IncidentCard