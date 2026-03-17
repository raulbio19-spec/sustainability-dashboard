"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, ArrowUpDown } from 'lucide-react'
import { mockFacilities } from '@/lib/mock-data'
import { formatNumber, getStatusBadgeColor } from '@/lib/utils'
import type { Facility } from '@/lib/mock-data'

export function FacilityTable() {
  const [searchTerm, setSearchTerm] = useState('')
  const [regionFilter, setRegionFilter] = useState('all')
  const [sortField, setSortField] = useState<keyof Facility>('esgScore')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')

  const filteredFacilities = mockFacilities.filter(facility => {
    const matchesSearch = facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
      setSortDirection('desc')
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <CardTitle>Manufacturing Facilities Performance</CardTitle>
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
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                {[
                  { label: 'Facility', field: 'name' as keyof Facility },
                  { label: 'CO₂ (MT)', field: 'co2Emissions' as keyof Facility },
                  { label: 'Energy (kWh/unit)', field: 'energyIntensity' as keyof Facility },
                  { label: 'Water (L)', field: 'waterUsage' as keyof Facility },
                  { label: 'Recycling (%)', field: 'recyclingRate' as keyof Facility },
                  { label: 'ESG Score', field: 'esgScore' as keyof Facility },
                ].map(({ label, field }) => (
                  <th key={field} className="text-left py-3 px-2 font-medium text-gray-900">
                    <Button variant="ghost" onClick={() => handleSort(field)} className="h-auto p-0 font-medium hover:bg-transparent">
                      {label} <ArrowUpDown className="w-4 h-4 ml-1" />
                    </Button>
                  </th>
                ))}
                <th className="text-left py-3 px-2 font-medium text-gray-900">Region</th>
                <th className="text-left py-3 px-2 font-medium text-gray-900">Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedFacilities.map((facility) => (
                <tr key={facility.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-2">
                    <div>
                      <div className="font-medium text-gray-900">{facility.name}</div>
                      <div className="text-sm text-gray-500">{facility.country}</div>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className={facility.co2Emissions > 1400 ? 'text-red-600' : 'text-gray-700'}>
                      {formatNumber(facility.co2Emissions)}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={facility.energyIntensity > 90 ? 'text-red-600' : 'text-gray-700'}>
                      {formatNumber(facility.energyIntensity)}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={facility.waterUsage > 15000 ? 'text-red-600' : 'text-gray-700'}>
                      {formatNumber(facility.waterUsage)}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={facility.recyclingRate < 70 ? 'text-red-600' : facility.recyclingRate > 85 ? 'text-green-600' : 'text-gray-700'}>
                      {facility.recyclingRate}%
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center space-x-1">
                      <span className={facility.esgScore < 70 ? 'text-red-600' : facility.esgScore > 85 ? 'text-green-600' : 'text-gray-700'}>
                        {facility.esgScore}
                      </span>
                      <span className="text-gray-400">/100</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-gray-700">{facility.region}</td>
                  <td className="py-3 px-2">
                    <Badge className={getStatusBadgeColor(facility.status)}>{facility.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
