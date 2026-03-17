"use client"

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Home, Factory, AlertTriangle, Users, Target, Code, Menu, X, Leaf, Database } from 'lucide-react'

const navigation = [
  { name: 'Executive Dashboard', href: '/', icon: Home },
  { name: 'Facility Performance', href: '/facilities', icon: Factory },
  { name: 'Risk Intelligence', href: '/alerts', icon: AlertTriangle },
  { name: 'Board Initiatives', href: '/board', icon: Users },
  { name: 'ESG Goals', href: '/goals', icon: Target },
  { name: 'Compliance Engine', href: '/compliance', icon: Code },
  { name: 'Data Repository', href: '/data-repository', icon: Database },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <div className="lg:hidden">
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(true)} className="fixed top-4 left-4 z-50">
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      <aside className={cn(
        "fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-gray-900">TCS Envirozone™</h1>
                <p className="text-xs text-gray-500">Compliance Intelligence by Rahul</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="lg:hidden">
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          <div className="p-4 border-t border-gray-200">
            <div className="text-xs text-gray-500">
              <p>Global CPG Manufacturing</p>
              <p>50 Facilities Worldwide</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
