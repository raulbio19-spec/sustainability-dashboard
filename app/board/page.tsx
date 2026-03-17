import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Users, CheckCircle, Clock, AlertTriangle } from 'lucide-react'
import { mockBoardInitiatives } from '@/lib/mock-data'

export default function BoardPage() {
  const approvedInitiatives = mockBoardInitiatives.filter(i => i.status === 'Approved')
  const inProgressInitiatives = mockBoardInitiatives.filter(i => i.status === 'In Progress')
  const pendingInitiatives = mockBoardInitiatives.filter(i => i.status === 'Pending')

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved': return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'In Progress': return <Clock className="w-4 h-4 text-amber-600" />
      case 'Pending': return <AlertTriangle className="w-4 h-4 text-red-600" />
      default: return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-green-100 text-green-800'
      case 'In Progress': return 'bg-amber-100 text-amber-800'
      case 'Pending': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Board Sustainability Agreements</h1>
        <p className="text-gray-600">Strategic sustainability initiatives and board approval status</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Users className="w-5 h-5 text-blue-600" />
              <span>Total Initiatives</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{mockBoardInitiatives.length}</div>
            <p className="text-sm text-gray-600">Strategic sustainability programs</p>
          </CardContent>
        </Card>

        <Card className="border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span>Approved</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{approvedInitiatives.length}</div>
            <p className="text-sm text-green-600">Ready for implementation</p>
          </CardContent>
        </Card>

        <Card className="border-amber-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg text-amber-700">
              <Clock className="w-5 h-5" />
              <span>In Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">{inProgressInitiatives.length}</div>
            <p className="text-sm text-amber-600">Under active implementation</p>
          </CardContent>
        </Card>

        <Card className="border-red-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg text-red-700">
              <AlertTriangle className="w-5 h-5" />
              <span>Pending</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{pendingInitiatives.length}</div>
            <p className="text-sm text-red-600">Awaiting board approval</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sustainability Initiatives</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {mockBoardInitiatives.map((initiative) => (
            <div key={initiative.id} className="p-6 border border-gray-200 rounded-lg">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    {getStatusIcon(initiative.status)}
                    <h3 className="text-lg font-semibold text-gray-900">{initiative.title}</h3>
                    <Badge className={getStatusColor(initiative.status)}>{initiative.status}</Badge>
                  </div>
                  <p className="text-gray-700 mb-4">{initiative.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <span>Target Date: {new Date(initiative.targetDate).toLocaleDateString()}</span>
                    <span>Initiative ID: {initiative.id}</span>
                  </div>
                </div>
                <div className="lg:w-64 space-y-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{initiative.approvalPercentage}%</div>
                    <div className="text-sm text-gray-600">Board Approval</div>
                  </div>
                  <Progress value={initiative.approvalPercentage} className="h-3" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Board Sustainability Committee</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Sarah Chen', role: 'Chief Sustainability Officer', note: 'Committee Chair' },
              { name: 'Michael Rodriguez', role: 'Chief Operating Officer', note: 'Operations Lead' },
              { name: 'Dr. Emma Thompson', role: 'Independent Board Member', note: 'Environmental Expert' },
              { name: 'James Wilson', role: 'Chief Financial Officer', note: 'Financial Oversight' },
              { name: 'Lisa Park', role: 'VP Global Manufacturing', note: 'Operations Expert' },
              { name: 'Robert Kumar', role: 'Chief Risk Officer', note: 'Risk Assessment' },
            ].map((member) => (
              <div key={member.name} className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">{member.name}</h4>
                <p className="text-sm text-gray-600 mb-1">{member.role}</p>
                <p className="text-xs text-gray-500">{member.note}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
