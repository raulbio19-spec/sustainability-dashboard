import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, CheckCircle } from 'lucide-react'
import { mockAlerts } from '@/lib/mock-data'

export function AlertsSection() {
  const redFlags = mockAlerts.filter(alert => alert.type === 'red_flag')
  const greenFlags = mockAlerts.filter(alert => alert.type === 'green_flag')

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-red-700">
            <AlertTriangle className="w-5 h-5" />
            <span>Critical Red Flags</span>
            <Badge variant="destructive">{redFlags.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {redFlags.map((alert) => (
            <div key={alert.id} className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-red-900">{alert.facilityName}</h4>
                <Badge variant="outline" className="text-red-700 border-red-300">{alert.severity.toUpperCase()}</Badge>
              </div>
              <p className="text-sm text-red-700 mb-2">{alert.message}</p>
              <div className="flex items-center justify-between text-xs text-red-600">
                <span>KPI: {alert.kpi}</span>
                <span>{new Date(alert.timestamp).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-green-700">
            <CheckCircle className="w-5 h-5" />
            <span>Performance Green Flags</span>
            <Badge className="bg-green-100 text-green-800">{greenFlags.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {greenFlags.map((alert) => (
            <div key={alert.id} className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-green-900">{alert.facilityName}</h4>
                <Badge variant="outline" className="text-green-700 border-green-300">EXCELLENT</Badge>
              </div>
              <p className="text-sm text-green-700 mb-2">{alert.message}</p>
              <div className="flex items-center justify-between text-xs text-green-600">
                <span>KPI: {alert.kpi}</span>
                <span>{new Date(alert.timestamp).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
