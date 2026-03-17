"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { mockFacilities } from '@/lib/mock-data'

export function PerformanceCharts() {
  const sortedByESG = [...mockFacilities].sort((a, b) => b.esgScore - a.esgScore)
  const top10 = sortedByESG.slice(0, 10).map(f => ({ name: f.name.split(' ')[0], score: f.esgScore }))
  const bottom10 = sortedByESG.slice(-10).map(f => ({ name: f.name.split(' ')[0], score: f.esgScore }))

  const regionData = mockFacilities.reduce((acc, facility) => {
    const region = facility.region
    if (!acc[region]) acc[region] = { name: region, count: 0, avgESG: 0 }
    acc[region].count++
    acc[region].avgESG += facility.esgScore
    return acc
  }, {} as Record<string, { name: string; count: number; avgESG: number }>)

  const pieData = Object.values(regionData).map(region => ({
    name: region.name,
    value: region.count,
    avgESG: Math.round(region.avgESG / region.count),
  }))

  const COLORS = ['#22c55e', '#3b82f6', '#f59e0b']

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-green-700">Top 10 ESG Performers</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={top10}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis domain={[70, 100]} />
              <Tooltip formatter={(value) => [`${value}/100`, 'ESG Score']} />
              <Bar dataKey="score" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-red-700">Bottom 10 ESG Performers</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bottom10}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis domain={[50, 80]} />
              <Tooltip formatter={(value) => [`${value}/100`, 'ESG Score']} />
              <Bar dataKey="score" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Facilities by Region</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row items-center">
            <div className="w-full lg:w-1/2">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full lg:w-1/2 space-y-4">
              {pieData.map((region, index) => (
                <div key={region.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span className="font-medium">{region.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{region.value} facilities</div>
                    <div className="text-sm text-gray-500">Avg ESG: {region.avgESG}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
