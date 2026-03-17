import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, CheckCircle, TrendingDown, TrendingUp } from 'lucide-react'
import { mockAlerts } from '@/lib/mock-data'

export default function AlertsPage() {
  const redFlags = mockAlerts.filter(alert => alert.type === 'red_flag')
  const greenFlags = mockAlerts.filter(alert => alert.type === 'green_flag')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Risk Intelligence &amp; Alerts</h1>
        <p className="text-gray-600">Real-time monitoring and performance flags</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-red-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-red-700 text-lg">
              <AlertTriangle className="w-5 h-5" />
              <span>Red Flags</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{redFlags.length}</div>
            <p className="text-sm text-red-600">Critical issues requiring immediate attention</p>
          </CardContent>
        </Card>

        <Card className="border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-green-700 text-lg">
              <CheckCircle className="w-5 h-5" />
              <span>Green Flags</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{greenFlags.length}</div>
            <p className="text-sm text-green-600">Outstanding performance achievements</p>
          </CardContent>
        </Card>

        <Card className="border-blue-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-blue-700 text-lg">
              <TrendingUp className="w-5 h-5" />
              <span>Overall Trend</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">↗ 12%</div>
            <p className="text-sm text-blue-600">Performance improvement this quarter</p>
          </CardContent>
        </Card>
      </div>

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
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-red-900">{alert.facilityName}</h4>
                    <p className="text-sm text-red-600">{alert.kpi}</p>
                  </div>
                  <Badge variant="outline" className="text-red-700 border-red-300">{alert.severity.toUpperCase()}</Badge>
                </div>
                <p className="text-sm text-red-700 mb-3">{alert.message}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-red-600">
                    <span>Current: {alert.value}</span>
                    <span>Target: {alert.target}</span>
                    <span className="flex items-center">
                      <TrendingDown className="w-3 h-3 mr-1" />
                      {(((alert.value - alert.target) / alert.target) * 100).toFixed(1)}% over
                    </span>
                  </div>
                  <span className="text-xs text-red-600">{new Date(alert.timestamp).toLocaleDateString()}</span>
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
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-green-900">{alert.facilityName}</h4>
                    <p className="text-sm text-green-600">{alert.kpi}</p>
                  </div>
                  <Badge variant="outline" className="text-green-700 border-green-300">EXCELLENT</Badge>
                </div>
                <p className="text-sm text-green-700 mb-3">{alert.message}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-green-600">
                    <span>Current: {alert.value}</span>
                    <span>Target: {alert.target}</span>
                    <span className="flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {(((alert.value - alert.target) / alert.target) * 100).toFixed(1)}% above
                    </span>
                  </div>
                  <span className="text-xs text-green-600">{new Date(alert.timestamp).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Compliance Rules Engine</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Materiality Threshold</h4>
              <p className="text-sm text-blue-700 mb-2">ESG Score &lt; 70 triggers red flag</p>
              <div className="text-xs text-blue-600">Last run: 15 min ago</div>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Environmental KPIs</h4>
              <p className="text-sm text-blue-700 mb-2">CO₂ &gt; 1400 MT or Water &gt; 15K L</p>
              <div className="text-xs text-blue-600">Last run: 15 min ago</div>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Excellence Recognition</h4>
              <p className="text-sm text-blue-700 mb-2">Recycling &gt; 90% generates green flag</p>
              <div className="text-xs text-blue-600">Last run: 15 min ago</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
