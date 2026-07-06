import { Plus, Search } from 'lucide-react'
import { MOCK_ROLES, MOCK_USERS } from '../data/mock'

export function UserManagement() {
  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">系统用户管理</h2>
        <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 hover:bg-blue-700">
          <Plus size={16} />
          <span>新增用户</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex space-x-4 items-center">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">角色:</span>
          <select className="border rounded p-1.5 text-sm outline-none">
            <option>全部角色</option>
            {MOCK_ROLES.map((role) => (
              <option key={role.id}>{role.name}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">状态:</span>
          <select className="border rounded p-1.5 text-sm outline-none">
            <option>全部</option>
            <option>正常</option>
            <option>停用</option>
          </select>
        </div>
        <div className="flex-1"></div>
        <div className="relative">
          <input type="text" placeholder="搜索姓名/账号" className="border rounded-md pl-8 pr-4 py-1.5 text-sm w-64 outline-none focus:border-blue-500" />
          <Search size={16} className="absolute left-2 top-2 text-gray-400" />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                <th className="p-4 font-medium">用户编号</th>
                <th className="p-4 font-medium">姓名</th>
                <th className="p-4 font-medium">登录账号</th>
                <th className="p-4 font-medium">所属部门</th>
                <th className="p-4 font-medium">分配角色</th>
                <th className="p-4 font-medium">状态</th>
                <th className="p-4 font-medium">最后登录时间</th>
                <th className="p-4 font-medium text-center">操作</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_USERS.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 text-sm text-gray-500">{user.id}</td>
                  <td className="p-4 text-sm font-medium text-gray-900">{user.name}</td>
                  <td className="p-4 text-sm text-gray-600">{user.account}</td>
                  <td className="p-4 text-sm text-gray-600">{user.dept}</td>
                  <td className="p-4 text-sm">
                    <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs border border-blue-100">{user.role}</span>
                  </td>
                  <td className="p-4 text-sm">
                    <span className={`flex items-center space-x-1 ${user.status === '正常' ? 'text-green-600' : 'text-red-500'}`}>
                      <span className={`w-2 h-2 rounded-full ${user.status === '正常' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                      <span>{user.status}</span>
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-500">{user.lastLogin}</td>
                  <td className="p-4 text-sm text-center space-x-3">
                    <button type="button" className="text-blue-600 hover:underline font-medium text-xs">
                      编辑
                    </button>
                    <button type="button" className="text-gray-600 hover:underline font-medium text-xs">
                      重置密码
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
