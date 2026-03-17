"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, ArrowUpDown, Download } from 'lucide-react'
import { mockFacilities } from '@/lib/mock-data'
import { formatNumber, getStatusBadgeColor } from '@/lib/utils'
import type { Facility } from '@/lib/mock-data'

export function FacilityDatabase() {
  const [searchTerm, setSearchTerm] = useState('')
  const [regionFilter, setRegionFilter] = useState('all')
  const [sortField, setSortField] = useState<keyof Facility>('id')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  const filteredFacilities = mockFacilities.filter(facility => {
    const matchesSearch = facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         facility.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         facility.country.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRegion = regionFilter === 'all' || facility.region === regionFilter
    return matchesSearch && matchesRegion
  })

  const sortedFacilities = [...filteredFacilities].sort((a, b) => {
    const aValue = a[sortField]
    const bValue = b[sortField]
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue
    }
    const aString = String(aValue)
    const bString = String(bValue)
    return sortDirection === 'asc' ? aString.localeCompare(bString) : bString.localeCompare(aString)
  })

  const handleSort = (field: keyof Facility) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const downloadCSV = () => {
    const headers = ['ID', 'Name', 'Region', 'Country', 'CO₂ Emissions (MT)', 'Energy Intensity (kWh/unit)', 'Water Usage (L)', 'Recycling Rate (%)', 'ESG Score', 'Status', 'Last Updated']
    const rows = sortedFacilities.map(f => [
      f.id,
      f.name,
      f.region,
      f.country,
      f.co2Emissions,
      f.energyIntensity,
      f.waterUsage,
      f.recyclingRate,
      f.esgScore,
      f.status,
      f.lastUpdated,
    ])

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => typeof cell === 'string' && cell.includes(',') ? `"${cell}"` : cell).join(','))
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `facility-data-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <CardTitle>Manufacturing Facilities Raw Data</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Complete database of all {mockFacilities.length} facilities</p>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search facilities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Select value={regionFilter} onValueChange={setRegionFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="North America">North America</SelectItem>
                <SelectItem value="Europe">Europe</SelectItem>
                <SelectItem value="Asia">Asia</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={downloadCSV} variant="outline" className="flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                {[
                  { label: 'ID', field: 'id' as keyof Facility },
                  { label: 'Facility Name', field: 'name' as keyof Facility },
                  { label: 'Region', field: 'region' as keyof Facility },
                  { label: 'Country', field: 'country' as keyof Facility },
                  { label: 'CO₂ (MT)', field: 'co2Emissions' as keyof Facility },
                  { label: 'Energy (kWh/u)', field: 'energyIntensity' as keyof Facility },
                  { label: 'Water (L)', field: 'waterUsage' as keyof Facility },
                  { label: 'Recycling (%)', field: 'recyclingRate' as keyof Facility },
                  { label: 'ESG Score', field: 'esgScore' as keyof Facility },
                  { label: 'Status', field: 'status' as keyof Facility },
                  { label: 'Updated', field: 'lastUpdated' as keyof Facility },
                ].map(({ label, field }) => (
                  <th key={field} className="text-left py-3 px-3 font-semibold text-gray-700">
                    <Button variant="ghost" onClick={() => handleSort(field)} className="h-auto p-0 font-semibold hover:bg-transparent text-gray-700">
                      {label} <ArrowUpDown className="w-3 h-3 ml-1 opacity-60" />
                    </Button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedFacilities.map((facility, index) => (
                <tr key={facility.id} className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50`}>
                  <td className="py-3 px-3 font-mono text-xs text-gray-700">{facility.id}</td>
                  <td className="py-3 px-3 font-medium text-gray-900">{facility.name}</td>
                  <td className="py-3 px-3 text-gray-700">{facility.region}</td>
                  <td className="py-3 px-3 text-gray-700">{facility.country}</td>
                  <td className="py-3 px-3 text-right">
                    <span className={facility.co2Emissions > 1400 ? 'text-red-600 font-medium' : 'text-gray-700'}>
                      {formatNumber(facility.co2Emissions)}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className={facility.energyIntensity > 90 ? 'text-red-600 font-medium' : 'text-gray-700'}>
                      {formatNumber(facility.energyIntensity)}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className={facility.waterUsage > 15000 ? 'text-red-600 font-medium' : 'text-gray-700'}>
                      {formatNumber(facility.waterUsage)}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className={facility.recyclingRate < 70 ? 'text-red-600 font-medium' : facility.recyclingRate > 85 ? 'text-green-600 font-medium' : 'text-gray-700'}>
                      {facility.recyclingRate}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className={facility.esgScore < 70 ? 'text-red-600 font-medium' : facility.esgScore > 85 ? 'text-green-600 font-medium' : 'text-gray-700'}>
                      {facility.esgScore}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <Badge className={getStatusBadgeColor(facility.status)}>{facility.status}</Badge>
                  </td>
                  <td className="py-3 px-3 text-gray-600 text-xs">{facility.lastUpdated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex justify-between items-center text-sm text-gray-600">
          <div>
            Showing {sortedFacilities.length} of {mockFacilities.length} facilities
          </div>
          <div>
            Total Facilities: <span className="font-medium text-gray-900">{mockFacilities.length}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
