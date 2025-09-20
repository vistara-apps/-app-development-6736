import React from 'react'
import { 
  Clock, 
  Users, 
  DollarSign, 
  ExternalLink,
  FileText,
  Download,
  Edit
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const PostmortemCard = ({ postmortem }) => {
  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-danger bg-danger/10 border-danger/20'
      case 'Medium': return 'text-warning bg-warning/10 border-warning/20'
      case 'Low': return 'text-success bg-success/10 border-success/20'
      default: return 'text-textSecondary bg-gray-100 border-gray-200'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10 border-success/20'
      case 'draft': return 'text-warning bg-warning/10 border-warning/20'
      default: return 'text-textSecondary bg-gray-100 border-gray-200'
    }
  }

  return (
    <div className="card hover:shadow-modal transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-textPrimary mb-2">{postmortem.title}</h3>
          <div className="flex flex-wrap items-center gap-2">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(postmortem.impact)}`}>
              {postmortem.impact} Impact
            </div>
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(postmortem.status)}`}>
              {postmortem.status.charAt(0).toUpperCase() + postmortem.status.slice(1)}
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {postmortem.status === 'draft' && (
            <button className="p-1 text-textSecondary hover:text-textPrimary transition-colors">
              <Edit className="h-4 w-4" />
            </button>
          )}
          <button className="p-1 text-textSecondary hover:text-textPrimary transition-colors">
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Summary */}
      <p className="text-textSecondary text-sm mb-4">{postmortem.summary}</p>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4 text-textSecondary" />
          <div>
            <p className="text-xs text-textSecondary">Duration</p>
            <p className="text-sm font-medium text-textPrimary">{postmortem.duration}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Users className="h-4 w-4 text-textSecondary" />
          <div>
            <p className="text-xs text-textSecondary">Affected Users</p>
            <p className="text-sm font-medium text-textPrimary">{postmortem.affectedUsers}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <DollarSign className="h-4 w-4 text-textSecondary" />
          <div>
            <p className="text-xs text-textSecondary">Estimated Cost</p>
            <p className="text-sm font-medium text-textPrimary">{postmortem.estimatedCost}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <FileText className="h-4 w-4 text-textSecondary" />
          <div>
            <p className="text-xs text-textSecondary">Created</p>
            <p className="text-sm font-medium text-textPrimary">
              {formatDistanceToNow(postmortem.date, { addSuffix: true })}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
        <button className="btn-primary flex-1 flex items-center justify-center">
          <FileText className="h-4 w-4 mr-2" />
          View Report
        </button>
        
        <button className="p-2 text-textSecondary hover:text-textPrimary transition-colors">
          <ExternalLink className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default PostmortemCard