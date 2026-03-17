export interface Facility {
  id: string
  name: string
  region: string
  country: string
  co2Emissions: number
  energyIntensity: number
  waterUsage: number
  recyclingRate: number
  esgScore: number
  status: 'Excellent' | 'Good' | 'Warning' | 'Critical'
  lastUpdated: string
}

export interface BoardInitiative {
  id: string
  title: string
  description: string
  approvalPercentage: number
  status: 'Approved' | 'In Progress' | 'Pending'
  targetDate: string
}

export interface Alert {
  id: string
  facilityId: string
  facilityName: string
  type: 'red_flag' | 'green_flag' | 'warning'
  message: string
  severity: 'high' | 'medium' | 'low'
  kpi: string
  value: number
  target: number
  timestamp: string
}

export const mockFacilities: Facility[] = [
  // North America
  { id: "F001", name: "Phoenix Manufacturing", region: "North America", country: "USA", co2Emissions: 1250, energyIntensity: 85, waterUsage: 12500, recyclingRate: 78, esgScore: 82, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F002", name: "Toronto Production", region: "North America", country: "Canada", co2Emissions: 980, energyIntensity: 72, waterUsage: 9800, recyclingRate: 85, esgScore: 88, status: "Excellent", lastUpdated: "2026-03-15" },
  { id: "F003", name: "Mexico City Plant", region: "North America", country: "Mexico", co2Emissions: 1580, energyIntensity: 95, waterUsage: 15200, recyclingRate: 65, esgScore: 68, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F004", name: "Seattle Facility", region: "North America", country: "USA", co2Emissions: 890, energyIntensity: 68, waterUsage: 8900, recyclingRate: 92, esgScore: 91, status: "Excellent", lastUpdated: "2026-03-15" },
  { id: "F005", name: "Chicago Operations", region: "North America", country: "USA", co2Emissions: 1320, energyIntensity: 88, waterUsage: 13400, recyclingRate: 76, esgScore: 79, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F006", name: "Vancouver Plant", region: "North America", country: "Canada", co2Emissions: 1050, energyIntensity: 75, waterUsage: 10200, recyclingRate: 82, esgScore: 85, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F007", name: "Dallas Manufacturing", region: "North America", country: "USA", co2Emissions: 1450, energyIntensity: 92, waterUsage: 14800, recyclingRate: 71, esgScore: 73, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F008", name: "Denver Facility", region: "North America", country: "USA", co2Emissions: 1180, energyIntensity: 82, waterUsage: 11900, recyclingRate: 79, esgScore: 81, status: "Good", lastUpdated: "2026-03-15" },
  // Europe
  { id: "F009", name: "Berlin Manufacturing", region: "Europe", country: "Germany", co2Emissions: 1650, energyIntensity: 98, waterUsage: 16800, recyclingRate: 58, esgScore: 62, status: "Critical", lastUpdated: "2026-03-13" },
  { id: "F010", name: "Amsterdam Plant", region: "Europe", country: "Netherlands", co2Emissions: 920, energyIntensity: 65, waterUsage: 9100, recyclingRate: 89, esgScore: 93, status: "Excellent", lastUpdated: "2026-03-15" },
  { id: "F011", name: "Stockholm Facility", region: "Europe", country: "Sweden", co2Emissions: 780, energyIntensity: 58, waterUsage: 7800, recyclingRate: 94, esgScore: 96, status: "Excellent", lastUpdated: "2026-03-15" },
  { id: "F012", name: "Barcelona Operations", region: "Europe", country: "Spain", co2Emissions: 1380, energyIntensity: 89, waterUsage: 14200, recyclingRate: 73, esgScore: 76, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F013", name: "Milan Production", region: "Europe", country: "Italy", co2Emissions: 1420, energyIntensity: 91, waterUsage: 14600, recyclingRate: 69, esgScore: 74, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F014", name: "Prague Plant", region: "Europe", country: "Czech Republic", co2Emissions: 1280, energyIntensity: 86, waterUsage: 13100, recyclingRate: 77, esgScore: 80, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F015", name: "Copenhagen Facility", region: "Europe", country: "Denmark", co2Emissions: 850, energyIntensity: 62, waterUsage: 8600, recyclingRate: 91, esgScore: 92, status: "Excellent", lastUpdated: "2026-03-15" },
  { id: "F016", name: "Vienna Manufacturing", region: "Europe", country: "Austria", co2Emissions: 1150, energyIntensity: 79, waterUsage: 11700, recyclingRate: 81, esgScore: 83, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F017", name: "Zurich Operations", region: "Europe", country: "Switzerland", co2Emissions: 920, energyIntensity: 67, waterUsage: 9300, recyclingRate: 87, esgScore: 89, status: "Excellent", lastUpdated: "2026-03-15" },
  { id: "F018", name: "Brussels Plant", region: "Europe", country: "Belgium", co2Emissions: 1320, energyIntensity: 88, waterUsage: 13500, recyclingRate: 75, esgScore: 78, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F019", name: "Oslo Facility", region: "Europe", country: "Norway", co2Emissions: 820, energyIntensity: 60, waterUsage: 8200, recyclingRate: 93, esgScore: 95, status: "Excellent", lastUpdated: "2026-03-15" },
  { id: "F020", name: "Helsinki Production", region: "Europe", country: "Finland", co2Emissions: 890, energyIntensity: 64, waterUsage: 9000, recyclingRate: 88, esgScore: 90, status: "Excellent", lastUpdated: "2026-03-15" },
  { id: "F021", name: "London Manufacturing", region: "Europe", country: "UK", co2Emissions: 1180, energyIntensity: 81, waterUsage: 12100, recyclingRate: 80, esgScore: 82, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F022", name: "Paris Operations", region: "Europe", country: "France", co2Emissions: 1250, energyIntensity: 84, waterUsage: 12800, recyclingRate: 78, esgScore: 81, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F023", name: "Warsaw Plant", region: "Europe", country: "Poland", co2Emissions: 1480, energyIntensity: 94, waterUsage: 15100, recyclingRate: 67, esgScore: 70, status: "Warning", lastUpdated: "2026-03-14" },
  // Asia
  { id: "F024", name: "Mumbai Manufacturing", region: "Asia", country: "India", co2Emissions: 1680, energyIntensity: 102, waterUsage: 17200, recyclingRate: 92, esgScore: 71, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F025", name: "Tokyo Production", region: "Asia", country: "Japan", co2Emissions: 1120, energyIntensity: 76, waterUsage: 11400, recyclingRate: 84, esgScore: 86, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F026", name: "Seoul Facility", region: "Asia", country: "South Korea", co2Emissions: 1350, energyIntensity: 87, waterUsage: 13800, recyclingRate: 74, esgScore: 77, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F027", name: "Singapore Operations", region: "Asia", country: "Singapore", co2Emissions: 980, energyIntensity: 71, waterUsage: 10100, recyclingRate: 86, esgScore: 87, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F028", name: "Shanghai Plant", region: "Asia", country: "China", co2Emissions: 1580, energyIntensity: 96, waterUsage: 16200, recyclingRate: 64, esgScore: 66, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F029", name: "Bangkok Manufacturing", region: "Asia", country: "Thailand", co2Emissions: 1420, energyIntensity: 90, waterUsage: 14500, recyclingRate: 70, esgScore: 75, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F030", name: "Jakarta Facility", region: "Asia", country: "Indonesia", co2Emissions: 1780, energyIntensity: 108, waterUsage: 18200, recyclingRate: 55, esgScore: 58, status: "Critical", lastUpdated: "2026-03-13" },
  { id: "F031", name: "Manila Operations", region: "Asia", country: "Philippines", co2Emissions: 1520, energyIntensity: 93, waterUsage: 15600, recyclingRate: 66, esgScore: 69, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F032", name: "Kuala Lumpur Plant", region: "Asia", country: "Malaysia", co2Emissions: 1380, energyIntensity: 89, waterUsage: 14100, recyclingRate: 72, esgScore: 76, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F033", name: "Ho Chi Minh Facility", region: "Asia", country: "Vietnam", co2Emissions: 1620, energyIntensity: 99, waterUsage: 16600, recyclingRate: 61, esgScore: 64, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F034", name: "Chennai Manufacturing", region: "Asia", country: "India", co2Emissions: 1450, energyIntensity: 92, waterUsage: 14800, recyclingRate: 88, esgScore: 78, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F035", name: "Bangalore Production", region: "Asia", country: "India", co2Emissions: 1280, energyIntensity: 85, waterUsage: 13100, recyclingRate: 90, esgScore: 82, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F036", name: "Osaka Operations", region: "Asia", country: "Japan", co2Emissions: 1180, energyIntensity: 78, waterUsage: 12000, recyclingRate: 82, esgScore: 84, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F037", name: "Busan Plant", region: "Asia", country: "South Korea", co2Emissions: 1420, energyIntensity: 91, waterUsage: 14500, recyclingRate: 72, esgScore: 75, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F038", name: "Shenzhen Facility", region: "Asia", country: "China", co2Emissions: 1650, energyIntensity: 100, waterUsage: 16900, recyclingRate: 62, esgScore: 65, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F039", name: "Guangzhou Manufacturing", region: "Asia", country: "China", co2Emissions: 1720, energyIntensity: 105, waterUsage: 17600, recyclingRate: 59, esgScore: 61, status: "Critical", lastUpdated: "2026-03-13" },
  { id: "F040", name: "Beijing Operations", region: "Asia", country: "China", co2Emissions: 1580, energyIntensity: 97, waterUsage: 16200, recyclingRate: 63, esgScore: 67, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F041", name: "Tianjin Plant", region: "Asia", country: "China", co2Emissions: 1680, energyIntensity: 103, waterUsage: 17100, recyclingRate: 60, esgScore: 63, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F042", name: "Chengdu Facility", region: "Asia", country: "China", co2Emissions: 1520, energyIntensity: 94, waterUsage: 15500, recyclingRate: 65, esgScore: 68, status: "Warning", lastUpdated: "2026-03-14" },
  { id: "F043", name: "Hyderabad Manufacturing", region: "Asia", country: "India", co2Emissions: 1380, energyIntensity: 88, waterUsage: 14100, recyclingRate: 89, esgScore: 80, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F044", name: "Pune Production", region: "Asia", country: "India", co2Emissions: 1320, energyIntensity: 86, waterUsage: 13500, recyclingRate: 87, esgScore: 81, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F045", name: "Nagoya Operations", region: "Asia", country: "Japan", co2Emissions: 1150, energyIntensity: 77, waterUsage: 11700, recyclingRate: 83, esgScore: 85, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F046", name: "Yokohama Plant", region: "Asia", country: "Japan", co2Emissions: 1220, energyIntensity: 80, waterUsage: 12400, recyclingRate: 81, esgScore: 83, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F047", name: "Incheon Facility", region: "Asia", country: "South Korea", co2Emissions: 1280, energyIntensity: 84, waterUsage: 13000, recyclingRate: 76, esgScore: 79, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F048", name: "Taichung Manufacturing", region: "Asia", country: "Taiwan", co2Emissions: 1180, energyIntensity: 79, waterUsage: 12000, recyclingRate: 80, esgScore: 82, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F049", name: "Kaohsiung Production", region: "Asia", country: "Taiwan", co2Emissions: 1320, energyIntensity: 87, waterUsage: 13400, recyclingRate: 75, esgScore: 78, status: "Good", lastUpdated: "2026-03-15" },
  { id: "F050", name: "Taipei Operations", region: "Asia", country: "Taiwan", co2Emissions: 1120, energyIntensity: 75, waterUsage: 11400, recyclingRate: 82, esgScore: 84, status: "Good", lastUpdated: "2026-03-15" },
]

export const mockBoardInitiatives: BoardInitiative[] = [
  { id: "I001", title: "Net Zero by 2040", description: "Achieve carbon neutrality across all operations by 2040", approvalPercentage: 92, status: "Approved", targetDate: "2040-12-31" },
  { id: "I002", title: "100% Renewable Electricity by 2028", description: "Transition all facilities to renewable energy sources", approvalPercentage: 88, status: "In Progress", targetDate: "2028-12-31" },
  { id: "I003", title: "Zero Landfill Waste by 2030", description: "Eliminate all landfill waste through recycling and circular economy", approvalPercentage: 85, status: "In Progress", targetDate: "2030-12-31" },
  { id: "I004", title: "40% Reduction in Water Usage", description: "Reduce water consumption by 40% compared to 2020 baseline", approvalPercentage: 78, status: "Approved", targetDate: "2027-12-31" },
  { id: "I005", title: "Sustainable Packaging Initiative", description: "Replace 100% of packaging with recyclable materials", approvalPercentage: 72, status: "Pending", targetDate: "2029-12-31" },
]

export const mockAlerts: Alert[] = [
  { id: "A001", facilityId: "F009", facilityName: "Berlin Manufacturing", type: "red_flag", message: "CO₂ emissions 42% above target (1650 vs 1160 target)", severity: "high", kpi: "CO₂ Emissions", value: 1650, target: 1160, timestamp: "2026-03-15T09:30:00Z" },
  { id: "A002", facilityId: "F030", facilityName: "Jakarta Facility", type: "red_flag", message: "ESG Score critically low at 58/100", severity: "high", kpi: "ESG Score", value: 58, target: 75, timestamp: "2026-03-15T08:45:00Z" },
  { id: "A003", facilityId: "F011", facilityName: "Stockholm Facility", type: "green_flag", message: "Achieved 94% recycling rate - exceeding target", severity: "low", kpi: "Recycling Rate", value: 94, target: 80, timestamp: "2026-03-15T10:15:00Z" },
  { id: "A004", facilityId: "F024", facilityName: "Mumbai Manufacturing", type: "green_flag", message: "Outstanding 92% recycling rate performance", severity: "low", kpi: "Recycling Rate", value: 92, target: 80, timestamp: "2026-03-15T11:20:00Z" },
  { id: "A005", facilityId: "F028", facilityName: "Shanghai Plant", type: "red_flag", message: "Water usage 35% above sustainable threshold", severity: "medium", kpi: "Water Usage", value: 16200, target: 12000, timestamp: "2026-03-15T07:30:00Z" },
  { id: "A006", facilityId: "F010", facilityName: "Amsterdam Plant", type: "green_flag", message: "ESG Score excellence at 93/100", severity: "low", kpi: "ESG Score", value: 93, target: 80, timestamp: "2026-03-15T12:00:00Z" },
]

export const getGlobalMetrics = () => {
  const totalFacilities = mockFacilities.length
  const avgEsgScore = Math.round(mockFacilities.reduce((sum, f) => sum + f.esgScore, 0) / totalFacilities)
  const totalCO2 = mockFacilities.reduce((sum, f) => sum + f.co2Emissions, 0)
  const totalWater = mockFacilities.reduce((sum, f) => sum + f.waterUsage, 0)
  const avgRecycling = Math.round(mockFacilities.reduce((sum, f) => sum + f.recyclingRate, 0) / totalFacilities)
  const avgEnergy = Math.round(mockFacilities.reduce((sum, f) => sum + f.energyIntensity, 0) / totalFacilities)
  const complianceScore = Math.round((avgEsgScore + avgRecycling) / 2)

  return {
    esgScore: avgEsgScore,
    complianceScore,
    totalCO2,
    totalWater,
    avgRecycling,
    avgEnergy,
    totalFacilities,
    facilitiesInCompliance: mockFacilities.filter(f => f.esgScore >= 75).length,
    redFlags: mockAlerts.filter(a => a.type === 'red_flag').length,
    greenFlags: mockAlerts.filter(a => a.type === 'green_flag').length,
  }
}
