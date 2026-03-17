import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Target, TrendingUp, TrendingDown, Minus } from 'lucide-react'

const esgGoals = {
  environmental: [
    { category: 'Carbon Emissions', target: 'Net Zero by 2040', current: '65,750 MT CO₂', baseline: '95,000 MT CO₂ (2020)', progress: 31, trend: 'down', onTrack: true },
    { category: 'Renewable Energy', target: '100% by 2028', current: '68%', baseline: '25% (2020)', progress: 68, trend: 'up', onTrack: true },
    { category: 'Water Usage', target: '40% reduction by 2027', current: '645K L', baseline: '850K L (2020)', progress: 24, trend: 'down', onTrack: false },
    { category: 'Waste Recycling', target: '95% by 2026', current: '78%', baseline: '65% (2020)', progress: 78, trend: 'up', onTrack: true },
  ],
  social: [
    { category: 'Safety Performance', target: 'Zero incidents by 2025', current: '0.12 LTIR', baseline: '0.45 LTIR (2020)', progress: 73, trend: 'down', onTrack: true },
    { category: 'Diversity & Inclusion', target: '50% women in leadership by 2026', current: '38%', baseline: '25% (2020)', progress: 52, trend: 'up', onTrack: true },
    { category: 'Employee Training', target: '40 hours/employee/year', current: '32 hours', baseline: '18 hours (2020)', progress: 80, trend: 'up', onTrack: true },
    { category: 'Community Investment', target: '$2M annual contribution', current: '$1.4M', baseline: '$0.8M (2020)', progress: 70, trend: 'up', onTrack: true },
  ],
  governance: [
    { category: 'Board Independence', target: '75% independent directors', current: '67%', baseline: '55% (2020)', progress: 67, trend: 'up', onTrack: false },
    { category: 'ESG Reporting', target: 'Quarterly transparent reporting', current: 'Quarterly', baseline: 'Annual (2020)', progress: 100, trend: 'up', onTrack: true },
    { category: 'Supply Chain Ethics', target: '100% certified suppliers', current: '85%', baseline: '60% (2020)', progress: 85, trend: 'up', onTrack: true },
    { category: 'Risk Management', target: 'Monthly risk assessment', current: 'Monthly', baseline: 'Quarterly (2020)', progress: 100, trend: 'up', onTrack: true },
  ],
}

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />
    case 'down': return <TrendingDown className="w-4 h-4 text-green-600" />
    default: return <Minus className="w-4 h-4 text-gray-600" />
  }
}

const GoalSection = ({ title, goals, color }: { title: string; goals: typeof esgGoals.environmental; color: string }) => (
  <Card>
    <CardHeader>
      <CardTitle className={`text-${color}-700`}>{title}</CardTitle>
    </CardHeader>
    <CardContent className="space-y-6">
      {goals.map((goal) => (
        <div key={goal.category} className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {getTrendIcon(goal.trend)}
              <span className="font-medium text-gray-900">{goal.category}</span>
            </div>
            <Badge className={goal.onTrack ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
              {goal.onTrack ? 'On Track' : 'At Risk'}
            </Badge>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-gray-500">Baseline</div>
              <div className="font-medium text-gray-700">{goal.baseline}</div>
            </div>
            <div>
              <div className="text-gray-500">Current</div>
              <div className="font-medium text-gray-900">{goal.current}</div>
            </div>
            <div>
              <div className="text-gray-500">Target</div>
              <div className="font-medium text-gray-700">{goal.target}</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Progress</span>
              <span>{goal.progress}%</span>
            </div>
            <Progress value={goal.progress} className="h-2" />
          </div>
        </div>
      ))}
    </CardContent>
  </Card>
)

export default function GoalsPage() {
  const allGoals = [...esgGoals.environmental, ...esgGoals.social, ...esgGoals.governance]
  const onTrackCount = allGoals.filter(goal => goal.onTrack).length
  const avgProgress = Math.round(allGoals.reduce((sum, goal) => sum + goal.progress, 0) / allGoals.length)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">ESG Goals &amp; Targets</h1>
        <p className="text-gray-600">Track progress toward environmental, social, and governance objectives</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Target className="w-5 h-5 text-blue-600" />
              <span>Total Goals</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{allGoals.length}</div>
            <p className="text-sm text-gray-600">Active ESG targets</p>
          </CardContent>
        </Card>
        <Card className="border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-green-700">On Track</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{onTrackCount}</div>
            <p className="text-sm text-green-600">Goals progressing well</p>
          </CardContent>
        </Card>
        <Card className="border-red-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-red-700">At Risk</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{allGoals.length - onTrackCount}</div>
            <p className="text-sm text-red-600">Goals needing attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Avg Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{avgProgress}%</div>
            <Progress value={avgProgress} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>

      <GoalSection title="🌍 Environmental Goals" goals={esgGoals.environmental} color="green" />
      <GoalSection title="👥 Social Goals" goals={esgGoals.social} color="blue" />
      <GoalSection title="🏛️ Governance Goals" goals={esgGoals.governance} color="purple" />
    </div>
  )
}
