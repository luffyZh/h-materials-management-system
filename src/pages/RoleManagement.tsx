import { useState } from 'react'
import { Edit, Lock, Plus, RefreshCw, Trash2 } from 'lucide-react'
import { MOCK_ROLES, PERMISSION_MATRIX } from '../data/mock'

export function RoleManagement() {
  const [activeRole, setActiveRole] = useState(MOCK_ROLES[2])

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">角色管理</h2>
      </div>

      <div className="flex-1 flex bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="w-64 border-r border-gray-200 flex flex-col bg-gray-50/50">
          <div className="p-4 border-b border-gray-200">
            <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md flex items-center justify-center space-x-2 font-medium transition">
              <Plus size={16} />
              <span>创建角色</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto py-2">
            {MOCK_ROLES.map((role) => (
              <button
                type="button"
                key={role.id}
                onClick={() => setActiveRole(role)}
                className={`w-full px-4 py-3 text-left cursor-pointer transition flex justify-between items-start ${
                  activeRole.id === role.id ? 'bg-blue-50 border-r-4 border-blue-600' : 'hover:bg-gray-100 border-r-4 border-transparent'
                }`}
              >
                <div>
                  <div className={`text-sm font-bold ${activeRole.id === role.id ? 'text-blue-700' : 'text-gray-800'}`}>{role.name}</div>
                  <div className="text-xs text-gray-500 mt-1 line-clamp-1">{role.desc}</div>
                </div>
                {role.isSystem ? <Lock size={14} className="text-orange-300 shrink-0 mt-0.5" /> : null}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-white">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{activeRole.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{activeRole.desc}</p>
            </div>
            <div className="flex items-center space-x-3">
              <button type="button" className="text-gray-600 hover:text-blue-600 text-sm flex items-center space-x-1 px-3 py-2 rounded transition">
                <RefreshCw size={14} />
                <span>切换为{activeRole.name}</span>
              </button>
              <button type="button" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition flex items-center space-x-1">
                <Edit size={14} />
                <span>编辑权限配置</span>
              </button>
              <button type="button" className="bg-red-50 hover:bg-red-100 text-red-500 p-2 rounded-md transition">
                <Trash2 size={18} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {PERMISSION_MATRIX.map((module) => (
              <div key={module.module}>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-1 h-4 bg-blue-600 rounded-full"></div>
                  <h4 className="font-bold text-gray-800">{module.module}</h4>
                </div>
                <div className="grid grid-cols-4 gap-4 pl-3">
                  {module.actions.map((action) => {
                    const isChecked = activeRole.id === 'r3' && ['查看', '新增', '编辑'].includes(action)

                    return (
                      <label key={action} className="flex items-center space-x-3 p-3 bg-gray-50/50 border border-gray-100 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                        <input
                          type="checkbox"
                          defaultChecked={isChecked || activeRole.id === 'r1'}
                          disabled={activeRole.isSystem}
                          className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{action}</span>
                      </label>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
