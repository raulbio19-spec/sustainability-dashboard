import { MetricCard } from '@/components/dashboard/metric-card'
import { AlertsSection } from '@/components/dashboard/alerts-section'
import { getGlobalMetrics } from '@/lib/mock-data'
import { TrendingUp, Factory, Droplets, Recycle, Zap, Shield, AlertTriangle, CheckCircle } from 'lucide-react'

export default function Dashboard() {
  const metrics = getGlobalMetrics()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Executive Dashboard</h1>
        <p className="text-gray-600">Global sustainability performance overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Global ESG Score" value={`${metrics.esgScore}/100`} change={2.4} changeLabel="vs last quarter" icon={TrendingUp} variant={metrics.esgScore >= 80 ? 'green' : metrics.esgScore >= 70 ? 'amber' : 'red'} />
        <MetricCard title="Compliance Score" value={`${metrics.complianceScore}%`} change={1.8} changeLabel="vs last quarter" icon={Shield} variant={metrics.complianceScore >= 80 ? 'green' : metrics.complianceScore >= 70 ? 'amber' : 'red'} />
        <MetricCard title="Total CO₂ Emissions" value={`${(metrics.totalCO2 / 1000).toFixed(1)}K MT`} change={-3.2} changeLabel="vs last quarter" icon={Factory} subtitle={`${metrics.totalFacilities} facilities`} />
        <MetricCard title="Water Consumption" value={`${(metrics.totalWater / 1000).toFixed(0)}K L`} change={-1.5} changeLabel="vs last quarter" icon={Droplets} subtitle="Total usage" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Avg Energy Intensity" value={`${metrics.avgEnergy} kWh/unit`} change={-2.1} changeLabel="efficiency gain" icon={Zap} />
        <MetricCard title="Avg Recycling Rate" value={`${metrics.avgRecycling}%`} change={4.7} changeLabel="vs last quarter" icon={Recycle} variant={metrics.avgRecycling >= 80 ? 'green' : 'amber'} />
        <MetricCard title="Red Flags" value={metrics.redFlags} icon={AlertTriangle} variant="red" subtitle="Critical issues" />
        <MetricCard title="Green Flags" value={metrics.greenFlags} icon={CheckCircle} variant="green" subtitle="Excellent performance" />
      </div>

      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Global Compliance Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">{metrics.facilitiesInCompliance}</div>
            <div className="text-sm text-gray-600">Facilities in Compliance</div>
            <div className="text-xs text-gray-500">ESG Score ≥ 75</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-600">{metrics.totalFacilities - metrics.facilitiesInCompliance - 3}</div>
            <div className="text-sm text-gray-600">Needs Attention</div>
            <div className="text-xs text-gray-500">ESG Score 60-74</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">3</div>
            <div className="text-sm text-gray-600">Critical Status</div>
            <div className="text-xs text-gray-500">ESG Score &lt; 60</div>
          </div>
        </div>
      </div>

      <AlertsSection />
    </div>
  )
}
