import { FacilityDatabase } from '@/components/dashboard/facility-database'

export default function DataRepositoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Data Repository</h1>
        <p className="text-gray-600">Raw facility data from all 50 manufacturing locations worldwide</p>
      </div>
      <FacilityDatabase />
    </div>
  )
}
