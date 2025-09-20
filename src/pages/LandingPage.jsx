import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield, 
  Zap, 
  BarChart3, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Smartphone,
  Monitor,
  Tablet,
  ArrowRight
} from 'lucide-react'

const LandingPage = () => {
  const features = [
    {
      icon: <AlertTriangle className="h-8 w-8 text-danger" />,
      title: "Real-time Failure Alerts",
      description: "Instant notifications for 404s, 500s, DNS errors, and critical deployment failures across integrated platforms."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-accent" />,
      title: "Integrated Diagnostics Suite", 
      description: "Unified dashboard with detailed error logs, build artifacts, deployment history, and error reproduction tools."
    },
    {
      icon: <Zap className="h-8 w-8 text-warning" />,
      title: "Automated Remediation",
      description: "One-click suggestions for fixes, including automated rollbacks, redeploys, and configuration adjustments."
    },
    {
      icon: <Settings className="h-8 w-8 text-success" />,
      title: "Multi-Platform Integration",
      description: "Connect and monitor deployments across Vercel, Netlify, AWS Amplify, Cloudflare, and GitHub Actions."
    }
  ]

  const platforms = [
    { name: 'Vercel', logo: '▲', color: 'text-black' },
    { name: 'Netlify', logo: 'N', color: 'text-accent' },
    { name: 'AWS', logo: 'AWS', color: 'text-warning' },
    { name: 'Cloudflare', logo: 'CF', color: 'text-primary' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="text-white space-y-8">
              <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
                Identify & fix your deploys for{' '}
                <span className="gradient-accent bg-clip-text text-transparent">
                  top fly
                </span>
                : broken links &<br />
                <span className="text-yellow-300">500 errors</span> to{' '}
                <span className="text-green-300">404s</span>.
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed max-w-2xl">
                Real-time cloud failure triage with automated remediation across 
                your entire deployment stack. Stop downtime before it impacts your users.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/dashboard" className="btn-primary bg-white text-primary hover:bg-gray-100">
                  Start Monitoring
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <button className="btn-secondary border-white text-white hover:bg-white hover:text-primary">
                  View Demo
                </button>
              </div>
            </div>

            {/* Dashboard Mockup */}
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                {/* Mobile Device Mockup */}
                <div className="bg-white rounded-xl p-4 shadow-2xl">
                  <div className="space-y-4">
                    {/* Status Cards */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-success/10 border border-success/20 rounded-lg p-3">
                        <CheckCircle className="h-5 w-5 text-success mb-2" />
                        <div className="text-sm font-semibold text-textPrimary">98 Deploys</div>
                        <div className="text-xs text-success">Healthy</div>
                      </div>
                      <div className="bg-danger/10 border border-danger/20 rounded-lg p-3">
                        <AlertTriangle className="h-5 w-5 text-danger mb-2" />
                        <div className="text-sm font-semibold text-textPrimary">2 Issues</div>
                        <div className="text-xs text-danger">Active</div>
                      </div>
                    </div>

                    {/* Recent Incidents */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-danger rounded-full"></div>
                          <div>
                            <div className="text-sm font-medium text-textPrimary">500 Error - API Route</div>
                            <div className="text-xs text-textSecondary">2 min ago</div>
                          </div>
                        </div>
                        <button className="text-xs text-primary font-medium">Fix Now</button>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-warning rounded-full"></div>
                          <div>
                            <div className="text-sm font-medium text-textPrimary">High Response Time</div>
                            <div className="text-xs text-textSecondary">5 min ago</div>
                          </div>
                        </div>
                        <button className="text-xs text-primary font-medium">Investigate</button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-success text-white p-2 rounded-lg text-sm font-medium shadow-lg">
                  Auto-Fixed ✓
                </div>
                <div className="absolute -bottom-4 -left-4 bg-primary text-white p-2 rounded-lg text-sm font-medium shadow-lg">
                  Live Monitoring
                </div>
              </div>

              {/* Background Decorations */}
              <div className="absolute -z-10 top-10 left-10 w-20 h-20 bg-yellow-300/20 rounded-full blur-xl"></div>
              <div className="absolute -z-10 bottom-10 right-10 w-32 h-32 bg-pink-300/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>

        {/* Wave Decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto text-bg fill-current">
            <path d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
              Proactive deployment monitoring across your stack
            </h2>
            <p className="text-xl text-textSecondary max-w-3xl mx-auto">
              Detect issues before they impact users with comprehensive monitoring, 
              intelligent diagnostics, and automated remediation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center hover:shadow-modal transition-all duration-300">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-textPrimary mb-3">
                  {feature.title}
                </h3>
                <p className="text-textSecondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Integration Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
              Works with your favorite platforms
            </h2>
            <p className="text-xl text-textSecondary">
              One dashboard to monitor all your deployments
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {platforms.map((platform, index) => (
              <div key={index} className="card text-center hover:shadow-modal transition-all duration-300">
                <div className={`text-4xl font-bold mb-3 ${platform.color}`}>
                  {platform.logo}
                </div>
                <div className="text-lg font-semibold text-textPrimary">
                  {platform.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to eliminate deployment downtime?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of developers who trust DeployGuard to keep their applications running smoothly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard" className="btn-primary bg-white text-primary hover:bg-gray-100">
              Start Free Trial
            </Link>
            <button className="btn-secondary border-white text-white hover:bg-white hover:text-primary">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage