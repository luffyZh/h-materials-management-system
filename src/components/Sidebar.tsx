import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  BarChart2,
  BookOpen,
  ChevronDown,
  ChevronRight,
  FileCheck,
  LayoutDashboard,
  Settings,
  ShieldCheck,
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

type NavItem = {
  path: string
  name: string
  icon: LucideIcon
  children?: Array<{
    path: string
    name: string
  }>
}

const menuItems: NavItem[] = [
  { path: '/app/dashboard', name: '工作台', icon: LayoutDashboard },
  { path: '/app/license', name: '许可证管理', icon: FileCheck },
  {
    path: '/app/inspection',
    name: '监督检查',
    icon: ShieldCheck,
    children: [
      { path: '/app/inspection/plan', name: '视察计划' },
      { path: '/app/inspection/inventory', name: '库存管理' },
      { path: '/app/inspection/rectification', name: '异常整改' },
    ],
  },
  { path: '/app/knowledge', name: '知识中心', icon: BookOpen },
  { path: '/app/analysis', name: '数据分析', icon: BarChart2 },
  {
    path: '/app/settings',
    name: '系统设置',
    icon: Settings,
    children: [
      { path: '/app/settings/users', name: '用户管理' },
      { path: '/app/settings/roles', name: '角色管理' },
    ],
  },
]

export function Sidebar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    '/app/inspection': true,
    '/app/settings': true,
  })

  const toggleMenu = (path: string) => {
    setExpandedMenus((prev) => ({ ...prev, [path]: !prev[path] }))
  }

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
      <div className="p-4 flex items-center space-x-2 text-white border-b border-slate-800">
        <ShieldCheck size={24} className="text-blue-500" />
        <span className="font-bold text-lg truncate">H材料管理平台</span>
      </div>
      <nav className="flex-1 py-4 overflow-y-auto">
        {menuItems.map((item) => {
          const hasChildren = Boolean(item.children?.length)
          const isActive = pathname === item.path || (!hasChildren && pathname.startsWith(item.path))
          const isChildActive = Boolean(item.children?.some((child) => pathname.startsWith(child.path)))
          const isExpanded = expandedMenus[item.path] ?? isChildActive
          const Icon = item.icon

          return (
            <div key={item.path}>
              <button
                type="button"
                onClick={() => (hasChildren ? toggleMenu(item.path) : navigate(item.path))}
                className={`flex w-full items-center justify-between px-6 py-3 cursor-pointer hover:bg-slate-800 hover:text-white transition ${
                  isActive || isChildActive ? 'text-white' : ''
                } ${isActive && !hasChildren ? 'bg-blue-600 hover:bg-blue-600' : ''}`}
              >
                <div className="flex items-center space-x-3">
                  <span className={isChildActive ? 'text-blue-500' : ''}>
                    <Icon size={20} />
                  </span>
                  <span className={isChildActive ? 'font-medium' : ''}>{item.name}</span>
                </div>
                {hasChildren ? isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} /> : null}
              </button>

              {hasChildren && isExpanded ? (
                <div className="bg-slate-950 py-1">
                  {item.children?.map((child) => (
                    <button
                      type="button"
                      key={child.path}
                      onClick={() => navigate(child.path)}
                      className={`block w-full pl-14 pr-6 py-2.5 text-left text-sm cursor-pointer hover:text-white transition ${
                        pathname.startsWith(child.path) ? 'text-blue-400 font-medium' : 'text-slate-400'
                      }`}
                    >
                      {child.name}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
