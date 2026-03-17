import { FacilityTable } from '@/components/dashboard/facility-table'
import { PerformanceCharts } from '@/components/dashboard/performance-charts'

export default function FacilitiesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Facility Performance</h1>
        <p className="text-gray-600">Comprehensive view of all manufacturing facilities</p>
      </div>
      <FacilityTable />
      <PerformanceCharts />
    </div>
  )
}
