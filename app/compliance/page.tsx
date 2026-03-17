"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Code, Play, CheckCircle, AlertTriangle, Settings } from 'lucide-react'

export default function CompliancePage() {
  const [isRunning, setIsRunning] = useState(false)
  const [lastRun, setLastRun] = useState(new Date())

  const complianceRules = [
    { id: 'RULE_001', name: 'ESG Score Materiality Threshold', description: 'Flags facilities with ESG scores below 70 as critical compliance risk', logic: 'IF esg_score < 70 THEN flag = RED', status: 'Active', lastTriggered: '2026-03-15T08:30:00Z', triggerCount: 3 },
    { id: 'RULE_002', name: 'Carbon Emissions Threshold', description: 'Monitors CO₂ emissions exceeding 1400 MT per facility', logic: 'IF co2_emissions > 1400 THEN flag = RED', status: 'Active', lastTriggered: '2026-03-15T09:15:00Z', triggerCount: 5 },
    { id: 'RULE_003', name: 'Water Usage Sustainability Limit', description: 'Identifies facilities exceeding sustainable water usage limits', logic: 'IF water_usage > 15000 THEN flag = AMBER', status: 'Active', lastTriggered: '2026-03-15T07:45:00Z', triggerCount: 7 },
    { id: 'RULE_004', name: 'Recycling Excellence Recognition', description: 'Recognizes facilities achieving exceptional recycling rates', logic: 'IF recycling_rate > 90 THEN flag = GREEN', status: 'Active', lastTriggered: '2026-03-15T10:20:00Z', triggerCount: 4 },
    { id: 'RULE_005', name: 'Energy Intensity Monitoring', description: 'Tracks energy efficiency across manufacturing processes', logic: 'IF energy_intensity > 95 THEN flag = RED', status: 'Active', lastTriggered: '2026-03-15T06:30:00Z', triggerCount: 2 },
  ]

  const runCompliance = () => {
    setIsRunning(true)
    setTimeout(() => {
      setIsRunning(false)
      setLastRun(new Date())
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Compliance-as-Code Engine</h1>
        <p className="text-gray-600">Automated compliance monitoring and rule-based alerting system</p>
      </div>

      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-blue-700">
            <Code className="w-5 h-5" />
            <span>Compliance Engine Control</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <div className="text-sm text-blue-700"><strong>Status:</strong> {isRunning ? 'Running compliance check...' : 'Ready'}</div>
                <div className="text-sm text-blue-700"><strong>Last Run:</strong> {lastRun.toLocaleString()}</div>
              </div>
              <div className="text-sm text-blue-600">Monitoring {complianceRules.length} active compliance rules across 50 facilities</div>
            </div>
            <div className="flex space-x-3">
              <Button onClick={runCompliance} disabled={isRunning} className="bg-blue-600 hover:bg-blue-700">
                <Play className="w-4 h-4 mr-2" />
                {isRunning ? 'Running...' : 'Run Compliance Check'}
              </Button>
              <Button variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                Configure Rules
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3"><CardTitle className="text-lg">Active Rules</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{complianceRules.length}</div>
            <p className="text-sm text-gray-600">Monitoring policies</p>
          </CardContent>
        </Card>
        <Card className="border-red-200">
          <CardHeader className="pb-3"><CardTitle className="text-lg text-red-700">Red Flags</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">
              {complianceRules.filter(r => r.logic.includes('RED')).reduce((sum, r) => sum + r.triggerCount, 0)}
            </div>
            <p className="text-sm text-red-600">Total violations detected</p>
          </CardContent>
        </Card>
        <Card className="border-green-200">
          <CardHeader className="pb-3"><CardTitle className="text-lg text-green-700">Green Flags</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {complianceRules.filter(r => r.logic.includes('GREEN')).reduce((sum, r) => sum + r.triggerCount, 0)}
            </div>
            <p className="text-sm text-green-600">Excellence achievements</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3"><CardTitle className="text-lg">Automation Rate</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">100%</div>
            <p className="text-sm text-gray-600">Fully automated monitoring</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Active Compliance Rules</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {complianceRules.map((rule) => (
            <div key={rule.id} className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{rule.name}</h3>
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      {rule.status}
                    </Badge>
                  </div>
                  <p className="text-gray-700 mb-4">{rule.description}</p>
                  <div className="bg-gray-100 p-3 rounded-lg mb-4">
                    <code className="text-sm font-mono text-gray-800">{rule.logic}</code>
                  </div>
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <span>Rule ID: <strong>{rule.id}</strong></span>
                    <span>Last Triggered: {new Date(rule.lastTriggered).toLocaleString()}</span>
                  </div>
                </div>
                <div className="lg:w-48 text-right">
                  <div className="mb-2">
                    <div className="text-2xl font-bold text-gray-900">{rule.triggerCount}</div>
                    <div className="text-sm text-gray-600">Times triggered</div>
                  </div>
                  <div className="flex items-center justify-end space-x-2">
                    {rule.logic.includes('RED') && <AlertTriangle className="w-4 h-4 text-red-500" />}
                    {rule.logic.includes('GREEN') && <CheckCircle className="w-4 h-4 text-green-500" />}
                    <span className="text-xs text-gray-500">
                      {rule.logic.includes('RED') ? 'Risk Rule' : rule.logic.includes('GREEN') ? 'Excellence Rule' : 'Monitoring Rule'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Rule Template Examples</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Environmental Rules</h4>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-200 rounded">
                  <code className="text-sm">IF co2_emissions &gt; threshold THEN alert = HIGH</code>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-200 rounded">
                  <code className="text-sm">IF water_usage &gt; sustainable_limit THEN alert = MEDIUM</code>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded">
                  <code className="text-sm">IF renewable_energy &gt; 90% THEN recognition = HIGH</code>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Governance Rules</h4>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-200 rounded">
                  <code className="text-sm">IF board_independence &lt; 60% THEN flag = GOVERNANCE</code>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-200 rounded">
                  <code className="text-sm">IF audit_frequency &lt; quarterly THEN alert = COMPLIANCE</code>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded">
                  <code className="text-sm">IF transparency_score &gt; 85% THEN recognition = EXCELLENT</code>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
